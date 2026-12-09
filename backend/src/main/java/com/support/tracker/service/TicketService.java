package com.support.tracker.service;

import com.support.tracker.dto.*;
import com.support.tracker.exception.InvalidStatusTransitionException;
import com.support.tracker.exception.ResourceNotFoundException;
import com.support.tracker.model.*;
import com.support.tracker.repository.TicketRepository;
import com.support.tracker.repository.TicketStatusHistoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;
    private final TicketStatusHistoryRepository historyRepository;

    public TicketService(TicketRepository ticketRepository,
                         TicketStatusHistoryRepository historyRepository) {
        this.ticketRepository = ticketRepository;
        this.historyRepository = historyRepository;
    }

    @Transactional
    public TicketResponse createTicket(CreateTicketRequest request) {
        Ticket ticket = new Ticket();
        ticket.setSubject(request.subject().trim());
        ticket.setDescription(request.description().trim());
        ticket.setCategory(request.category());
        ticket.setPriority(request.priority());
        ticket.setStatus(TicketStatus.OPEN);

        Ticket saved = ticketRepository.save(ticket);
        return TicketResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public List<TicketResponse> listTickets(TicketStatus status,
                                            TicketCategory category,
                                            TicketPriority priority) {
        return ticketRepository.findByFilters(status, category, priority)
                .stream()
                .map(TicketResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TicketDetailResponse getTicketById(Long id) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found with ID: " + id));
        List<TicketStatusHistory> history = historyRepository.findByTicketIdOrderByChangedAtDesc(id);
        return TicketDetailResponse.from(ticket, history);
    }

    @Transactional
    public TicketDetailResponse updateTicketStatus(Long id, UpdateStatusRequest request) {
        Ticket ticket = ticketRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket not found with ID: " + id));

        TicketStatus previousStatus = ticket.getStatus();
        TicketStatus newStatus = request.status();

        if (previousStatus == newStatus) {
            throw new InvalidStatusTransitionException(
                    "Ticket is already in status " + newStatus);
        }

        ticket.setStatus(newStatus);
        ticketRepository.save(ticket);

        TicketStatusHistory historyEntry = new TicketStatusHistory(ticket, previousStatus, newStatus);
        historyRepository.save(historyEntry);

        List<TicketStatusHistory> updatedHistory =
                historyRepository.findByTicketIdOrderByChangedAtDesc(id);
        return TicketDetailResponse.from(ticket, updatedHistory);
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboardSummary() {
        Map<TicketStatus, Long> counts = new EnumMap<>(TicketStatus.class);
        for (TicketStatus status : TicketStatus.values()) {
            counts.put(status, 0L);
        }

        for (Object[] row : ticketRepository.countGroupedByStatus()) {
            TicketStatus status = (TicketStatus) row[0];
            Long count = (Long) row[1];
            counts.put(status, count);
        }

        long open = counts.get(TicketStatus.OPEN);
        long inProgress = counts.get(TicketStatus.IN_PROGRESS);
        long resolved = counts.get(TicketStatus.RESOLVED);

        return new DashboardResponse(open + inProgress + resolved, open, inProgress, resolved);
    }
}