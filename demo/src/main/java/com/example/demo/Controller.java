package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class Controller {
    private final Service service;

   @GetMapping("/alltasks")
public ResponseEntity<List<task>> getAllTasks(
        @RequestParam(required = false) String status) {

    List<task> tasks;

    if (status != null && !status.isEmpty()) {
        tasks = service.getTasksByStatus(status);   // 👈 filtered
    } else {
        tasks = service.getAllTasks();              // 👈 all
    }

    if (tasks.isEmpty()) {
        return ResponseEntity.noContent().build();
    }

    return ResponseEntity.ok(tasks);
}
    @GetMapping("/tasks/{id}")
    public ResponseEntity<task> getTaskById(@PathVariable Long id ){
        Optional<task> taskOpt = service.getTaskById(id);
        return taskOpt.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }
    @PostMapping("/tasks")
    public ResponseEntity<task> createTask(@RequestBody task task){
        return ResponseEntity.ok(service.createtask(task));
    }
    @PutMapping("/{id}")
    public ResponseEntity<task> updateTask(@PathVariable Long id,@RequestBody task task){
        Optional<task> updatedTask = service.updateTask(id, task);
        return updatedTask.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id){
        boolean deleted = service.deleteTask(id);
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
 }
