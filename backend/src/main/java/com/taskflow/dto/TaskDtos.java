package com.taskflow.dto;

import com.taskflow.entity.Task;
import com.taskflow.entity.TaskPriority;
import com.taskflow.entity.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class TaskDtos {
    public record TaskRequest(
            @NotBlank(message = "Title is required") @Size(max = 150, message = "Title must be 150 characters or fewer") String title,
            @Size(max = 5000, message = "Description is too long") String description,
            TaskStatus status,
            TaskPriority priority,
            LocalDate dueDate) {}

    public record StatusRequest(@NotNull(message = "Status is required") TaskStatus status) {}

    public record TaskResponse(Long id, String title, String description, TaskStatus status, TaskPriority priority,
                               LocalDate dueDate, LocalDateTime createdAt, LocalDateTime updatedAt, Long userId) {
        public static TaskResponse from(Task t) {
            return new TaskResponse(t.getId(), t.getTitle(), t.getDescription(), t.getStatus(), t.getPriority(),
                    t.getDueDate(), t.getCreatedAt(), t.getUpdatedAt(), t.getUser().getId());
        }
    }
}
