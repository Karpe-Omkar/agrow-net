"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Question,
  AgriStore,
  UserRole,
} from "@/services/agriStore";
import {
  Plus,
  Leaf,
  Droplets,
  Sun,
  Sprout,
  AlertTriangle,
  Image as ImageIcon,
  Upload,
} from "lucide-react";

const CATEGORY_OPTIONS: { value: Question["category"]; label: string; icon: React.ElementType }[] = [
  { value: "PEST_AND_DISEASE", label: "Pest & Disease", icon: AlertTriangle },
  { value: "SOIL_AND_NUTRIENTS", label: "Soil & Nutrients", icon: Leaf },
  { value: "IRRIGATION", label: "Irrigation & Water", icon: Droplets },
  { value: "WEATHER_DAMAGE", label: "Weather Damage", icon: Sun },
  { value: "SEEDS_AND_SOWING", label: "Seeds & Sowing", icon: Sprout },
];

const URGENCY_OPTIONS: { value: Question["urgency"]; label: string; color: string }[] = [
  { value: "LOW", label: "Low", color: "text-emerald-700 bg-emerald-50" },
  { value: "MEDIUM", label: "Medium", color: "text-amber-700 bg-amber-50" },
  { value: "HIGH", label: "High", color: "text-orange-700 bg-orange-50" },
  { value: "CRITICAL", label: "Critical", color: "text-rose-700 bg-rose-50" },
];

interface AskQuestionFormProps {
  currentUser: { id: string; name: string; role: UserRole };
  onQuestionSubmitted: (question: Question) => void;
  onClose: () => void;
}

export const AskQuestionForm: React.FC<AskQuestionFormProps> = ({
  currentUser,
  onQuestionSubmitted,
  onClose,
}) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    cropType: "",
    category: "PEST_AND_DISEASE" as Question["category"],
    symptoms: [] as string[],
    urgency: "MEDIUM" as Question["urgency"],
    imageUrl: "",
  });
  const [newSymptom, setNewSymptom] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const question = AgriStore.addQuestion({
      title: form.title,
      description: form.description,
      cropType: form.cropType,
      category: form.category,
      symptoms: form.symptoms,
      urgency: form.urgency,
      imageUrl: form.imageUrl || undefined,
      farmerId: currentUser.id,
      farmerName: currentUser.name,
      farmerLocation: "Demo Location",
    });
    onQuestionSubmitted(question);
    setIsSubmitting(false);
    onClose();
  };

  const addSymptom = () => {
    const trimmed = newSymptom.trim();
    if (trimmed && !form.symptoms.includes(trimmed)) {
      setForm({ ...form, symptoms: [...form.symptoms, trimmed] });
      setNewSymptom("");
    }
  };

  const removeSymptom = (symptom: string) => {
    setForm({ ...form, symptoms: form.symptoms.filter((s) => s !== symptom) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
        <div className="bg-emerald-600 p-5 flex items-center justify-between">
          <h2 className="text-white font-bold text-lg flex items-center gap-2">
            <Plus className="w-5 h-5" /> Submit Crop Inquiry
          </h2>
          <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
            <span className="sr-only">Close</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-emerald-900">Question Title</Label>
              <Input
                placeholder="e.g. Tomato leaves curling and yellowing"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="border-emerald-200 focus:border-emerald-500"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold text-emerald-900">Crop Type</Label>
              <Input
                placeholder="e.g. Tomato, Cotton, Maize, Rice"
                value={form.cropType}
                onChange={(e) => setForm({ ...form, cropType: e.target.value })}
                className="border-emerald-200 focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold text-emerald-900">Category</Label>
            <Select
              value={form.category}
              onValueChange={(value) => setForm({ ...form, category: value })}
            >
              <Select.Trigger className="border-emerald-200 focus:border-emerald-500">
                <Select.Value />
              </Select.Trigger>
              <Select.Content>
                {CATEGORY_OPTIONS.map((opt) => (
                  <Select.Item key={opt.value} value={opt.value} className="flex items-center gap-2">
                    <opt.icon className="w-4 h-4" />
                    {opt.label}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold text-emerald-900">Urgency</Label>
            <div className="grid grid-cols-2 gap-2">
              {URGENCY_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setForm({ ...form, urgency: opt.value })}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                    form.urgency === opt.value
                      ? "bg-emerald-100 text-emerald-800 border-emerald-200 shadow-sm"
                      : opt.color + " border-emerald-100 hover:border-emerald-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold text-emerald-900">Description</Label>
            <Textarea
              placeholder="Describe the symptoms, when they started, affected area, and any treatments tried..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              className="border-emerald-200 focus:border-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label className="text-sm font-semibold text-emerald-900">Symptoms</Label>
              <span className="text-xs text-emerald-500">(comma-separated)</span>
            </div>
            <div className="flex items-center gap-2">
              <Input
                value={newSymptom}
                onChange={(e) => setNewSymptom(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSymptom()}
                placeholder="Add symptom (e.g. yellowing, wilting)"
                className="flex-1 border-emerald-200 focus:border-emerald-500 text-sm"
              />
              <Button
                type="button"
                size="sm"
                onClick={addSymptom}
                className="bg-emerald-600 text-white hover:bg-emerald-700 px-3"
              >
                +
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.symptoms.map((symptom, idx) => (
                <div key={idx} className="flex items-center gap-1.5 bg-emerald-50 rounded-lg px-2.5 py-1.5 border border-emerald-100">
                  <span className="text-xs text-emerald-700">{symptom}</span>
                  <button
                    type="button"
                    onClick={() => removeSymptom(symptom)}
                    className="text-emerald-500 hover:text-emerald-700 p-1"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              {form.symptoms.length === 0 && (
                <p className="text-xs text-emerald-400 italic">No symptoms added yet</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold text-emerald-900">Field Photo (Optional)</Label>
            <div className="border-2 border-dashed border-emerald-200 rounded-xl p-4 text-center hover:border-emerald-300 transition-colors group cursor-pointer">
              <Upload className="w-8 h-8 text-emerald-400 group-hover:text-emerald-600 mx-auto mb-2" />
              <p className="text-sm text-emerald-600 font-medium">Upload crop image</p>
              <p className="text-xs text-emerald-400">JPG, PNG up to 5MB</p>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Checkbox id="terms" checked={true} disabled />
              <Label htmlFor="terms" className="text-xs text-emerald-600">
                I agree to share this inquiry with AgrowNet agricultural experts
              </Label>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || !form.title || !form.description || !form.cropType}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl py-3 shadow-lg shadow-emerald-600/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  <Leaf className="w-4 h-4" />
                  Submit Inquiry
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
