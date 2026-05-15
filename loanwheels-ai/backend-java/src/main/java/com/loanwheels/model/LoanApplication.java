package com.loanwheels.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "loan_applications")
public class LoanApplication {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String userId;

    @Column(nullable = false)
    private String vehicleModel;

    @Column(nullable = false)
    private Double vehiclePrice;

    @Column(nullable = false)
    private Double loanAmount;

    @Column(nullable = false)
    private Integer tenor;

    @Column(nullable = false)
    private String status; // PENDING, APPROVED, REJECTED

    private Float aiScore;

    @Column(columnDefinition = "TEXT")
    private String aiReasoning;

    private LocalDateTime createdAt = LocalDateTime.now();
}
