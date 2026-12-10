package com.taskflow.service;

import com.taskflow.dto.DashboardStats;
import com.taskflow.dto.TaskDtos.TaskResponse;
import com.taskflow.entity.TaskStatus;
import com.taskflow.repository.TaskRepository;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DashboardService {
    private final TaskRepository tasks;
    private final CurrentUserService currentUser;

    public DashboardService(TaskRepository tasks, CurrentUserService currentUser) {
        this.tasks = tasks;
        this.currentUser = currentUser;
    }

    @Transactional(readOnly = true)
    public DashboardStats stats() {
        Long uid = currentUser.get().getId();
        LocalDate today = LocalDate.now();
        long total = tasks.countByUserId(uid);
        long todo = tasks.countByUserIdAndStatus(uid, TaskStatus.TODO);
        long inProgress = tasks.countByUserIdAndStatus(uid, TaskStatus.IN_PROGRESS);
        long completed = tasks.countByUserIdAndStatus(uid, TaskStatus.COMPLETED);
        long overdue = tasks.countByUserIdAndStatusNotAndDueDateBefore(uid, TaskStatus.COMPLETED, today);
        double pct = total == 0 ? 0 : Math.round(completed * 1000.0 / total) / 10.0;
        return new DashboardStats(total, todo, inProgress, completed, overdue, pct,
                tasks.findTop5ByUserIdOrderByCreatedAtDesc(uid).stream().map(TaskResponse::from).toList(),
                tasks.findTop5ByUserIdAndStatusNotAndDueDateGreaterThanEqualOrderByDueDateAsc(
                        uid, TaskStatus.COMPLETED, today).stream().map(TaskResponse::from).toList());
    }
}
