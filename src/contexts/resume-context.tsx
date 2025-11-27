'use client';

import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';
import type { ResumeData, Template } from '@/types';
import { initialResumeData } from '@/lib/data';
import type { MatchJobDescriptionOutput } from '@/ai/flows/match-job-description';
import { useUser } from '@/firebase';

export type JobMatchAnalysis = MatchJobDescriptionOutput;

export type ActiveDashboardTab = 'editor' | 'job-matcher' | 'keyword-optimizer';

type ResumeContextType = {
  resumeData: ResumeData;
  setResumeData: (data: ResumeData) => void;
  selectedTemplate: Template;
  setSelectedTemplate: (template: Template) => void;
  jobMatchAnalysis: JobMatchAnalysis | null;
  setJobMatchAnalysis: (analysis: JobMatchAnalysis | null) => void;
  loading: Record<string, boolean>;
  setLoading: (key: string, value: boolean) => void;
  activeTab: ActiveDashboardTab;
  setActiveTab: (tab: ActiveDashboardTab) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState<Template>('classic');
  const [jobMatchAnalysis, setJobMatchAnalysis] = useState<JobMatchAnalysis | null>(null);
  const [loading, setLoadingState] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<ActiveDashboardTab>('editor');
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      setResumeData(prev => ({
        ...prev,
        fullName: user.displayName || prev.fullName,
        email: user.email || prev.email,
      }));
    }
  }, [user]);

  const setLoading = (key: string, value: boolean) => {
    setLoadingState(prev => ({ ...prev, [key]: value }));
  };

  const value = {
    resumeData,
    setResumeData,
    selectedTemplate,
    setSelectedTemplate,
    jobMatchAnalysis,
    setJobMatchAnalysis,
    loading,
    setLoading,
    activeTab,
    setActiveTab,
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (context === undefined) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}
