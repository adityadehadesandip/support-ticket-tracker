package com.support.tracker.service;

import com.support.tracker.dto.*;
import com.support.tracker.exception.InvalidStatusTransitionException;
import com.support.tracker.exception.ResourceNotFoundException;
import com.support.tracker.model.*;
import com.support.tracker.repository.TicketRepository;
import com.support.tracker.repository.TicketStatusHistoryRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TicketServiceTest {

    @Mock
    private TicketRepository ticketRepository;

    @Mock
    private TicketStatusHistoryRepository historyRepository;

    @InjectMocks
    private TicketService ticketService;

    @Test
    void createTicket_setsDefaultOpenStatus() {
        CreateTicketRequest req = new CreateTicketRequest(
                "Login bug", "Cannot sign in", TicketCategory.ACCOUNT, TicketPriority.HIGH);

        when(ticketRepository.save(any(Ticket.class))).thenAnswer(inv -> {
            Ticket t = inv.getArgument(0);
            t.setId(1L);
            t.setCreatedAt(LocalDateTime.now());
            return t;
        });

        TicketResponse res = ticketService.createTicket(req);

        assertThat(res.id()).isEqualTo(1L);
        assertThat(res.status()).isEqualTo(TicketStatus.OPEN);
        assertThat(res.subject()).isEqualTo("Login bug");
    }

    @Test
    void updateTicketStatus_updatesStatusAndLogsHistory() {
        Ticket ticket = new Ticket();
        ticket.setId(10L);
        ticket.setSubject("Billing issue");
        ticket.setDescription("Duplicate charge");
        ticket.setCategory(TicketCategory.BILLING);
        ticket.setPriority(TicketPriority.URGENT);
        ticket.setStatus(TicketStatus.OPEN);
        ticket.setCreatedAt(LocalDateTime.now());

        TicketStatusHistory savedHistory =
                new TicketStatusHistory(ticket, TicketStatus.OPEN, TicketStatus.IN_PROGRESS);
        savedHistory.setId(100L);

        when(ticketRepository.findById(10L)).thenReturn(Optional.of(ticket));
        when(ticketRepository.save(any(Ticket.class))).thenReturn(ticket);
        when(historyRepository.save(any(TicketStatusHistory.class))).thenReturn(savedHistory);
        when(historyRepository.findByTicketIdOrderByChangedAtDesc(10L)).thenReturn(List.of(savedHistory));

        TicketDetailResponse detail = ticketService.updateTicketStatus(
                10L, new UpdateStatusRequest(TicketStatus.IN_PROGRESS));

        assertThat(detail.status()).isEqualTo(TicketStatus.IN_PROGRESS);
        assertThat(detail.statusHistory()).hasSize(1);
        assertThat(detail.statusHistory().getFirst().previousStatus()).isEqualTo(TicketStatus.OPEN);
        assertThat(detail.statusHistory().getFirst().newStatus()).isEqualTo(TicketStatus.IN_PROGRESS);
        verify(historyRepository).save(any(TicketStatusHistory.class));
    }

    @Test
    void updateTicketStatus_rejectsSameStatus() {
        Ticket ticket = new Ticket();
        ticket.setId(10L);
        ticket.setStatus(TicketStatus.OPEN);

        when(ticketRepository.findById(10L)).thenReturn(Optional.of(ticket));

        assertThatThrownBy(() ->
                ticketService.updateTicketStatus(10L, new UpdateStatusRequest(TicketStatus.OPEN)))
                .isInstanceOf(InvalidStatusTransitionException.class);
    }

    @Test
    void getTicketById_throwsWhenMissing() {
        when(ticketRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> ticketService.getTicketById(999L))
                .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void getDashboardSummary_aggregatesCountsCorrectly() {
        List<Object[]> rows = List.of(
                new Object[]{TicketStatus.OPEN, 4L},
                new Object[]{TicketStatus.RESOLVED, 2L}
        );
        when(ticketRepository.countGroupedByStatus()).thenReturn(rows);

        DashboardResponse dashboard = ticketService.getDashboardSummary();

        assertThat(dashboard.totalTickets()).isEqualTo(6L);
        assertThat(dashboard.openCount()).isEqualTo(4L);
        assertThat(dashboard.inProgressCount()).isEqualTo(0L);
        assertThat(dashboard.resolvedCount()).isEqualTo(2L);
    }
}