package com.support.tracker.dto;

import com.support.tracker.model.TicketStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateStatusRequest(
        @NotNull(message = "Status is required (OPEN, IN_PROGRESS, or RESOLVED)")
        TicketStatus status
) {}