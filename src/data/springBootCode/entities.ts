import type { CodeFile } from "./types";

export const USER_ENTITY: CodeFile = {
  path: "src/main/java/com/agrownet/model/User.java",
  filename: "User.java",
  language: "java",
  category: "ENTITY",
  description: "JPA Entity for User account with role differentiation and Spring Security compatibility",
  content: `package com.agrownet.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false, length = 120)
    private String name;

    @Email
    @NotBlank
    @Column(nullable = false, unique = true, length = 160)
    private String email;

    @Column(length = 20)
    private String phone;

    @NotBlank
    @Column(nullable = false, name = "password_hash")
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role = Role.FARMER;

    @Column(length = 150)
    private String location;

    @Column(name = "avatar_url")
    private String avatarUrl;

    @Column(length = 150)
    private String specialization; // For experts (e.g. Agronomist, Plant Pathologist)

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(precision = 3, scale = 2)
    private Double rating = 5.0;

    @Column(name = "is_verified")
    private Boolean isVerified = false;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Role {
        FARMER,
        EXPERT,
        ADMIN
    }
}`,
};

export const QUESTION_ENTITY: CodeFile = {
  path: "src/main/java/com/agrownet/model/Question.java",
  filename: "Question.java",
  language: "java",
  category: "ENTITY",
  description: "JPA Entity for Farmer Crop Questions & Diagnosis Inquiries",
  content: `package com.agrownet.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "questions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id", nullable = false)
    private User farmer;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "crop_type", nullable = false)
    private String cropType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Urgency urgency = Urgency.MEDIUM;

    @Column(name = "image_url")
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status = Status.OPEN;

    @ElementCollection
    @CollectionTable(name = "question_symptoms", joinColumns = @JoinColumn(name = "question_id"))
    @Column(name = "symptom_name")
    private List<String> symptoms = new ArrayList<>();

    @OneToOne(mappedBy = "question", cascade = CascadeType.ALL, orphanRemoval = true)
    private ExpertSolution solution;

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Comment> comments = new ArrayList<>();

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Category {
        PEST_AND_DISEASE,
        SOIL_AND_NUTRIENTS,
        IRRIGATION,
        WEATHER_DAMAGE,
        SEEDS_AND_SOWING
    }

    public enum Urgency {
        LOW,
        MEDIUM,
        HIGH,
        CRITICAL
    }

    public enum Status {
        OPEN,
        UNDER_REVIEW,
        ANSWERED,
        RESOLVED
    }
}`,
};
