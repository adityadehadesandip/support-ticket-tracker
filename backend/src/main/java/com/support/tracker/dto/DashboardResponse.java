package com.support.tracker.dto;

public record DashboardResponse(
        long totalTickets,
        long openCount,
        long inProgressCount,
        long resolvedCount
) {}