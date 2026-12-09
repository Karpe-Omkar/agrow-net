"use client";

import React, { useState } from "react";
import { SPRING_BOOT_PROJECT_FILES, SPRING_BOOT_FILES_BY_CATEGORY, CodeFile } from "@/data/springBootCode";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  FileCode,
  Search,
  Folder,
  Database,
  Lock,
  Server,
  Code2,
  Mail,
  Terminal,
  GitBranch,
  Copy,
  ChevronRight,
} from "lucide-react";

const CATEGORY_LABELS: Record<string, string> = {
  CONFIG: "Configuration",
  DATABASE: "Database Schema",
  ENTITY: "JPA Entities",
  SECURITY: "Security & JWT",
  SERVICE: "Services",
  CONTROLLER: "Controllers",
  DEPLOYMENT: "Deployment",
};

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  CONFIG: FileCode,
  DATABASE: Database,
  ENTITY: Code2,
  SECURITY: Lock,
  SERVICE: Server,
  CONTROLLER: Terminal,
  DEPLOYMENT: GitBranch,
};

interface CodeExplorerProps {
  onClose: () => void;
}

export const CodeExplorer: React.FC<CodeExplorerProps> = ({ onClose }) => {
  const [activeCategory, setActiveCategory] = useState<string>("CONFIG");
  const [activeFile, setActiveFile] = useState<CodeFile | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const categoryFiles = SPRING_BOOT_FILES_BY_CATEGORY[activeCategory] || [];
  const filteredFiles = categoryFiles.filter((f) =>
    f.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const languageLabels: Record<string, string> = {
    java: "Java",
    xml: "XML",
    yaml: "YAML",
    sql: "SQL",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 md:p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-5xl lg:max-w-6xl bg-white rounded-2xl shadow-2xl border border-emerald-100 overflow-hidden flex flex-col h-[700px] animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-emerald-600 p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur border border-white/30">
              <Code2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Spring Boot Backend Code</h2>
              <p className="text-emerald-100 text-xs">Java 17 • Spring Boot 3.3 • MySQL 8.0 • JWT</p>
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

        <div className="flex flex-col lg:flex-row h-full overflow-hidden">
          {/* Left: File Tree */}
          <div className="lg:w-1/3 border-r border-emerald-100 bg-emerald-50/30 flex flex-col">
            <div className="p-4 border-b border-emerald-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
                <Input
                  placeholder="Search files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 text-sm border-emerald-200 focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {Object.entries(SPRING_BOOT_FILES_BY_CATEGORY).map(([category, files]) => {
                const Icon = CATEGORY_ICONS[category] || FileCode;
                return (
                  <div key={category} className="mb-2">
                    <button
                      onClick={() => {
                        setActiveCategory(category);
                        setActiveFile(files[0] || null);
                      }}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        activeCategory === category
                          ? "bg-emerald-100 text-emerald-800 shadow-sm"
                          : "text-emerald-600 hover:bg-emerald-50"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {CATEGORY_LABELS[category]} ({files.length})
                    </button>
                    <div className="ml-6 space-y-0.5">
                      {files.map((file) => (
                        <button
                          key={file.path}
                          onClick={() => setActiveFile(file)}
                          className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] transition-all text-left ${
                            activeFile?.path === file.path
                              ? "bg-emerald-600/10 text-emerald-700 border-l-2 border-l-emerald-600"
                              : "text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50"
                          }`}
                        >
                          <Folder className="w-3 h-3 text-emerald-400" />
                          {file.filename}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Code Editor */}
          <div className="flex-1 flex flex-col bg-white">
            <div className="border-b border-emerald-100 bg-emerald-50 p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-emerald-500 font-mono">
                  {activeFile ? activeFile.path : "Select a file"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-[10px]">
                  {activeFile ? languageLabels[activeFile.language] : ""}
                </Badge>
                <Badge variant="outline" className="text-[10px] border-emerald-200 text-emerald-600">
                  {activeFile ? activeFile.category : ""}
                </Badge>
              </div>
            </div>

            {activeFile ? (
              <div className="flex-1 overflow-auto p-0">
                <div className="bg-slate-900 p-4 font-mono text-sm leading-relaxed overflow-auto h-full">
                  {activeFile.content.split("\n").map((line, idx) => (
                    <div key={idx} className="flex">
                      <span className="w-4 text-right pr-2 text-slate-500 select-none">
                        {idx + 1}
                      </span>
                      <pre className="ml-0 text-slate-300 whitespace-pre tab-size-4">{line}</pre>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <FileCode className="w-16 h-16 text-emerald-200 mb-4" />
                <h3 className="text-emerald-900 font-semibold">Select a file to view code</h3>
                <p className="text-emerald-500 text-sm mt-1">
                  Browse the file tree on the left to explore the Spring Boot backend source code
                </p>
              </div>
            )}

            <div className="border-t border-emerald-100 bg-emerald-50/50 p-3">
              {activeFile && (
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-emerald-600">
                    {activeFile.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText(activeFile.content);
                      }}
                      className="text-xs border-emerald-200 text-emerald-700"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
