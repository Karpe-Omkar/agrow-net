import type { CodeFile } from "./types";

export const DOCKER_COMPOSE: CodeFile = {
  path: "docker-compose.yml",
  filename: "docker-compose.yml",
  language: "yaml",
  category: "DEPLOYMENT",
  description: "Docker Compose file to orchestrate MySQL 8.0 and Spring Boot backend with 1 command",
  content: `version: '3.8'

services:
  mysql-db:
    image: mysql:8.0
    container_name: agrownet-mysql
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: password123
      MYSQL_DATABASE: agrownet_db
      MYSQL_USER: agrow_user
      MYSQL_PASSWORD: agrow_password
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./src/main/resources/schema.sql:/docker-entrypoint-initdb.d/schema.sql

  spring-backend:
    build: .
    container_name: agrownet-backend
    restart: on-failure
    depends_on:
      - mysql-db
    ports:
      - "8080:8080"
    environment:
      DB_HOST: mysql-db
      DB_PORT: 3306
      DB_NAME: agrownet_db
      DB_USER: agrow_user
      DB_PASSWORD: agrow_password
      JWT_SECRET: 404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
      SMTP_HOST: smtp.gmail.com
      SMTP_PORT: 587
      SMTP_USER: your-email@gmail.com
      SMTP_PASS: your-app-password

volumes:
  mysql_data:`,
};
