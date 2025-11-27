'use client';

import { Bot, FileText, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ResumeEditorForm from "./resume-editor-form";
import JobMatchAnalyzer from "./job-match-analyzer";
import KeywordOptimizer from "./keyword-optimizer";
import { useResume } from "@/contexts/resume-context";

export default function MainPanel() {
  const { activeTab, setActiveTab } = useResume();
  return (
    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
      <div className="flex items-center px-4 pt-4">
        <TabsList>
          <TabsTrigger value="editor">
            <FileText className="mr-2 h-4 w-4" />
            Editor
          </TabsTrigger>
          <TabsTrigger value="job-matcher">
            <Bot className="mr-2 h-4 w-4" />
            Job Matcher
          </TabsTrigger>
          <TabsTrigger value="keyword-optimizer">
            <Sparkles className="mr-2 h-4 w-4" />
            Optimizer
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="editor">
        <ResumeEditorForm />
      </TabsContent>
      <TabsContent value="job-matcher">
        <JobMatchAnalyzer />
      </TabsContent>
      <TabsContent value="keyword-optimizer">
        <KeywordOptimizer />
      </TabsContent>
    </Tabs>
  );
}
