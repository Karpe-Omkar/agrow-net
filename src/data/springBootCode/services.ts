import type { CodeFile } from "./types";

export const EMAIL_SERVICE: CodeFile = {
  path: "src/main/java/com/agrownet/service/EmailService.java",
  filename: "EmailService.java",
  language: "java",
  category: "SERVICE",
  description: "HTML Email Service with OTP delivery, Welcome message & Reset confirmation (JavaMailSender)",
  content: `package com.agrownet.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("\${app.mail.from:noreply@agrownet.com}")
    private String fromEmail;

    /**
     * Send 6-digit OTP code to user's registered email address
     * Matches the specification in EMAIL_SETUP_GUIDE.md
     */
    @Async
    public void sendOtpEmail(String toEmail, String otp) {
        String subject = "AgrowNet - Password Reset OTP";
        String htmlContent = """
            <!DOCTYPE html>
            <html>
            <body style="font-family: Arial, sans-serif; background-color: #f0fdf4; margin: 0; padding: 24px;">
              <div style="max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 32px; border: 1px solid #bbf7d0;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 20px;">
                  <span style="font-size: 24px;">🌱</span>
                  <h2 style="color: #059669; margin: 0;">AgrowNet Agricultural Platform</h2>
                </div>
                <p style="color: #374151; font-size: 16px;">Hello,</p>
                <p style="color: #374151; font-size: 15px; line-height: 1.5;">
                  You requested a password reset for your AgrowNet account. Use the 6-digit verification code below to proceed:
                </p>
                <div style="text-align: center; margin: 28px 0;">
                  <div style="display: inline-block; background-color: #ecfdf5; border: 2px dashed #059669; border-radius: 8px; padding: 14px 32px; font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #047857;">
                    %s
                  </div>
                </div>
                <p style="color: #6b7280; font-size: 13px;">
                  ⚠️ This code is valid for <strong>10 minutes</strong>. Never share this code with anyone.
                </p>
                <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
                <p style="color: #9ca3af; font-size: 12px; text-align: center;">
                  AgrowNet • Empowering Farmers with Smart Crop Advisory
                </p>
              </div>
            </body>
            </html>
            """.formatted(otp);

        sendHtmlMail(toEmail, subject, htmlContent);
    }

    @Async
    public void sendWelcomeEmail(String toEmail, String name) {
        String subject = "Welcome to AgrowNet Smart Agriculture!";
        String htmlContent = """
            <div style="font-family: sans-serif; padding: 20px;">
              <h2 style="color: #059669;">Welcome to AgrowNet, %s!</h2>
              <p>You can now ask agricultural questions directly to verified agronomists and plant doctors.</p>
            </div>
            """.formatted(name);
        sendHtmlMail(toEmail, subject, htmlContent);
    }

    private void sendHtmlMail(String to, String subject, String htmlContent) {
        if (mailSender == null) {
            System.out.printf("[EmailService Log] Mail to: %s | Subject: %s%n", to, subject);
            return;
        }
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to dispatch email: " + e.getMessage());
        }
    }
}`,
};
