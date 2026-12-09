# AgrowNet - Smart Agriculture Advisory Platform

AgrowNet is a comprehensive smart agriculture platform designed to connect farmers with agricultural experts, provide real-time crop diagnoses, and optimize agricultural operations through technology.

## 🌱 Overview

AgrowNet empowers farmers with tools to:
- Submit crop questions and problems to verified agricultural experts
- Receive expert diagnoses with treatment plans and medicine recommendations
- Track consultation threads with follow-up comments
- Secure authentication with JWT and email OTP password reset

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, TypeScript, React Router, Tailwind CSS, shadcn/ui |
| **Backend** | Java 17, Spring Boot 3.3, Spring Security, Spring Data JPA |
| **Database** | MySQL 8.0 |
| **Authentication** | JWT (JJWT 0.12.5), BCrypt password hashing |
| **Email Service** | JavaMailSender (SMTP) for OTP delivery |
| **Build Tool** | Maven |
| **Deployment** | Vercel (frontend), Docker Compose (backend) |

## 📁 Project Structure

```
agrownet/
├── README.md
├── vercel.json
├── package.json
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── globals.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── AskQuestionForm.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── QuestionFeed.tsx
│   │   ├── QuestionThread.tsx
│   │   ├── ExpertSolutionCard.tsx
│   │   ├── ForgotPasswordModal.tsx
│   │   ├── EmailOTPPreview.tsx
│   │   ├── CodeExplorer.tsx
│   │   └── DeploymentGuide.tsx
│   │   └── ui/ (shadcn/ui components)
│   ├── data/
│   │   └── springBootCode/
│   │       ├── types.ts
│   │       ├── pomXml.ts
│   │       ├── applicationYml.ts
│   │       ├── schema.sql.ts
│   │       ├── entities.ts
│   │       ├── security.ts
│   │       ├── services.ts
│   │       ├── controllers.ts
│   │       ├── deployment.ts
│   │       └── index.ts
│   ├── pages/
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   └── services/
│       └── agriStore.ts
```

## 🚀 Quick Start (Frontend)

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The frontend will be available at `http://localhost:5173`.

## ☕ Backend (Spring Boot + MySQL)

The complete Spring Boot backend code is available in the Code Explorer modal within the app, or directly in `src/data/springBootCode/`.

### Backend Files

| File | Description |
|------|-------------|
| `pom.xml` | Maven dependencies |
| `application.yml` | Database, JWT, SMTP configuration |
| `schema.sql` | MySQL 8.0 database schema |
| `User.java` | JPA entity with role-based access |
| `Question.java` | JPA entity for crop inquiries |
| `JwtTokenProvider.java` | JWT generation & validation |
| `SecurityConfig.java` | Spring Security 6 configuration |
| `EmailService.java` | HTML email OTP delivery |
| `AuthController.java` | Auth REST endpoints |
| `QuestionController.java` | Question & solution REST endpoints |
| `docker-compose.yml` | MySQL + Spring Boot orchestration |

### Running the Backend with Docker

```bash
cd backend

# Configure environment variables
cp .env.example .env
# Edit .env with your MySQL & SMTP credentials

# Start MySQL and Spring Boot
docker-compose up -d

# Backend API available at http://localhost:8080
```

### Manual Backend Setup

```bash
cd backend

# Build
mvn clean package

# Run
mvn spring-boot:run
```

## 🔐 Authentication Flow

### Email OTP Password Reset

1. User clicks "Forgot Password" on login page
2. User enters their registered email address
3. System generates a 6-digit OTP and sends it via email (SMTP)
4. User enters the OTP code received in email
5. System verifies OTP and issues a password reset token
6. User sets a new password using the reset token

### JWT Authentication

- Login returns a JWT token valid for 24 hours
- Token is stored in localStorage and sent as `Authorization: Bearer <token>` header
- Password reset tokens are valid for 10 minutes
- Role-based access control: FARMER, EXPERT, ADMIN

## 📧 Email Configuration

Configure SMTP in `application.yml` or via environment variables:

```yaml
spring:
  mail:
    host: smtp.gmail.com
    port: 587
    username: your-email@gmail.com
    password: your-app-password
    properties:
      mail:
        smtp:
          auth: true
          starttls:
            enable: true
```

For Gmail, use an [App Password](https://myaccount.google.com/apppasswords) instead of your regular password.

## 🌐 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Vercel auto-detects Vite and deploys on every push
4. `vercel.json` is pre-configured for static deployment

### Backend (Railway / Render / AWS)

1. Deploy Spring Boot JAR to your Java hosting provider
2. Provision MySQL 8.0 database
3. Set environment variables (DB credentials, JWT secret, SMTP)
4. Update CORS allowed origins to include your Vercel domain

### Environment Variables

```env
# Frontend
VITE_API_URL=https://your-backend-api.com/api

# Backend
DB_HOST=your-mysql-host
DB_PORT=3306
DB_NAME=agrownet_db
DB_USER=your-db-user
DB_PASSWORD=your-db-password
JWT_SECRET=your-256-bit-secret-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@agrownet.com
CORS_ORIGINS=https://agrownet.vercel.app
```

## 🎨 Design System

- **Primary Color**: Emerald (#059669) - represents growth and agriculture
- **Accent**: Earth tones and sage greens
- **Typography**: System fonts with serif headings for brand character
- **Components**: shadcn/ui with custom emerald theme
- **Responsive**: Mobile-first design with Tailwind CSS

## 📊 Features

### Farmer Features
- Submit crop inquiries with symptoms, urgency, and photos
- Browse community questions and expert answers
- Rate expert solutions and provide feedback
- Follow-up comments on consultation threads
- Secure login with JWT authentication
- Email OTP password reset

### Expert Features
- View open questions awaiting review
- Provide diagnoses with treatment plans
- Recommend organic and chemical medicines
- Add preventive measures
- Engage in follow-up discussions with farmers

### Technical Features
- Role-based access control (FARMER, EXPERT, ADMIN)
- Stateless JWT authentication
- Email OTP with 10-minute expiry
- MySQL database with proper indexing
- Docker Compose for local development
- Vercel-ready frontend configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues or questions:
- Check backend logs for email service errors
- Verify SMTP credentials
- Test with Ethereal Email for development
- Review email templates in `EmailService.java`

---

**AgrowNet** - Empowering Farmers with Smart Crop Advisory 🌾