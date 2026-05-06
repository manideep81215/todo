package com.example.demo;

import java.util.List;
import java.util.Optional;

import lombok.RequiredArgsConstructor;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class Service {
private  final Repository repository;


    public task createtask(task task ){
        return repository.save(task);
    }

    public Optional<task> getTaskById(Long id){
        return repository.findById(id);
    }

        public List<task> getTasksByStatus(String status) {
    return repository.findByStatus(status);
}
    public List<task> getAllTasks() {
    return repository.findAll();
}

    public Optional<task> updateTask(Long id, task updatedTask) {
        Optional<task> existingTaskOptional = repository.findById(id);
        if (existingTaskOptional.isEmpty()) {
            return Optional.empty();
        }

        task existingTask = existingTaskOptional.get();
        if (updatedTask.getTitle() != null) {
            existingTask.setTitle(updatedTask.getTitle());
        }if(updatedTask.getSubject() != null){
            existingTask.setSubject(updatedTask.getSubject());
        }
        if (updatedTask.getDesciption() != null) {
            existingTask.setDesciption(updatedTask.getDesciption());
        }
        if (updatedTask.getStatus() != null) {
            existingTask.setStatus(updatedTask.getStatus());
        }
        return Optional.of(repository.save(existingTask));
    }

    public boolean deleteTask(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }
        repository.deleteById(id);
        return true;
    }
}
