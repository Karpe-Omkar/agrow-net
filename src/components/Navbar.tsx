import React from "react";
import { User, DEMO_USERS, AgriStore } from "@/services/agriStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sprout,
  PlusCircle,
  Stethoscope,
  Code2,
  KeyRound,
  ShieldCheck,
  ChevronDown,
  UserCheck,
  Github,
  ExternalLink,
} from "lucide-react";

interface NavbarProps {
  currentUser: User;
  onUserChange: (user: User) => void;
  onOpenAskModal: () => void;
  onOpenAuthModal: (initialTab?: "login" | "forgot") => void;
  onOpenDeployGuide: () => void;
  activeTab: "feed" | "expert" | "code";
  onTabChange: (tab: "feed" | "expert" | "code") => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onUserChange,
  onOpenAskModal,
  onOpenAuthModal,
  onOpenDeployGuide,
  activeTab,
  onTabChange,
}) => {
  const isFarmer = currentUser.role === "FARMER";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => onTabChange("feed")}
              className="flex items-center gap-2.5 text-left group transition-transform active:scale-95"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all">
                <Sprout className="w-5 h-5 transition-transform group-hover:scale-110" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xl tracking-tight text-emerald-950 font-serif">
                    AgrowNet
                  </span>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-[10px] px-1.5 py-0 font-medium">
                    Smart Agri
                  </Badge>
                </div>
                <p className="text-[11px] text-emerald-600 font-medium -mt-0.5">
                  Farmer-Expert Advisory System
                </p>
              </div>
            </button>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-emerald-50/70 p-1 rounded-xl border border-emerald-100">
              <button
                onClick={() => onTabChange("feed")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === "feed"
                    ? "bg-white text-emerald-900 shadow-xs font-bold"
                    : "text-emerald-700 hover:text-emerald-900 hover:bg-emerald-100/50"
                }`}
              >
                🌾 Crop Inquiries Feed
              </button>
              <button
                onClick={() => onTabChange("expert")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  activeTab === "expert"
                    ? "bg-white text-emerald-900 shadow-xs font-bold"
                    : "text-emerald-700 hover:text-emerald-900 hover:bg-emerald-100/50"
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                Expert Workbench
              </button>
              <button
                onClick={() => onTabChange("code")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  activeTab === "code"
                    ? "bg-white text-emerald-900 shadow-xs font-bold"
                    : "text-emerald-700 hover:text-emerald-900 hover:bg-emerald-100/50"
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-emerald-600" />
                Spring Boot & MySQL Code
              </button>
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Ask Question CTA */}
            <Button
              onClick={onOpenAskModal}
              className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/30 font-medium rounded-xl text-xs sm:text-sm px-3.5 py-2 flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Ask an Expert</span>
            </Button>

            {/* GitHub & Vercel deployment modal button */}
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenDeployGuide}
              className="hidden lg:flex items-center gap-1.5 border-emerald-200 text-emerald-800 hover:bg-emerald-50 rounded-xl text-xs font-medium"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Git & Vercel</span>
              <ExternalLink className="w-3 h-3 text-emerald-500" />
            </Button>

            {/* Email OTP Auth quick launch */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenAuthModal("forgot")}
              className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-700 hover:bg-emerald-50 rounded-xl"
            >
              <KeyRound className="w-3.5 h-3.5 text-emerald-600" />
              <span>Email OTP Flow</span>
            </Button>

            {/* User Profile & Demo Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 p-1.5 rounded-xl border border-emerald-200 bg-white hover:bg-emerald-50/50 transition-colors">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-lg object-cover border border-emerald-200"
                  />
                  <div className="hidden sm:block text-left text-xs leading-tight">
                    <p className="font-semibold text-emerald-950 truncate max-w-[120px]">
                      {currentUser.name}
                    </p>
                    <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5">
                      {isFarmer ? "🧑‍🌾 Farmer" : "🩺 Agri Expert"}
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-emerald-600" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 rounded-xl p-2 shadow-lg border-emerald-100">
                <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
                  Logged in via <span className="font-semibold text-emerald-800">Spring JWT</span>
                </DropdownMenuLabel>
                <div className="px-2 py-1.5 mb-1 bg-emerald-50/60 rounded-lg border border-emerald-100">
                  <p className="font-semibold text-xs text-emerald-950">{currentUser.name}</p>
                  <p className="text-[11px] text-emerald-700 truncate">{currentUser.email}</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <Badge className="text-[10px] bg-emerald-600 text-white py-0">
                      {currentUser.role}
                    </Badge>
                    {currentUser.specialization && (
                      <span className="text-[10px] text-emerald-700 truncate">
                        {currentUser.specialization}
                      </span>
                    )}
                  </div>
                </div>

                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-[11px] text-muted-foreground uppercase font-semibold tracking-wider">
                  Switch Active Role (Demo)
                </DropdownMenuLabel>

                <DropdownMenuItem
                  onClick={() => onUserChange(DEMO_USERS.farmer)}
                  className="cursor-pointer rounded-lg text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">🧑‍🌾</span>
                    <div>
                      <p className="font-medium text-emerald-900">Rameshwar Patil</p>
                      <p className="text-[10px] text-muted-foreground">Farmer (Nashik)</p>
                    </div>
                  </div>
                  {currentUser.id === DEMO_USERS.farmer.id && (
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                  )}
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => onUserChange(DEMO_USERS.expert1)}
                  className="cursor-pointer rounded-lg text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">🔬</span>
                    <div>
                      <p className="font-medium text-emerald-900">Dr. Sunita Deshmukh</p>
                      <p className="text-[10px] text-muted-foreground">Plant Pathologist</p>
                    </div>
                  </div>
                  {currentUser.id === DEMO_USERS.expert1.id && (
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                  )}
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => onUserChange(DEMO_USERS.expert2)}
                  className="cursor-pointer rounded-lg text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">🌱</span>
                    <div>
                      <p className="font-medium text-emerald-900">Prof. Arvind Rao</p>
                      <p className="text-[10px] text-muted-foreground">Soil Scientist</p>
                    </div>
                  </div>
                  {currentUser.id === DEMO_USERS.expert2.id && (
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                  )}
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={() => onOpenAuthModal("login")}
                  className="cursor-pointer text-xs text-emerald-800 font-medium rounded-lg"
                >
                  <ShieldCheck className="w-3.5 h-3.5 mr-2 text-emerald-600" />
                  Auth & JWT Token Inspect
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile secondary bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-emerald-100 text-xs">
          <button
            onClick={() => onTabChange("feed")}
            className={`font-semibold py-1 px-2 rounded-lg ${
              activeTab === "feed" ? "text-emerald-800 bg-emerald-100" : "text-emerald-600"
            }`}
          >
            🌾 Feed
          </button>
          <button
            onClick={() => onTabChange("expert")}
            className={`font-semibold py-1 px-2 rounded-lg ${
              activeTab === "expert" ? "text-emerald-800 bg-emerald-100" : "text-emerald-600"
            }`}
          >
            🩺 Expert Hub
          </button>
          <button
            onClick={() => onTabChange("code")}
            className={`font-semibold py-1 px-2 rounded-lg ${
              activeTab === "code" ? "text-emerald-800 bg-emerald-100" : "text-emerald-600"
            }`}
          >
            💻 Spring & MySQL
          </button>
        </div>
      </div>
    </header>
  );
};
