package com.taskflow.controller;

import com.taskflow.dto.DashboardStats;
import com.taskflow.service.DashboardService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService service;

    public DashboardController(DashboardService service) { this.service = service; }

    @GetMapping("/stats")
    public DashboardStats stats() { return service.stats(); }
}
