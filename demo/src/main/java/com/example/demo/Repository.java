package com.example.demo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
@org.springframework.stereotype.Repository
public interface Repository extends JpaRepository<task,Long> {
             List<task>   findByStatus(String Status);
}
