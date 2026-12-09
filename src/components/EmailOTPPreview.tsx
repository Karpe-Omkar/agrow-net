"use client";

import React, { useState, useEffect } from "react";
import { AgriStore, EmailOTPRecord } from "@/services/agriStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Clock, CheckCircle2, Copy, Eye, EyeOff } from "lucide-react";

interface EmailOTPPreviewProps {
  onClose: () => void;
}

export const EmailOTPPreview: React.FC<EmailOTPPreviewProps> = ({ onClose }) => {
  const [logs, setLogs] = useState<EmailOTPRecord[]>([]);
  const [showOtp, setShowOtp] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLogs(AgriStore.getEmailLogs());
  }, []);

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const copyOtp = (otp: string) => {
    navigator.clipboard.writeText(otp);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300 flex flex-col h-[600px]">
        {/* Header */}
        <div className="bg-emerald-600 p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-white" />
            <h2 className="text-white font-bold text-lg">Email OTP Delivery Log</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <span className="sr-only">Close</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-4 overflow-y-auto flex-1">
          {logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-400 mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-emerald-900">No emails sent yet</h3>
              <p className="text-emerald-500 text-sm">
                Trigger a forgot password flow to see email OTP delivery logs here
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <Card key={log.id} className="border-emerald-100">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-emerald-900">
                          {log.purpose === "PASSWORD_RESET" ? "🔑 Password Reset" : "👋 Welcome Email"}
                        </span>
                        <Badge
                          variant={log.used ? "default" : "outline"}
                          className={`text-[10px] ${
                            log.used
                              ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                              : "text-emerald-600 border-emerald-200"
                          }`}
                        >
                          {log.used ? "Used" : "Pending"}
                        </Badge>
                      </div>
                      <span className="text-[10px] text-emerald-400">{formatTime(log.sentAt)}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-emerald-600 font-medium">{log.email}</span>
                      <span className="text-emerald-500">Expires: {formatTime(log.expiresAt)}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100 mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-semibold text-emerald-700">OTP Code</span>
                        <button
                          onClick={() => copyOtp(log.otp)}
                          className="text-[10px] text-emerald-600 hover:text-emerald-800 flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" /> Copy
                        </button>
                      </div>
                      <div className="flex items-center justify-center">
                        <span
                          className={`font-mono text-xl font-bold tracking-wider px-3 py-1.5 rounded border ${
                            showOtp[log.id]
                              ? "bg-white text-emerald-800 border-emerald-200 shadow-sm"
                              : "bg-emerald-100 text-emerald-400 border-emerald-100"
                          }`}
                          onClick={() => setShowOtp({ ...showOtp, [log.id]: !showOtp[log.id] })}
                        >
                          {showOtp[log.id] ? log.otp : "••••••"}
                        </span>
                        <button
                          onClick={() => setShowOtp({ ...showOtp, [log.id]: !showOtp[log.id] })}
                          className="ml-2 p-1 text-emerald-400 hover:text-emerald-600"
                        >
                          {showOtp[log.id] ? (
                            <EyeOff className="w-3 h-3" />
                          ) : (
                            <Eye className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-emerald-500">
                      <span>Subject: {log.subject}</span>
                      <span>Purpose: {log.purpose}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-emerald-100 bg-emerald-50/50 p-4">
          <div className="flex items-center justify-between text-[11px] text-emerald-600">
            <span>
              <Clock className="w-3 h-3 mr-1" />
              OTPs expire after 10 minutes for security
            </span>
            <Button variant="outline" size="sm" onClick={onClose} className="text-emerald-700 border-emerald-200">
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
