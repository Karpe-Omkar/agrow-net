import type { CodeFile } from "./types";

export const APPLICATION_YML: CodeFile = {
  path: "src/main/resources/application.yml",
  filename: "application.yml",
  language: "yaml",
  category: "CONFIG",
  description: "Database, JWT token secret, CORS & JavaMailSender SMTP configuration",
  content: `server:
  port: 8080
  servlet:
    context-path: /

spring:
  application:
    name: agrownet-backend

  datasource:
    url: jdbc:mysql://\${DB_HOST:localhost}:\${DB_PORT:3306}/\${DB_NAME:agrownet_db}?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
    username: \${DB_USER:root}
    password: \${DB_PASSWORD:password123}
    driver-class-name: com.mysql.cj.jdbc.Driver

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true
        dialect: org.hibernate.dialect.MySQLDialect

  # SMTP Mail Configuration (Email OTP & Welcome emails)
  mail:
    host: \${SMTP_HOST:smtp.gmail.com}
    port: \${SMTP_PORT:587}
    username: \${SMTP_USER:your-email@gmail.com}
    password: \${SMTP_PASS:your-16-char-app-password}
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true
            required: true

# Security & JWT Configuration
app:
  jwt:
    secret: \${JWT_SECRET:404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970}
    expiration-ms: 86400000 # 24 hours
    reset-expiration-ms: 600000 # 10 minutes for OTP reset token
  cors:
    allowed-origins: \${CORS_ORIGINS:http://localhost:5173,https://agrownet.vercel.app}
  mail:
    from: \${SMTP_FROM:noreply@agrownet.com}`,
};
