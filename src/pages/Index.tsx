"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { QuestionFeed } from "@/components/QuestionFeed";
import { AskQuestionForm } from "@/components/AskQuestionForm";
import { ForgotPasswordModal } from "@/components/ForgotPasswordModal";
import { EmailOTPPreview } from "@/components/EmailOTPPreview";
import { CodeExplorer } from "@/components/CodeExplorer";
import { DeploymentGuide } from "@/components/DeploymentGuide";
import { QuestionThread } from "@/components/QuestionThread";
import { AgriStore, User, DEMO_USERS } from "@/services/agriStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sprout,
  Stethoscope,
  Code2,
  Cloud,
  GitBranch,
  Mail,
  KeyRound,
  ShieldCheck,
  ArrowRight,
  Leaf,
  Users,
  Globe,
  AlertTriangle,
  Plus,
  FileCode,
  Database,
} from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1625246233627-59027c5e6d0d?w=1200&auto=format&fit=crop&q=80&crop=entropy";

const INDEX_USER: User = DEMO_USERS.farmer;

export const Index = () => {
  const [currentUser, setCurrentUser] = useState<User>(INDEX_USER);
  const [activeTab, setActiveTab] = useState<"feed" | "expert" | "code">("feed");
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isEmailPreviewOpen, setIsEmailPreviewOpen] = useState(false);
  const [isCodeExplorerOpen, setIsCodeExplorerOpen] = useState(false);
  const [isDeploymentGuideOpen, setIsDeploymentGuideOpen] = useState(false);
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);

  // Reset modals when tab changes
  useEffect(() => {
    setOpenQuestionId(null);
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navbar */}
      <Navbar
        currentUser={currentUser}
        onUserChange={setCurrentUser}
        onOpenAskModal={() => setIsAskModalOpen(true)}
        onOpenAuthModal={(tab) => {
          if (tab === "forgot") setIsForgotPasswordOpen(true);
        }}
        onOpenDeployGuide={() => setIsDeploymentGuideOpen(true)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246233627-59027c5e6d0d?w=1920&q=80')] bg-cover bg-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/80 via-emerald-900/40 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 text-xs font-semibold mb-6 backdrop-blur-sm">
            <Leaf className="w-3 h-3" />
            Smart Agriculture Advisory Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 leading-tight">
            Connect Farmers with<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Verified Agri Experts
            </span>
          </h1>
          <p className="text-emerald-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Submit crop questions, receive expert diagnoses with treatment plans,
            and get organic &amp; chemical medicine recommendations — all secured
            with JWT authentication and email OTP verification.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => {
                setActiveTab("feed");
                setIsAskModalOpen(true);
              }}
              className="px-8 py-3.5 text-lg bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold shadow-lg shadow-emerald-500/30 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Ask an Expert
            </Button>
            <Button
              variant="outline"
              className="px-8 py-3.5 text-lg border-emerald-200 text-emerald-400 hover:bg-emerald-500/10 flex items-center gap-2"
              onClick={() => setIsCodeExplorerOpen(true)}
            >
              <Code2 className="w-4 h-4" />
              View Spring Boot Code
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="border-y border-emerald-100 bg-white/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-emerald-900">10K+</div>
              <div className="text-sm text-emerald-600">Farmers Helped</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-900">50+</div>
              <div className="text-sm text-emerald-600">Verified Experts</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-900">24/7</div>
              <div className="text-sm text-emerald-600">Expert Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-900">10 min</div>
              <div className="text-sm text-emerald-600">OTP Validity</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tab Content */}
        {activeTab === "feed" && (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-emerald-900">Recent Crop Inquiries</h2>
                <p className="text-emerald-600">
                  Farmers submit crop problems, experts provide verified diagnoses
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEmailPreviewOpen(true)}
                  className="text-xs border-emerald-200 text-emerald-700 flex items-center gap-1.5"
                >
                  <Mail className="w-3 h-3" />
                  Email OTP Logs
                </Button>
                <Button
                  onClick={() => setIsAskModalOpen(true)}
                  className="bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                >
                  <Sprout className="w-3 h-3" />
                  New Inquiry
                </Button>
              </div>
            </div>

            <QuestionFeed currentUser={currentUser} />
          </div>
        )}

        {activeTab === "expert" && (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-emerald-900">Expert Consultation Workbench</h2>
                <p className="text-emerald-600">
                  Review open questions, provide diagnoses, and prescribe treatments
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Expert Cards */}
              {Object.values(DEMO_USERS).filter((u) => u.role === "EXPERT").map((expert) => (
                <Card key={expert.id} className="border-emerald-100 hover:shadow-xl transition-shadow group">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <img
                        src={expert.avatar}
                        alt={expert.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-emerald-200"
                      />
                      <div>
                        <h3 className="font-bold text-emerald-900">{expert.name}</h3>
                        <p className="text-xs text-emerald-500">{expert.specialization}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-emerald-600 font-medium">
                        {expert.experienceYears} years experience
                      </span>
                      <Badge variant="outline" className="text-[10px]">
                        {expert.rating} ⭐
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-emerald-500">Solved Cases</span>
                        <span className="text-emerald-900 font-medium">{expert.solvedCount}</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-emerald-500">Location</span>
                        <span className="text-emerald-900 font-medium">{expert.location}</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-emerald-50">
                      <p className="text-[11px] text-emerald-600 italic">
                        "Providing evidence-based crop advisory with integrated pest management"
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Open Questions for Experts */}
              <div className="lg:col-span-2">
                <Card className="border-emerald-100">
                  <CardHeader>
                    <CardTitle className="text-emerald-900 font-bold">Open Questions Awaiting Expert Review</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {AgriStore.getQuestions()
                        .filter((q) => q.status === "OPEN" || q.status === "UNDER_REVIEW")
                        .map((q) => (
                          <div
                            key={q.id}
                            onClick={() => setOpenQuestionId(q.id)}
                            className="p-4 rounded-xl border border-emerald-100 bg-white hover:bg-emerald-50 cursor-pointer transition-colors group"
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                <AlertTriangle className="w-4 h-4" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-emerald-900 text-sm">{q.title}</h4>
                                <p className="text-[12px] text-emerald-600 line-clamp-2 mt-1">
                                  {q.description}
                                </p>
                                <div className="flex items-center gap-2 mt-3 text-xs text-emerald-500">
                                  <span>{q.cropType}</span>
                                  <span>•</span>
                                  <span>{q.farmerLocation}</span>
                                  <span>•</span>
                                  <span>{q.urgency} priority</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        {activeTab === "code" && (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-emerald-900">Spring Boot & MySQL Backend</h2>
                <p className="text-emerald-600">
                  Full backend architecture with JWT auth, JPA entities, and email OTP service
                </p>
              </div>
              <Button
                onClick={() => setIsCodeExplorerOpen(true)}
                className="bg-emerald-600 text-white flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                Explore Code
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "pom.xml",
                  desc: "Maven dependencies for Spring Boot 3.3, JJWT, JavaMailSender",
                  icon: FileCode,
                },
                {
                  title: "application.yml",
                  desc: "Database, JWT, CORS & SMTP configuration",
                  icon: Code2,
                },
                {
                  title: "schema.sql",
                  desc: "MySQL 8.0 production schema with indices",
                  icon: Database,
                },
                {
                  title: "User.java",
                  desc: "JPA entity with role-based access control",
                  icon: ShieldCheck,
                },
                {
                  title: "JwtTokenProvider.java",
                  desc: "JWT generation, validation & claim extraction",
                  icon: KeyRound,
                },
                {
                  title: "EmailService.java",
                  desc: "HTML email OTP delivery with JavaMailSender",
                  icon: Mail,
                },
              ].map((item) => (
                <Card key={item.title} className="border-emerald-100 hover:shadow-xl transition-shadow group cursor-pointer" onClick={() => setIsCodeExplorerOpen(true)}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <Badge variant="outline" className="text-[10px] border-emerald-200 text-emerald-600">
                        Backend
                      </Badge>
                    </div>
                    <CardTitle className="text-emerald-900 font-bold text-sm">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-[11px] text-emerald-500">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
              <h3 className="text-sm font-semibold text-emerald-900 mb-3 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                Quick Start
              </h3>
              <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                <pre className="text-slate-300 whitespace-pre"># Clone the repository
git clone https://github.com/yourusername/agrownet.git
cd agrownet/backend

# Configure environment
cp .env.example .env
# Edit .env with your MySQL & SMTP credentials

# Build & run with Docker
docker-compose up -d

# Backend API available at http://localhost:8080/api</pre>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Deployment Section */}
      <section className="py-16 border-y border-emerald-100 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-emerald-900">Deploy to Production</h2>
            <p className="text-emerald-600 mt-2">
              Frontend on Vercel • Backend on Railway/Render • MySQL on managed hosting
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-emerald-100 p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Cloud className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-emerald-900 mb-2">Vercel Frontend</h3>
              <p className="text-sm text-emerald-600 mb-4">Static site deployment with Git integration</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDeploymentGuideOpen(true)}
                className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              >
                <ArrowRight className="w-3 h-3" />
                Deploy Guide
              </Button>
            </Card>
            <Card className="border-emerald-100 p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-amber-900 mb-2">MySQL Database</h3>
              <p className="text-sm text-amber-600 mb-4">Managed MySQL 8.0 with schema initialization</p>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-200 text-amber-700 hover:bg-amber-50"
              >
                <ArrowRight className="w-3 h-3" />
                Setup DB
              </Button>
            </Card>
            <Card className="border-emerald-100 p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600 mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-rose-900 mb-2">Spring Boot Backend</h3>
              <p className="text-sm text-rose-600 mb-4">Java 17 API with JWT & Email OTP</p>
              <Button
                variant="outline"
                size="sm"
                className="border-rose-200 text-rose-700 hover:bg-rose-50"
              >
                <ArrowRight className="w-3 h-3" />
                Deploy API
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Question Thread Modal */}
      {openQuestionId && (
        <QuestionThread
          question={AgriStore.getQuestions().find((q) => q.id === openQuestionId)!}
          currentUser={currentUser}
          onClose={() => setOpenQuestionId(null)}
          onSolutionUpdated={() => {}}
        />
      )}

      {/* Modals */}
      {isAskModalOpen && (
        <AskQuestionForm
          currentUser={currentUser}
          onQuestionSubmitted={() => {
            setIsAskModalOpen(false);
          }}
          onClose={() => setIsAskModalOpen(false)}
        />
      )}

      {isForgotPasswordOpen && (
        <ForgotPasswordModal
          onClose={() => setIsForgotPasswordOpen(false)}
          onSuccess={(email) => {
            setIsForgotPasswordOpen(false);
          }}
        />
      )}

      {isEmailPreviewOpen && (
        <EmailOTPPreview onClose={() => setIsEmailPreviewOpen(false)} />
      )}

      {isCodeExplorerOpen && (
        <CodeExplorer onClose={() => setIsCodeExplorerOpen(false)} />
      )}

      {isDeploymentGuideOpen && (
        <DeploymentGuide onClose={() => setIsDeploymentGuideOpen(false)} />
      )}
    </div>
  );
};

export default Index;
