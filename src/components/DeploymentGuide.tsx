"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  GitBranch,
  Terminal,
  Cloud,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Database,
  Lock,
  Globe,
} from "lucide-react";

interface DeploymentGuideProps {
  onClose: () => void;
}

const vercelConfig = `{
  "version": 2,
  "builds": [
    { "src": "package.json", "use": "@vercel/static-build", "config": { "distDir": "dist" } }
  ],
  "routes": [
    { "src": "/(.*)", "dest": "/index.html" }
  ],
  "env": {
    "VITE_API_URL": "@vercel_api_url"
  }
}`;

const gitCommands = `# Initialize Git repository
git init
git add .
git commit -m "Initial commit: AgrowNet agricultural platform"

# Add remote and push
git remote add origin https://github.com/yourusername/agrownet.git
git branch -M main
git push -u origin main`;

const buildCommands = `# Install dependencies
npm install

# Build for production
npm run build

# Preview production build locally
npm run preview`;

const envExample = `# Frontend environment variables
VITE_API_URL=https://your-spring-boot-backend.vercel.app/api

# Backend (Spring Boot) environment variables - set in your hosting provider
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
SMTP_FROM=noreply@agrownet.com`;

export const DeploymentGuide: React.FC<DeploymentGuideProps> = ({ onClose }) => {
  const steps = [
    {
      title: "Push Code to GitHub",
      icon: GitBranch,
      description: "Create a GitHub repository and push your AgrowNet frontend code.",
      code: gitCommands,
    },
    {
      title: "Deploy Frontend to Vercel",
      icon: Cloud,
      description: "Connect your GitHub repo to Vercel for automatic deployments on every push.",
      code: vercelConfig,
    },
    {
      title: "Deploy Spring Boot Backend",
      icon: Server,
      description: "Deploy your Spring Boot backend to Railway, Render, AWS, or any Java hosting with MySQL.",
      code: envExample,
    },
    {
      title: "Configure CORS & Environment",
      icon: Lock,
      description: "Update CORS allowed origins in application.yml to include your Vercel domain.",
      code: `app:
  cors:
    allowed-origins: https://agrownet.vercel.app`,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden flex flex-col h-[700px] animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-emerald-600 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur border border-white/30">
              <Cloud className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Git & Vercel Deployment</h2>
              <p className="text-emerald-100 text-xs">Deploy AgrowNet to production</p>
            </div>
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

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-emerald-500 font-medium uppercase">Frontend</p>
                  <p className="text-sm font-bold text-emerald-900">Vercel</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-amber-500 font-medium uppercase">Database</p>
                  <p className="text-sm font-bold text-amber-900">MySQL 8.0</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-rose-500 font-medium uppercase">Auth</p>
                  <p className="text-sm font-bold text-rose-900">JWT + Email OTP</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, idx) => (
              <Card key={step.title} className="border-emerald-100 overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold ${
                      idx === 0 ? "bg-emerald-600" : "bg-emerald-100 text-emerald-600"
                    }`}>
                      {idx + 1}
                    </div>
                    <step.icon className="w-4 h-4 text-emerald-600" />
                    <CardTitle className="text-emerald-900 font-bold">{step.title}</CardTitle>
                  </div>
                  <p className="text-sm text-emerald-600 mt-2">{step.description}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs overflow-x-auto border border-slate-700">
                    {step.code.split("\n").map((line, i) => (
                      <div key={i} className="flex">
                        <span className="w-4 text-right pr-2 text-slate-500 select-none">{i + 1}</span>
                        <pre className="ml-0 text-slate-300 whitespace-pre">{line}</pre>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Separator />

          {/* Vercel config note */}
          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <div>
                <h3 className="text-sm font-semibold text-emerald-900">vercel.json already configured</h3>
                <p className="text-xs text-emerald-600">
                  The frontend is configured for static deployment on Vercel. The Spring Boot backend
                  should be deployed separately (Railway, Render, AWS Elastic Beanstalk, etc.) with
                  MySQL and environment variables configured.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end pt-4">
            <Button onClick={onClose} className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <ArrowRight className="w-4 h-4 ml-1" />
              Got it
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
