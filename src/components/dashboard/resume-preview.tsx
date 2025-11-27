'use client';

import { useResume } from '@/contexts/resume-context';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Linkedin, Mail, Phone } from 'lucide-react';

// A simple component to render the resume based on the selected template
export default function ResumePreview() {
  const { resumeData, selectedTemplate, jobMatchAnalysis } = useResume();

  const highlightText = (text: string) => {
    if (!jobMatchAnalysis || !text) return text;
    const { matchingKeywords } = jobMatchAnalysis;
    const regex = new RegExp(`(${matchingKeywords.join('|')})`, 'gi');
    return text.split(regex).map((part, index) =>
      matchingKeywords.some(keyword => new RegExp(`^${keyword}$`, 'i').test(part))
        ? <mark key={index} className="bg-primary/20 p-0 m-0 rounded">{part}</mark>
        : part
    );
  };
  
  return (
    <Card id="resume-preview" className="h-full">
      <CardContent className="p-0">
        <div className={cn(
          "aspect-[8.5/11] w-full bg-white text-black p-8 font-serif text-[10pt] leading-normal shadow-lg overflow-hidden",
          "print:shadow-none print:p-0 print:m-0",
          {
            "font-body": selectedTemplate === 'classic',
            "font-headline": selectedTemplate === 'modern' // Example of changing font per template
          }
        )}>
          {/* Header */}
          <header className="text-center mb-6">
            <h1 className="text-3xl font-bold tracking-tight font-headline">{resumeData.fullName}</h1>
            <div className="flex justify-center items-center gap-4 text-xs mt-2 text-gray-600">
                <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{resumeData.email}</span>
                <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{resumeData.phoneNumber}</span>
                {resumeData.linkedIn && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" />{resumeData.linkedIn}</span>}
            </div>
          </header>

          {/* Body */}
          <div className="space-y-5">
            {/* Summary */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2 font-headline">Summary</h2>
              <p className="text-sm">{highlightText(resumeData.summary)}</p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2 font-headline">Experience</h2>
              <div className="space-y-4">
                {resumeData.experience.map(exp => (
                  <div key={exp.id} className="text-sm">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold">{exp.jobTitle}</h3>
                      <p className="text-xs text-gray-600">{exp.startDate} - {exp.endDate}</p>
                    </div>
                    <p className="italic text-gray-800">{exp.company}</p>
                    <ul className="list-disc list-inside mt-1 space-y-1 text-gray-700">
                      {exp.description.split('\n').map((line, i) => line && <li key={i}>{highlightText(line.replace(/^- /, ''))}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2 font-headline">Education</h2>
              {resumeData.education.map(edu => (
                <div key={edu.id} className="text-sm flex justify-between">
                    <div>
                        <h3 className="font-bold">{edu.degree}</h3>
                        <p className="italic">{edu.school}</p>
                    </div>
                    <p className="text-xs text-gray-600">{edu.graduationDate}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2 font-headline">Skills</h2>
              <p className="text-sm">{highlightText(resumeData.skills)}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
