"use client";

import React, { useState } from "react";
import { AgriStore } from "@/services/agriStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KeyRound, Mail, CheckCircle2, AlertCircle, Loader2, ArrowLeft } from "lucide-react";

interface ForgotPasswordModalProps {
  onClose: () => void;
  onSuccess?: (email: string) => void;
}

type Step = "request" | "verify" | "reset" | "success";

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<Step>("request");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentOtp, setSentOtp] = useState<string | null>(null);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));

    try {
      const record = AgriStore.sendOtpEmail(email, "PASSWORD_RESET");
      setSentOtp(record.otp); // In real app, this would come from email
      setStep("verify");
    } catch {
      setError("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    await new Promise((r) => setTimeout(r, 600));

    const result = AgriStore.verifyOtp(email, otp);
    if (result.valid) {
      setResetToken(result.resetToken || "");
      setStep("reset");
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    await new Promise((r) => setTimeout(r, 600));

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    // Simulate successful reset
    setStep("success");
    setLoading(false);
    onSuccess?.(email);
  };

  const resendOtp = () => {
    const record = AgriStore.sendOtpEmail(email, "PASSWORD_RESET");
    setSentOtp(record.otp);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
        {/* Header */}
        <div className="bg-emerald-600 p-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur">
              <KeyRound className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-white font-bold text-lg">
              {step === "request" ? "Forgot Password" : step === "verify" ? "Verify OTP" : step === "reset" ? "Reset Password" : "Password Reset Complete"}
            </h2>
          </div>
          <p className="text-emerald-100 text-sm">
            {step === "request"
              ? "Enter your registered email to receive a 6-digit OTP"
              : step === "verify"
                ? "Enter the 6-digit code sent to your email"
                : step === "reset"
                  ? "Create a new password for your account"
                  : "Your password has been reset successfully"}
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* Step 1: Request OTP */}
          {step === "request" && (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-emerald-900">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                  <Input
                    type="email"
                    placeholder="you@farm.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9 border-emerald-200 focus:border-emerald-500"
                  />
                </div>
                <p className="text-[11px] text-emerald-500">
                  We'll send a 6-digit verification code to this email
                </p>
              </div>
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 border border-rose-100">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span className="text-sm text-rose-700">{error}</span>
                </div>
              )}
              <Button
                type="submit"
                disabled={loading || !email}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 shadow-lg shadow-emerald-600/25 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    Send OTP Code
                  </>
                )}
              </Button>
            </form>
          )}

          {/* Step 2: Verify OTP */}
          {step === "verify" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-600">Code sent to</span>
                <span className="text-xs text-emerald-900 font-medium">{email}</span>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-emerald-900">6-Digit OTP Code</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={otp[i - 1] || ""}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        const newOtp = (otp || "").slice(0, i - 1) + val + (otp || "").slice(i);
                        setOtp(newOtp);
                      }}
                      onKeyDown={(e) => {
                        if (e.key >= "0" && e.key <= "9" && i < 6) {
                          setTimeout(() => {
                            const next = document.querySelector(`input:nth-child(${i + 1})`) as HTMLInputElement;
                            next?.focus();
                          }, 50);
                        }
                      }}
                      className="w-8 h-10 text-center text-lg font-mono text-emerald-900 border border-emerald-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                  ))}
                </div>
                <input
                  type="hidden"
                  value={otp}
                  readOnly
                />
                <p className="text-[11px] text-emerald-500">
                  Check your email inbox (or spam folder) for the code
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-600 cursor-pointer hover:underline" onClick={resendOtp}>
                    Didn't receive code? Resend
                  </span>
                  <span className="text-emerald-500">Expires in 10 min</span>
                </div>
              </div>
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 border border-rose-100">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span className="text-sm text-rose-700">{error}</span>
                </div>
              )}
              <Button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 shadow-lg shadow-emerald-600/25 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Verify & Continue
                  </>
                )}
              </Button>
            </form>
          )}

          {/* Step 3: Reset Password */}
          {step === "reset" && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-emerald-900">New Password</Label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="border-emerald-200 focus:border-emerald-500"
                />
                <p className="text-[11px] text-emerald-500">
                  Minimum 8 characters
                </p>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-emerald-900">Confirm Password</Label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 border border-rose-100">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  <span className="text-sm text-rose-700">{error}</span>
                </div>
              )}
              <Button
                type="submit"
                disabled={loading || !newPassword || !confirmPassword}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 shadow-lg shadow-emerald-600/25 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    Reset Password
                  </>
                )}
              </Button>
            </form>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900 mb-2">Password Reset Complete</h3>
              <p className="text-emerald-600 text-sm mb-6">
                Your password has been successfully reset. You can now login with your new credentials.
              </p>
              <Button
                onClick={onClose}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3"
              >
                Go to Login
              </Button>
            </div>
          )}
        </div>

        <div className="border-t border-emerald-50 bg-emerald-50/50 p-4">
          <p className="text-[11px] text-emerald-500 text-center">
            💡 Demo Mode: OTP codes are simulated locally. Check browser console for sent OTP details.
          </p>
        </div>
      </div>
    </div>
  );
};
