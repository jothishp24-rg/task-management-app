package com.taskflow.service;

import com.taskflow.dto.TaskDtos.*;
import com.taskflow.entity.*;
import com.taskflow.exception.ResourceNotFoundException;
import com.taskflow.repository.TaskRepository;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TaskService {
    private final TaskRepository tasks;
    private final CurrentUserService currentUser;

    public TaskService(TaskRepository tasks, CurrentUserService currentUser) {
        this.tasks = tasks;
        this.currentUser = currentUser;
    }

    @Transactional
    public TaskResponse create(TaskRequest req) {
        Task t = new Task();
        t.setUser(currentUser.get());
        apply(t, req);
        return TaskResponse.from(tasks.save(t));
    }

    @Transactional(readOnly = true)
    public List<TaskResponse> list(String search, TaskStatus status, TaskPriority priority, String sortBy, String dir) {
        Long uid = currentUser.get().getId();
        String q = search == null ? "" : search.trim().toLowerCase();

        Comparator<Task> cmp = switch (sortBy == null ? "createdAt" : sortBy) {
            case "dueDate" -> Comparator.comparing(Task::getDueDate, Comparator.nullsLast(Comparator.naturalOrder()));
            case "priority" -> Comparator.comparing(Task::getPriority);
            case "title" -> Comparator.comparing(t -> t.getTitle().toLowerCase());
            case "status" -> Comparator.comparing(Task::getStatus);
            default -> Comparator.comparing(Task::getCreatedAt);
        };
        if (!"asc".equalsIgnoreCase(dir)) cmp = cmp.reversed();

        return tasks.findByUserId(uid).stream()
                .filter(t -> status == null || t.getStatus() == status)
                .filter(t -> priority == null || t.getPriority() == priority)
                .filter(t -> q.isEmpty()
                        || t.getTitle().toLowerCase().contains(q)
                        || (t.getDescription() != null && t.getDescription().toLowerCase().contains(q)))
                .sorted(cmp)
                .map(TaskResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TaskResponse get(Long id) { return TaskResponse.from(owned(id)); }

    @Transactional
    public TaskResponse update(Long id, TaskRequest req) {
        Task t = owned(id);
        apply(t, req);
        return TaskResponse.from(tasks.save(t));
    }

    @Transactional
    public TaskResponse updateStatus(Long id, TaskStatus status) {
        Task t = owned(id);
        t.setStatus(status);
        return TaskResponse.from(tasks.save(t));
    }

    @Transactional
    public void delete(Long id) { tasks.delete(owned(id)); }

    /** Loads a task only if it belongs to the authenticated user; otherwise behaves as "not found". */
    private Task owned(Long id) {
        return tasks.findByIdAndUserId(id, currentUser.get().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
    }

    private void apply(Task t, TaskRequest r) {
        t.setTitle(r.title().trim());
        t.setDescription(r.description());
        t.setStatus(r.status() == null ? TaskStatus.TODO : r.status());
        t.setPriority(r.priority() == null ? TaskPriority.MEDIUM : r.priority());
        t.setDueDate(r.dueDate());
    }
}
