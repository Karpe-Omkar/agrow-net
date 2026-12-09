"use client";

import React from "react";
import { ExpertSolution, MedicineRecommendation } from "@/services/agriStore";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Stethoscope,
  ShieldCheck,
  Leaf,
  FlaskConical,
  Clock,
  Star,
  MessageCircle,
  ThumbsUp,
  Flask,
} from "lucide-react";

interface ExpertSolutionCardProps {
  solution: ExpertSolution;
  onRate?: (rating: number, feedback?: string) => void;
  userAlreadyRated?: boolean;
}

export const ExpertSolutionCard: React.FC<ExpertSolutionCardProps> = ({
  solution,
  onRate,
  userAlreadyRated = false,
}) => {
  const medicineTypeStyles: Record<string, string> = {
    ORGANIC: "bg-emerald-50 text-emerald-700 border-emerald-100",
    CHEMICAL: "bg-amber-50 text-amber-700 border-amber-100",
  };

  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-200">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <CardTitle className="text-emerald-900 font-bold text-sm leading-tight">
              {solution.expertName}
            </CardTitle>
            <p className="text-[11px] text-emerald-500 font-medium">
              {solution.expertTitle}
            </p>
          </div>
          <Badge variant="outline" className="text-[10px] bg-emerald-50 text-emerald-700 border-emerald-200">
            Verified Expert
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-4">
          <div>
            <h3 className="text-xs font-semibold text-emeralt-900 mb-2 flex items-center gap-1.5 text-emerald-800">
              <ShieldCheck className="w-3 h-3" />
              Diagnosis
            </h3>
            <p className="text-emerald-700 text-sm leading-relaxed">
              {solution.diagnosis}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-emerald-900 mb-2 flex items-center gap-1.5 text-emerald-800">
              <Flask className="w-3 h-3" />
              Treatment Plan
            </h3>
            <p className="text-emerald-700 text-sm leading-relaxed">
              {solution.treatmentPlan}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-emerald-900 mb-3 flex items-center gap-1.5 text-emerald-800">
              <Leaf className="w-3 h-3" />
              Recommended Medicines
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {solution.recommendedMedicines.map((med, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border ${medicineTypeStyles[med.type]} flex flex-col gap-1`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900">{med.name}</span>
                    <Badge variant="secondary" className={`text-[9px] ${medicineTypeStyles[med.type]}`}>
                      {med.type}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-emerald-600 leading-tight">
                    <span className="font-medium">Dosage:</span> {med.dosage}<br />
                    <span className="font-medium">Mode:</span> {med.applicationMode}<br />
                    <span className="font-medium">Frequency:</span> {med.frequency}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-100">
            <h3 className="text-xs font-semibold text-emerald-900 mb-2 flex items-center gap-1.5 text-emerald-800">
              <Clock className="w-3 h-3" />
              Preventive Measures
            </h3>
            <ul className="text-[12px] text-emerald-600 space-y-1 list-disc pl-4">
              {solution.preventiveMeasures.map((measure, idx) => (
                <li key={idx}>{measure}</li>
              ))}
            </ul>
          </div>

          {solution.farmerRating && (
            <div className="pt-3 border-t border-emerald-50">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                <span className="text-xs font-bold text-emerald-800">
                  Farmer Rating: {solution.farmerRating}/5
                </span>
                {solution.farmerFeedback && (
                  <span className="text-[10px] text-emerald-500 ml-2">
                    "{solution.farmerFeedback}"
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-500">
                Resolved {timeAgo(solution.answeredAt)}
              </p>
            </div>
          )}

          {onRate && !userAlreadyRated && (
            <div className="pt-4 border-t border-emerald-50">
              <h3 className="text-xs font-semibold text-emerald-900 mb-3">
                Was this solution helpful?
              </h3>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => onRate(star)}
                    className="w-8 h-8 rounded-lg border border-emerald-200 bg-white text-emerald-400 hover:text-emerald-600 hover:border-emerald-400 transition-all flex items-center justify-center"
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <div className="bg-emerald-50 px-4 py-3 border-t border-emerald-100">
        <div className="flex items-center gap-2 text-[11px] text-emerald-600 font-medium">
          <MessageCircle className="w-3 h-3" />
          Have a follow-up question? Reply below to continue the consultation.
        </div>
      </div>
    </div>
  );
};
