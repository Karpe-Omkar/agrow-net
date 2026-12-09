# 📧 AgrowNet Email OTP Integration Setup Guide

## Overview
The forgot password functionality has been upgraded from console-based OTP logging to **email-based OTP delivery** using **Nodemailer + SMTP**.

### What Changed?
- ❌ **Old:** OTP printed to backend terminal (manual lookup)
- ✅ **New:** OTP sent directly to user's registered email address

---

## Setup Instructions

### 1. Install Nodemailer Package

```bash
cd backend
npm install nodemailer @types/nodemailer
```

### 2. Configure SMTP Settings in `.env`

The `.env` file already has placeholder SMTP configuration. Update it with your actual email service credentials.

#### Option A: Using Gmail (Free with App Password)

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@agrownet.com
```

**Steps to get Gmail App Password:**
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification
3. Create an App Password for Mail
4. Copy the 16-character password to `SMTP_PASS`

#### Option B: Using Ethereal Email (Free Test Email Service)

Great for development/testing (emails are captured, not actually sent):

```env
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_ethereal_email@ethereal.email
SMTP_PASS=your_ethereal_password
SMTP_FROM=noreply@agrownet.com
```

**To create Ethereal account:**
1. Visit [Ethereal Email](https://ethereal.email/)
2. Click "Create Ethereal Account"
3. Copy credentials to `.env`

#### Option C: Using SendGrid, Mailgun, AWS SES, etc.

Update `SMTP_HOST` and credentials accordingly. All SMTP-compatible services work.

### 3. Backend File Changes

**Files Created:**
- ✅ `backend/src/email/email.service.ts` - Email sending logic with HTML templates
- ✅ `backend/src/email/email.module.ts` - NestJS module for dependency injection

**Files Updated:**
- ✅ `backend/src/auth/auth.service.ts` - Now uses EmailService to send OTPs
- ✅ `backend/src/auth/dto/forgot-password.dto.ts` - Changed from `phone` to `email`
- ✅ `backend/src/auth/dto/verify-otp.dto.ts` - Changed from `phone` to `email`
- ✅ `backend/src/auth/auth.module.ts` - Imported EmailModule
- ✅ `backend/src/app.module.ts` - Imported EmailModule globally
- ✅ `backend/package.json` - Added nodemailer & @types/nodemailer dependencies

### 4. Frontend File Changes

**Files Updated:**
- ✅ `frontend/src/services/authService.js` - Updated to use email instead of phone
- ✅ `frontend/src/components/auth/ForgotPassword.jsx` - Email input instead of phone
- ✅ `frontend/src/components/auth/VerifyOtp.jsx` - Email display instead of phone

---

## Testing the Integration

### Step 1: Build and Run Backend

```bash
cd backend
npm run build
npm run start:dev
```

### Step 2: Test Forgot Password Flow

#### Using Ethereal Email (Recommended for Testing):

1. Register a user or use existing account with email
2. Navigate to `/forgot-password`
3. Enter registered email address
4. Click "Send OTP"
5. **Check Ethereal Dashboard:**
   - Go to [Ethereal Dashboard](https://ethereal.email/)
   - Log in with your Ethereal credentials
   - View received email with OTP
6. Extract the OTP and enter in `/verify-otp`
7. Set new password at `/reset-password`

#### Using Gmail:

1. Enter registered email
2. Click "Send OTP"
3. Check **Gmail Inbox** (not spam folder)
4. Look for email with subject: **"AgrowNet - Password Reset OTP"**
5. Extract 6-digit OTP from email
6. Continue with verification flow

### Step 3: Email Templates

The system sends 3 types of emails:
- 📧 **OTP Email** - Password reset code (1-time use, 10 minutes validity)
- 👋 **Welcome Email** - Sent on user registration
- ✅ **Reset Success Email** - Confirmation after password change

All templates are professionally formatted with HTML styling.

---

## API Changes

### Forgot Password Endpoint

**Old Request:**
```json
POST /auth/forgot-password
{
  "phone": "+1234567890"
}
```

**New Request:**
```json
POST /auth/forgot-password
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "OTP sent to your registered email address"
}
```

### Verify OTP Endpoint

**Old Request:**
```json
POST /auth/verify-otp
{
  "phone": "+1234567890",
  "otp": "123456"
}
```

**New Request:**
```json
POST /auth/verify-otp
{
  "email": "user@example.com",
  "otp": "123456"
}
```

**Response:**
```json
{
  "message": "OTP verified successfully",
  "resetToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Reset Password Endpoint (No Changes)

```json
POST /auth/reset-password
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "newPassword": "NewPass123!@#"
}
```

---

## Environment Variables Reference

Add these to your `.backend/.env` file:

```env
# SMTP Configuration
SMTP_HOST=smtp.gmail.com          # SMTP server address
SMTP_PORT=587                      # Port (587 for TLS, 465 for SSL)
SMTP_SECURE=false                  # true for SSL, false for TLS
SMTP_USER=your-email@gmail.com     # SMTP username/email
SMTP_PASS=app-password-16-char     # SMTP password or app password
SMTP_FROM=noreply@agrownet.com     # From address in emails
```

---

## Troubleshooting

### Email Not Sending?

**Check these:**
1. ✅ SMTP credentials are correct
2. ✅ Firewall/network allows SMTP port (587 or 465)
3. ✅ Check backend logs for error details
4. ✅ Verify email address in user schema (not null)
5. ✅ Check `.env` file is loaded correctly

**Debug Logs:**
- Backend logs email send attempts in `EmailService`
- Check `AuthService` logs for OTP generation
- Frontend logs API responses in browser console

### Gmail Not Receiving?

1. Check Spam folder
2. Less Secure Apps might be blocked - use App Password instead
3. Verify Gmail account allows third-party apps

### Ethereal Email?

1. Emails don't actually send, they're captured
2. View at [Ethereal Dashboard](https://ethereal.email/)
3. Perfect for development/testing - no rate limits

---

## Security Considerations

✅ **Implemented:**
- OTP hashed with SHA256 before storage
- OTP expires in 10 minutes
- Reset token expires in 10 minutes
- Email validation with `@IsEmail()` decorator
- Secure password hashing with bcrypt

⚠️ **Recommendations:**
1. Rotate SMTP credentials regularly
2. Use environment variables (never commit `.env`)
3. Use TLS/SSL for SMTP (port 587 or 465)
4. Monitor failed login attempts
5. Add rate limiting to auth endpoints

---

## Code Examples

### Sending OTP from AuthService
```typescript
// Automatically called by AuthService.forgotPassword()
await this.emailService.sendOtpEmail(email, otp);
```

### Sending Welcome Email (on Registration)
```typescript
// Can be added to AuthService.register()
await this.emailService.sendWelcomeEmail(user.email, user.name);
```

### Sending Reset Success Email
```typescript
// Automatically called by AuthService.resetPassword()
await this.emailService.sendResetSuccessEmail(user.email, user.name);
```

---

## Next Steps

1. ✅ Install nodemailer: `npm install nodemailer`
2. ✅ Configure `.env` with SMTP credentials
3. ✅ Test the forgot password flow
4. ✅ Consider adding rate limiting to auth endpoints
5. ✅ Monitor email delivery in production
6. ✅ Add more email templates (welcome, notifications, etc.)

---

## Support

For issues or questions:
- Check backend logs for email service errors
- Verify SMTP credentials
- Test with Ethereal Email first for troubleshooting
- Review email templates in `email.service.ts`

---

**Implementation Date:** February 14, 2026  
**Integration:** Nodemailer + SMTP for Email OTP  
**Status:** ✅ Complete and Ready for Testing
