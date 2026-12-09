import type { CodeFile } from "./types";

export const SCHEMA_SQL: CodeFile = {
  path: "src/main/resources/schema.sql",
  filename: "schema.sql",
  language: "sql",
  category: "DATABASE",
  description: "Production MySQL schema with tables, indices, and sample agricultural data",
  content: `-- ========================================================
-- AgrowNet Agricultural Platform - MySQL Database Schema
-- Compatible with MySQL 8.0+
-- ========================================================

CREATE DATABASE IF NOT EXISTS agrownet_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE agrownet_db;

-- 1. Users table (Farmers, Agricultural Experts, Admins)
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('FARMER', 'EXPERT', 'ADMIN') NOT NULL DEFAULT 'FARMER',
    location VARCHAR(150),
    avatar_url VARCHAR(500),
    specialization VARCHAR(150),
    experience_years INT DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 5.00,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB;

-- 2. Farmer Questions & Inquiries
CREATE TABLE IF NOT EXISTS questions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    crop_type VARCHAR(120) NOT NULL,
    category ENUM('PEST_AND_DISEASE', 'SOIL_AND_NUTRIENTS', 'IRRIGATION', 'WEATHER_DAMAGE', 'SEEDS_AND_SOWING') NOT NULL,
    urgency ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL DEFAULT 'MEDIUM',
    image_url VARCHAR(500),
    status ENUM('OPEN', 'UNDER_REVIEW', 'ANSWERED', 'RESOLVED') NOT NULL DEFAULT 'OPEN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_question_status (status),
    INDEX idx_question_category (category),
    INDEX idx_question_crop (crop_type)
) ENGINE=InnoDB;

-- 3. Symptoms tags mapping
CREATE TABLE IF NOT EXISTS question_symptoms (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    question_id BIGINT NOT NULL,
    symptom_name VARCHAR(100) NOT NULL,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Expert Diagnosis & Prescriptions (Answers)
CREATE TABLE IF NOT EXISTS expert_solutions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    question_id BIGINT NOT NULL UNIQUE,
    expert_id BIGINT NOT NULL,
    diagnosis TEXT NOT NULL,
    treatment_plan TEXT NOT NULL,
    farmer_rating INT DEFAULT NULL,
    farmer_feedback TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    FOREIGN KEY (expert_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. Recommended Medicines (Organic & Chemical)
CREATE TABLE IF NOT EXISTS recommended_medicines (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    solution_id BIGINT NOT NULL,
    medicine_name VARCHAR(150) NOT NULL,
    type ENUM('ORGANIC', 'CHEMICAL') NOT NULL,
    dosage VARCHAR(120) NOT NULL,
    application_mode VARCHAR(150) NOT NULL,
    frequency VARCHAR(120) NOT NULL,
    FOREIGN KEY (solution_id) REFERENCES expert_solutions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. Follow-up comments / consultations
CREATE TABLE IF NOT EXISTS question_comments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    question_id BIGINT NOT NULL,
    author_id BIGINT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 7. Email OTP Verifications (Password reset & account confirmation)
CREATE TABLE IF NOT EXISTS otp_verifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(160) NOT NULL,
    otp_hash VARCHAR(255) NOT NULL,
    purpose ENUM('PASSWORD_RESET', 'REGISTRATION') NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    is_used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_otp_email (email)
) ENGINE=InnoDB;`,
};
