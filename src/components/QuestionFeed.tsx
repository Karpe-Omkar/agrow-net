"use client";

import React, { useState, useMemo } from "react";
import { Question, AgriStore } from "@/services/agriStore";
import { QuestionCard } from "./QuestionCard";
import { AskQuestionForm } from "./AskQuestionForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Plus,
  Leaf,
  AlertTriangle,
  Droplets,
  Sun,
  Seed,
  Clock,
  RefreshCw,
  Sprout,
} from "lucide-react";

const CATEGORY_FILTERS: { value: string; label: string; icon: React.ElementType }[] = [
  { value: "ALL", label: "All Categories", icon: Leaf },
  { value: "PEST_AND_DISEASE", label: "Pest & Disease", icon: AlertTriangle },
  { value: "SOIL_AND_NUTRIENTS", label: "Soil & Nutrients", icon: Leaf },
  { value: "IRRIGATION", label: "Irrigation & Water", icon: Droplets },
  { value: "WEATHER_DAMAGE", label: "Weather Damage", icon: Sun },
  { value: "SEEDS_AND_SOWING", label: "Seeds & Sowing", icon: Sprout },
];

const STATUS_FILTERS: { value: string; label: string }[] = [
  { value: "ALL", label: "All Status" },
  { value: "OPEN", label: "Open" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "ANSWERED", label: "Answered" },
  { value: "RESOLVED", label: "Resolved" },
];

interface QuestionFeedProps {
  currentUser: { id: string; name: string; role: string };
}

export const QuestionFeed: React.FC<QuestionFeedProps> = ({ currentUser }) => {
  const [questions, setQuestions] = useState<Question[]>(AgriStore.getQuestions());
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchesCategory =
        categoryFilter === "ALL" || q.category === categoryFilter;
      const matchesStatus =
        statusFilter === "ALL" || q.status === statusFilter;
      const matchesSearch =
        q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.cropType.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [questions, categoryFilter, statusFilter, searchQuery]);

  const handleQuestionSubmitted = (newQuestion: Question) => {
    setQuestions((prev) => [newQuestion, ...prev]);
    setIsAskModalOpen(false);
  };

  const handleRefresh = () => {
    setQuestions(AgriStore.getQuestions());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-emerald-900">Crop Inquiries</h1>
          <p className="text-emerald-600 text-sm">
            Farmers submit crop problems, experts provide verified diagnoses
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsAskModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/30 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Ask an Expert
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            <RefreshCw className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-emerald-100 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
            <Input
              placeholder="Search questions, crops, symptoms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 border-emerald-200 focus:border-emerald-500"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORY_FILTERS.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setCategoryFilter(filter.value)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                  categoryFilter === filter.value
                    ? "bg-emerald-100 text-emerald-800 border-emerald-200 shadow-sm"
                    : "bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                }`}
              >
                <filter.icon className="w-3 h-3 mr-1.5" />
                {filter.label}
              </button>
            ))}
          </div>

          <div className="flex gap-1">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setStatusFilter(filter.value)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                  statusFilter === filter.value
                    ? "bg-emerald-100 text-emerald-800 border-emerald-200 shadow-sm"
                    : "bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-emerald-500">
        <span>
          {filteredQuestions.length} inquiry{filteredQuestions.length !== 1 ? "s" : ""} found
        </span>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>Last updated just now</span>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-400 mb-4">
              <Leaf className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-emerald-900">No inquiries found</h3>
            <p className="text-emerald-500 text-sm mt-1">
              Try adjusting your filters or be the first to ask a question.
            </p>
            {searchQuery !== "" && (
              <Button
                variant="outline"
                onClick={() => setSearchQuery("")}
                className="mt-4 text-xs border-emerald-200 text-emerald-700"
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                onClick={() => {}}
                showFarmer
              />
            ))}
          </div>
        )}
      </div>

      {/* Ask Question Modal */}
      {isAskModalOpen && (
        <AskQuestionForm
          currentUser={currentUser}
          onQuestionSubmitted={handleQuestionSubmitted}
          onClose={() => setIsAskModalOpen(false)}
        />
      )}
    </div>
  );
};
