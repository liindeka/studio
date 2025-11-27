'use client';

import { useResume } from '@/contexts/resume-context';
import type { Template } from '@/types';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const templates: { id: Template; name: string }[] = [
  { id: 'classic', name: 'Classic' },
  { id: 'modern', name: 'Modern' },
  { id: 'creative', name: 'Creative' },
  { id: 'minimalist', name: 'Minimalist' },
  { id: 'professional', name: 'Professional' },
];

const TemplatePreviewClassic = () => (
  <div className="bg-white p-1 space-y-1">
    <div className="h-2 w-1/2 bg-gray-300 rounded-sm mx-auto"></div>
    <div className="h-1 w-3/4 bg-gray-200 rounded-sm mx-auto"></div>
    <div className="h-1.5 w-1/4 bg-gray-300 rounded-sm mt-2"></div>
    <div className="h-1 w-full bg-gray-200 rounded-sm"></div>
    <div className="h-1 w-5/6 bg-gray-200 rounded-sm"></div>
    <div className="h-1.5 w-1/3 bg-gray-300 rounded-sm mt-2"></div>
    <div className="h-1 w-full bg-gray-200 rounded-sm"></div>
    <div className="h-1 w-full bg-gray-200 rounded-sm"></div>
    <div className="h-1 w-3/4 bg-gray-200 rounded-sm"></div>
  </div>
);

const TemplatePreviewModern = () => (
  <div className="flex h-full">
    <div className="w-1/3 bg-gray-100 p-1 flex flex-col items-center">
      <div className="h-3 w-3 rounded-full bg-gray-300"></div>
      <div className="h-1.5 w-full bg-gray-300 mt-1 rounded-sm"></div>
      <div className="h-1 w-full bg-gray-200 mt-2 rounded-sm"></div>
      <div className="h-1 w-full bg-gray-200 rounded-sm"></div>
    </div>
    <div className="w-2/3 bg-white p-1">
      <div className="h-1.5 w-full bg-primary/50 rounded-sm"></div>
      <div className="h-1 w-5/6 bg-gray-200 mt-1 rounded-sm"></div>
      <div className="h-1.5 w-full bg-primary/50 rounded-sm mt-2"></div>
      <div className="h-1 w-full bg-gray-200 mt-1 rounded-sm"></div>
    </div>
  </div>
);

const TemplatePreviewCreative = () => (
  <div className="bg-white">
    <div className="h-4 bg-accent/30 flex items-center justify-center">
      <div className="h-3 w-3 rounded-full bg-white border border-gray-300"></div>
    </div>
    <div className="p-1 grid grid-cols-3 gap-1">
        <div className="col-span-2">
             <div className="h-1.5 w-1/2 bg-primary/50 rounded-sm"></div>
             <div className="h-1 w-full bg-gray-200 mt-1"></div>
             <div className="h-1 w-full bg-gray-200"></div>
        </div>
        <div className="col-span-1 space-y-2">
             <div className="h-1.5 w-full bg-primary/50 rounded-sm"></div>
             <div className="h-1 w-full bg-gray-200"></div>
             <div className="h-1 w-full bg-gray-200"></div>
        </div>
    </div>
  </div>
);

const TemplatePreviewMinimalist = () => (
    <div className="bg-white p-1 space-y-1">
        <div className="h-2 w-3/4 bg-gray-400 rounded-sm"></div>
        <div className="h-1 w-1/2 bg-gray-300 rounded-sm"></div>
        <div className="h-1 w-full bg-gray-200 rounded-sm mt-2"></div>
        <div className="h-1 w-5/6 bg-gray-200 rounded-sm"></div>
        <div className="h-1.5 w-1/3 bg-gray-400 rounded-sm mt-2"></div>
         <div className="h-1 w-full bg-gray-200 rounded-sm border-l-2 border-gray-300 pl-1"></div>
    </div>
);

const TemplatePreviewProfessional = () => (
  <div className="flex h-full">
    <div className="w-2/3 bg-white p-1">
        <div className="h-2 w-1/2 bg-slate-800 rounded-sm"></div>
        <div className="h-1 w-1/4 bg-gray-400 rounded-sm"></div>
        <div className="h-1.5 w-1/3 bg-slate-800 rounded-sm mt-2"></div>
        <div className="h-1 w-full bg-gray-200 rounded-sm"></div>
    </div>
    <div className="w-1/3 bg-slate-50 p-1 flex flex-col items-center">
      <div className="h-4 w-4 rounded-full bg-gray-300"></div>
      <div className="space-y-1 mt-2 w-full">
        <div className="h-1 w-full bg-gray-300 rounded-sm"></div>
        <div className="h-1 w-full bg-gray-300 rounded-sm"></div>
      </div>
    </div>
  </div>
);

const templatePreviews: Record<Template, React.FC> = {
  classic: TemplatePreviewClassic,
  modern: TemplatePreviewModern,
  creative: TemplatePreviewCreative,
  minimalist: TemplatePreviewMinimalist,
  professional: TemplatePreviewProfessional,
};


export default function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useResume();

  return (
    <div>
      <h3 className="font-headline text-lg font-semibold mb-4">Select a Template</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {templates.map((template) => {
          const PreviewComponent = templatePreviews[template.id];
          const isSelected = selectedTemplate === template.id;
          return (
            <div key={template.id} className="text-center">
              <button
                onClick={() => setSelectedTemplate(template.id)}
                className={cn(
                  'relative w-full aspect-[8.5/11] rounded-lg overflow-hidden border-2 bg-white transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                  isSelected ? 'border-primary ring-2 ring-primary' : 'border-gray-200 hover:border-primary/50'
                )}
              >
                <PreviewComponent />
                {isSelected && (
                    <div className="absolute inset-0 bg-primary/70 flex items-center justify-center">
                        <Check className="h-6 w-6 text-white" />
                    </div>
                )}
              </button>
              <span className="block text-xs pt-1.5 font-medium text-muted-foreground">{template.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
