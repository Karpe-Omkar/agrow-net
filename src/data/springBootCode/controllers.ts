import type { CodeFile } from "./types";

export const AUTH_CONTROLLER: CodeFile = {
  path: "src/main/java/com/agrownet/controller/AuthController.java",
  filename: "AuthController.java",
  language: "java",
  category: "CONTROLLER",
  description: "REST API Endpoints for Register, Login, Forgot Password, Verify OTP & Reset Password",
  content: `package com.agrownet.controller;

import com.agrownet.security.JwtTokenProvider;
import com.agrownet.service.AuthService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        Map<String, Object> response = authService.authenticateUser(request.getEmail(), request.getPassword());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        Map<String, Object> response = authService.registerUser(request);
        return ResponseEntity.ok(response);
    }

    /**
     * Request OTP for password reset (matches EMAIL_SETUP_GUIDE.md)
     * POST /api/auth/forgot-password { "email": "user@example.com" }
     */
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        authService.initiatePasswordReset(email);
        return ResponseEntity.ok(Map.of("message", "OTP sent to your registered email address"));
    }

    /**
     * Verify 6-digit OTP and receive reset token
     * POST /api/auth/verify-otp { "email": "user@example.com", "otp": "123456" }
     */
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String otp = body.get("otp");
        String resetToken = authService.verifyOtpAndGenerateResetToken(email, otp);
        return ResponseEntity.ok(Map.of(
            "message", "OTP verified successfully",
            "resetToken", resetToken
        ));
    }

    /**
     * Reset password using token
     * POST /api/auth/reset-password { "token": "...", "newPassword": "..." }
     */
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String newPassword = body.get("newPassword");
        authService.resetPasswordWithToken(token, newPassword);
        return ResponseEntity.ok(Map.of("message", "Password has been reset successfully. Please login."));
    }

    @Data
    public static class LoginRequest {
        @Email @NotBlank private String email;
        @NotBlank private String password;
    }

    @Data
    public static class RegisterRequest {
        @NotBlank private String name;
        @Email @NotBlank private String email;
        @NotBlank private String password;
        private String phone;
        private String role; // FARMER or EXPERT
        private String location;
        private String specialization;
    }
}`,
};

export const QUESTION_CONTROLLER: CodeFile = {
  path: "src/main/java/com/agrownet/controller/QuestionController.java",
  filename: "QuestionController.java",
  language: "java",
  category: "CONTROLLER",
  description: "REST API Endpoints for Farmer Question Submission & Expert Diagnosis Solutions",
  content: `package com.agrownet.controller;

import com.agrownet.model.Question;
import com.agrownet.service.QuestionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    @GetMapping
    public ResponseEntity<List<Question>> getAllQuestions(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String status) {
        return ResponseEntity.ok(questionService.findQuestions(category, status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Question> getQuestionById(@PathVariable Long id) {
        return ResponseEntity.ok(questionService.getQuestionById(id));
    }

    @PostMapping
    public ResponseEntity<Question> createQuestion(
            @RequestBody Question request,
            @AuthenticationPrincipal String userEmail) {
        Question created = questionService.createQuestion(request, userEmail);
        return ResponseEntity.ok(created);
    }

    @PostMapping("/{id}/answer")
    public ResponseEntity<?> submitExpertSolution(
            @PathVariable Long id,
            @RequestBody Map<String, Object> solutionPayload,
            @AuthenticationPrincipal String expertEmail) {
        Question answered = questionService.answerQuestion(id, solutionPayload, expertEmail);
        return ResponseEntity.ok(answered);
    }

    @PostMapping("/{id}/comments")
    public ResponseEntity<?> addComment(
            @PathVariable Long id,
            @RequestBody Map<String, String> commentPayload,
            @AuthenticationPrincipal String authorEmail) {
        return ResponseEntity.ok(questionService.addComment(id, commentPayload.get("message"), authorEmail));
    }
}`,
};
