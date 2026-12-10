package com.taskflow.repository;

import com.taskflow.entity.Task;
import com.taskflow.entity.TaskStatus;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUserId(Long userId);
    Optional<Task> findByIdAndUserId(Long id, Long userId);

    long countByUserId(Long userId);
    long countByUserIdAndStatus(Long userId, TaskStatus status);
    long countByUserIdAndStatusNotAndDueDateBefore(Long userId, TaskStatus status, LocalDate date);

    List<Task> findTop5ByUserIdOrderByCreatedAtDesc(Long userId);
    List<Task> findTop5ByUserIdAndStatusNotAndDueDateGreaterThanEqualOrderByDueDateAsc(
            Long userId, TaskStatus status, LocalDate date);
}
