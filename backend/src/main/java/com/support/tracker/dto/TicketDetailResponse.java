package com.support.tracker.dto;

import com.support.tracker.model.*;
import java.time.LocalDateTime;
import java.util.List;

public record TicketDetailResponse(
        Long id,
        String subject,
        String description,
        TicketCategory category,
        TicketPriority priority,
        TicketStatus status,
        LocalDateTime createdAt,
        List<StatusHistoryResponse> statusHistory
) {
    public static TicketDetailResponse from(Ticket ticket, List<TicketStatusHistory> history) {
        return new TicketDetailResponse(
                ticket.getId(),
                ticket.getSubject(),
                ticket.getDescription(),
                ticket.getCategory(),
                ticket.getPriority(),
                ticket.getStatus(),
                ticket.getCreatedAt(),
                history.stream().map(StatusHistoryResponse::from).toList()
        );
    }
}