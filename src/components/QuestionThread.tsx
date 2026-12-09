"use client";

import React, { useState } from "react";
import { Question, User, AgriStore } from "@/services/agriStore";
import { ExpertSolutionCard } from "./ExpertSolutionCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  MessageCircle,
  User as UserIcon,
  Clock,
  Send,
  Leaf,
  AlertTriangle,
  ChevronLeft,
  X,
} from "lucide-react";

interface QuestionThreadProps {
  question: Question;
  currentUser: User;
  onClose: () => void;
  onSolutionUpdated?: () => void;
}

export const QuestionThread: React.FC<QuestionThreadProps> = ({
  question,
  currentUser,
  onClose,
  onSolutionUpdated,
}) => {
  const [newComment, setNewComment] = useState("");
  const [rating, setRating] = useState<number | null>(
    question.solution?.farmerRating || null
  );
  const [feedback, setFeedback] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const isFarmer = currentUser.role === "FARMER";
  const isExpert = currentUser.role === "EXPERT";
  const canRate = isFarmer && question.solution && !question.solution.farmerRating;

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setIsSubmittingComment(true);
    const comment = AgriStore.addComment(question.id, currentUser, newComment.trim());
    if (comment) {
      setNewComment("");
      setIsSubmittingComment(false);
      onSolutionUpdated?.();
    }
  };

  const handleRate = (ratingValue: number) => {
    setRating(ratingValue);
    AgriStore.rateSolution(question.id, ratingValue, feedback || undefined);
    onSolutionUpdated?.();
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

  const CATEGORY_ICONS: Record<string, React.ElementType> = {
    PEST_AND_DISEASE: AlertTriangle,
    SOIL_AND_NUTRIENTS: Leaf,
    IRRIGATION: <span>💧</span> as any,
    WEATHER_DAMAGE: <span>☀️</span> as any,
    SEEDS_AND_SOWING: <span>🌱</span> as any,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden flex flex-col animate-in fade-in slide-in-from-right-2 duration-300">
        {/* Header */}
        <div className="bg-emerald-600 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
              <Leaf className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Consultation Thread</h2>
              <p className="text-emerald-100 text-xs">Q#{question.id} • {question.cropType}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={question.status === "RESOLVED" ? "default" : "outline"}
              className={`text-xs font-medium ${
                question.status === "RESOLVED"
                  ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                  : "text-emerald-600 border-emerald-200"
              }`}
            >
              {question.status.replace("_", " ")}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {question.urgency} Priority
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row h-[600px] overflow-hidden">
          {/* Left: Question Details */}
          <div className="lg:w-1/2 border-r border-emerald-50 bg-emerald-50/30 p-5 overflow-y-auto">
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-emerald-900 font-bold text-lg">Farmer's Inquiry</CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-900">{question.farmerName}</p>
                    <p className="text-[11px] text-emerald-500">{question.farmerLocation}</p>
                  </div>
                </div>
                <p className="text-emerald-700 text-sm leading-relaxed mb-3">
                  {question.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {question.symptoms.map((symptom) => (
                    <span key={symptom} className="px-2.5 py-1 rounded bg-white text-[11px] text-emerald-700 font-medium border border-emerald-200 shadow-sm">
                      {symptom}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-emerald-500">
                  <Clock className="w-3 h-3" />
                  <span>Submitted {timeAgo(question.createdAt)}</span>
                </div>
              </CardContent>
            </Card>

            {question.imageUrl && (
              <div className="relative group">
                <img
                  src={question.imageUrl}
                  alt="Field photo"
                  className="w-full h-48 object-cover rounded-xl border border-emerald-200"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all rounded-xl flex items-center justify-center">
                  <span className="text-white text-sm font-medium">Field Photo</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Solution & Comments */}
          <div className="lg:w-1/2 flex flex-col overflow-hidden">
            {/* Expert Solution */}
            {question.solution && (
              <div className="flex-1 overflow-y-auto p-5">
                <ExpertSolutionCard
                  solution={question.solution}
                  onRate={canRate ? handleRate : undefined}
                  userAlreadyRated={!!question.solution.farmerRating}
                />
              </div>
            )}

            {/* Comments Section */}
            <div className="border-t border-emerald-100 bg-white p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-emerald-900 flex items-center gap-1.5">
                  <MessageCircle className="w-3 h-3" />
                  Discussion ({question.comments.length})
                </h3>
                {isExpert && (
                  <Button variant="outline" size="sm" className="text-xs border-emerald-200 text-emerald-700">
                    Mark as Resolved
                  </Button>
                )}
              </div>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {question.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`flex gap-3 ${
                      comment.authorId === currentUser.id ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex-shrink-0 flex items-center justify-center text-emerald-600">
                      {comment.authorRole === "EXPERT" ? (
                        <span className="text-xs">🩺</span>
                      ) : (
                        <UserIcon className="w-4 h-4" />
                      )}
                    </div>
                    <div
                      className={`max-w-[80%] p-3 rounded-xl ${
                        comment.authorId === currentUser.id
                          ? "bg-emerald-600 text-white rounded-tr-none"
                          : "bg-emerald-50 text-emerald-800 rounded-tl-none border border-emerald-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold">
                          {comment.authorName}
                        </span>
                        <span className="text-[10px] opacity-60">
                          {timeAgo(comment.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed">{comment.message}</p>
                    </div>
                  </div>
                ))}
                {question.comments.length === 0 && (
                  <div className="text-center py-4 text-emerald-400 text-xs italic">
                    No comments yet. Start the conversation!
                  </div>
                )}
              </div>

              {/* Comment Input */}
              <div className="mt-4 pt-4 border-t border-emerald-50">
                <div className="flex gap-2">
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a reply..."
                    rows={2}
                    className="flex-1 border-emerald-200 focus:border-emerald-500 text-sm resize-none"
                  />
                  <Button
                    onClick={handleAddComment}
                    disabled={isSubmittingComment || !newComment.trim()}
                    className="bg-emerald-600 text-white px-4 disabled:opacity-50"
                  >
                    {isSubmittingComment ? (
                      <Send className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rating Section (Farmer only, after solution) */}
        {canRate && question.solution && (
          <div className="bg-emerald-50 border-t border-emerald-100 p-4">
            <h3 className="text-sm font-semibold text-emerald-900 mb-3">
              Rate this solution
            </h3>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRate(star)}
                  className={`w-8 h-8 rounded-lg border transition-all flex items-center justify-center ${
                    rating && rating >= star
                      ? "bg-amber-500 text-white border-amber-500"
                      : "bg-white text-emerald-400 border-emerald-200 hover:text-amber-500 hover:border-amber-400"
                  }`}
                >
                  <span className="text-xs">★</span>
                </button>
              ))}
            </div>
            {rating && (
              <div className="mt-3">
                <Textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Optional feedback for the expert..."
                  rows={2}
                  className="w-full border-emerald-200 focus:border-emerald-500 text-sm resize-none"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
