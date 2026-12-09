package com.support.tracker.dto;

import com.support.tracker.model.TicketStatus;
import com.support.tracker.model.TicketStatusHistory;
import java.time.LocalDateTime;

public record StatusHistoryResponse(
        Long id,
        TicketStatus previousStatus,
        TicketStatus newStatus,
        LocalDateTime changedAt
) {
    public static StatusHistoryResponse from(TicketStatusHistory history) {
        return new StatusHistoryResponse(
                history.getId(),
                history.getPreviousStatus(),
                history.getNewStatus(),
                history.getChangedAt()
        );
    }
}