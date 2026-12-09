"use client";

import React from "react";
import { Question, AgriStore } from "@/services/agriStore";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Clock,
  MapPin,
  Leaf,
  AlertTriangle,
  Droplets,
  Sun,
  Seed,
  MessageCircle,
  ChevronRight,
  Sprout,
} from "lucide-react";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  PEST_AND_DISEASE: AlertTriangle,
  SOIL_AND_NUTRIENTS: Leaf,
  IRRIGATION: Droplets,
  WEATHER_DAMAGE: Sun,
  SEEDS_AND_SOWING: Sprout,
};

const CATEGORY_LABELS: Record<string, string> = {
  PEST_AND_DISEASE: "Pest & Disease",
  SOIL_AND_NUTRIENTS: "Soil & Nutrients",
  IRRIGATION: "Irrigation & Water",
  WEATHER_DAMAGE: "Weather Damage",
  SEEDS_AND_SOWING: "Seeds & Sowing",
};

const URGENCY_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  LOW: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-100" },
  MEDIUM: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-100" },
  HIGH: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-100" },
  CRITICAL: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-100" },
};

interface QuestionCardProps {
  question: Question;
  onClick?: () => void;
  showFarmer?: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onClick,
  showFarmer = true,
}) => {
  const Icon = CATEGORY_ICONS[question.category] || Leaf;
  const urgencyStyle = URGENCY_STYLES[question.urgency];
  const isAnswered = question.status === "ANSWERED" || question.status === "RESOLVED";

  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <article
      onClick={onClick}
      className={`group cursor-pointer bg-white rounded-2xl border border-emerald-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-50/50 transition-all duration-200 overflow-hidden`}
    >
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge
            variant="secondary"
            className={`flex items-center gap-1.5 text-xs font-semibold ${urgencyStyle.bg} ${urgencyStyle.text} ${urgencyStyle.border}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60"></span>
            {question.urgency}
          </Badge>
          <Badge
            variant={isAnswered ? "default" : "outline"}
            className={`text-xs font-medium ${
              isAnswered ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "text-emerald-600 border-emerald-200"
            }`}
          >
            {question.status.replace("_", " ")}
          </Badge>
        </div>

        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Icon className="w-5 h-5" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <CardHeader className="pb-1">
              <CardTitle className="text-emerald-900 font-bold text-lg leading-tight group-hover:text-emerald-700 transition-colors">
                {question.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <p className="text-emerald-700 text-sm line-clamp-2 mb-3">
                {question.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-emerald-500">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{question.farmerLocation}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{timeAgo(question.createdAt)}</span>
                </div>
                {showFarmer && (
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-emerald-700">{question.farmerName}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 mt-2">
                {question.symptoms.slice(0, 3).map((symptom) => (
                  <span key={symptom} className="px-2 py-0.5 rounded bg-emerald-50 text-[10px] text-emerald-700 font-medium border border-emerald-100">
                    {symptom}
                  </span>
                ))}
                {question.symptoms.length > 3 && (
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-[10px] text-emerald-700 font-medium border border-emerald-100">
                    +{question.symptoms.length - 3} more
                  </span>
                )}
              </div>
            </CardContent>
          </div>
        </div>

        {isAnswered && question.solution && (
          <div className="mt-4 pt-4 border-t border-emerald-50 bg-emerald-50/50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-bold">
                E
              </span>
              <span className="text-xs font-semibold text-emerald-800">
                Answered by {question.solution.expertName}
              </span>
            </div>
            <p className="text-[11px] text-emerald-600 line-clamp-1">
              {question.solution.diagnosis.slice(0, 80)}...
            </p>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between text-xs text-emerald-400">
          <div className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" />
            <span>{question.comments.length} comments</span>
          </div>
          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </article>
  );
};
