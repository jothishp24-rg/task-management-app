package com.taskflow.dto;

import java.util.List;

public record DashboardStats(long total, long todo, long inProgress, long completed, long overdue,
                             double completionPercentage,
                             List<TaskDtos.TaskResponse> recentTasks,
                             List<TaskDtos.TaskResponse> upcomingDeadlines) {}
