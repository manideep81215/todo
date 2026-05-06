package com.example.demo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import lombok.*;

import java.util.Date;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
private  Long id;
    private String title;
    private String subject;
    private String desciption;
    @Column(updatable = false)
    private Date Created_At;
    private Date Modified_At;
    private status status;
   public enum status{
       PENDING,COMPLETED
   }

   @PrePersist
   protected void onCreate() {
       Date now = new Date();
       this.Created_At = now;
       this.Modified_At = now;
   }

   @PreUpdate
   protected void onUpdate() {
       this.Modified_At = new Date();
   }
}
