'use client';

import { useResume } from '@/contexts/resume-context';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Linkedin, Mail, Phone, MapPin, Globe } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollArea } from '../ui/scroll-area';

// A simple component to render the resume based on the selected template
export default function ResumePreview() {
  const { resumeData, selectedTemplate, jobMatchAnalysis } = useResume();
  const avatarImage = PlaceHolderImages.find(p => p.id === 'avatar-placeholder');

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

  const ClassicTemplate = () => (
    <div className="bg-white text-gray-800 p-8 font-serif text-[10pt] leading-normal">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">{resumeData.fullName}</h1>
        <div className="flex justify-center items-center gap-4 text-xs mt-2 text-gray-600">
          <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{resumeData.email}</span>
          <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{resumeData.phoneNumber}</span>
          {resumeData.linkedIn && <span className="flex items-center gap-1"><Linkedin className="w-3 h-3" />{resumeData.linkedIn}</span>}
        </div>
      </header>
      <div className="space-y-5">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2 font-headline">Summary</h2>
          <p className="text-sm">{highlightText(resumeData.summary)}</p>
        </div>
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
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider border-b-2 border-gray-300 pb-1 mb-2 font-headline">Skills</h2>
          <p className="text-sm">{highlightText(resumeData.skills)}</p>
        </div>
      </div>
    </div>
  );
  
  const ModernTemplate = () => (
    <div className="bg-white text-gray-800 font-body text-[9.5pt] leading-relaxed flex">
      <div className="w-1/3 bg-gray-100 p-6">
        <div className="text-center">
            {avatarImage && <Image src={avatarImage.imageUrl} alt="Avatar" width={100} height={100} className="rounded-full mx-auto mb-4" />}
            <h1 className="text-2xl font-bold font-headline text-primary">{resumeData.fullName}</h1>
        </div>
        <div className="mt-8 space-y-4 text-xs">
            <h3 className="font-headline font-bold uppercase tracking-wider text-gray-500">Contact</h3>
            <span className="flex items-center gap-2" style={{wordBreak: 'break-all'}}><Mail className="w-4 h-4 text-primary shrink-0" />{resumeData.email}</span>
            <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary shrink-0" />{resumeData.phoneNumber}</span>
            {resumeData.linkedIn && <span className="flex items-center gap-2" style={{wordBreak: 'break-all'}}><Linkedin className="w-4 h-4 text-primary shrink-0" />{resumeData.linkedIn}</span>}
        </div>
         <div className="mt-6 space-y-2">
          <h3 className="font-headline font-bold uppercase tracking-wider text-gray-500 text-xs">Skills</h3>
          <div className="flex flex-wrap gap-1 text-xs">
            {resumeData.skills.split(',').map(skill => (
                <span key={skill} className="bg-primary/20 text-primary-foreground rounded-full px-2 py-0.5 text-black">{skill.trim()}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="w-2/3 p-8">
         <div className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider border-b-2 border-primary pb-1 mb-2 font-headline text-primary">Summary</h2>
          <p className="text-sm">{highlightText(resumeData.summary)}</p>
        </div>
         <div className="mb-6">
          <h2 className="text-base font-bold uppercase tracking-wider border-b-2 border-primary pb-1 mb-2 font-headline text-primary">Experience</h2>
          <div className="space-y-4">
            {resumeData.experience.map(exp => (
              <div key={exp.id} className="text-sm">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold">{exp.jobTitle}</h3>
                  <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                </div>
                <p className="italic">{exp.company}</p>
                <ul className="list-disc list-inside mt-1 text-gray-600">
                  {exp.description.split('\n').map((line, i) => line && <li key={i}>{highlightText(line.replace(/^- /, ''))}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-base font-bold uppercase tracking-wider border-b-2 border-primary pb-1 mb-2 font-headline text-primary">Education</h2>
          {resumeData.education.map(edu => (
            <div key={edu.id} className="text-sm flex justify-between">
                <div>
                    <h3 className="font-bold">{edu.degree}</h3>
                    <p className="italic">{edu.school}</p>
                </div>
                <p className="text-xs text-gray-500">{edu.graduationDate}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CreativeTemplate = () => (
    <div className="bg-white text-gray-700 font-body text-[10pt]">
        <div className="bg-accent/30 p-10 text-center">
            {avatarImage && <Image src={avatarImage.imageUrl} alt="Avatar" width={120} height={120} className="rounded-full mx-auto mb-4 border-4 border-white shadow-lg" />}
            <h1 className="text-4xl font-bold font-headline text-primary">{resumeData.fullName}</h1>
            <p className="text-lg mt-1">{resumeData.experience[0]?.jobTitle || 'Professional'}</p>
        </div>
        <div className="p-8 grid grid-cols-3 gap-8">
            <div className="col-span-2 space-y-6">
                <div>
                    <h2 className="text-xl font-bold uppercase font-headline text-primary mb-3">Summary</h2>
                    <p>{highlightText(resumeData.summary)}</p>
                </div>
                <div>
                    <h2 className="text-xl font-bold uppercase font-headline text-primary mb-3">Experience</h2>
                    {resumeData.experience.map(exp => (
                        <div key={exp.id} className="mb-4">
                            <h3 className="font-bold text-lg">{exp.jobTitle}</h3>
                            <p className="italic text-gray-600">{exp.company} / {exp.startDate} - {exp.endDate}</p>
                            <ul className="list-disc list-inside mt-1 text-sm">
                                {exp.description.split('\n').map((line, i) => line && <li key={i}>{highlightText(line.replace(/^- /, ''))}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <div className="col-span-1 space-y-6 text-sm">
                <div>
                    <h2 className="text-lg font-bold uppercase font-headline text-primary mb-3">Contact</h2>
                     <div className="space-y-2">
                        <span className="flex items-center gap-2" style={{wordBreak: 'break-all'}}><Mail className="w-4 h-4 text-primary shrink-0" />{resumeData.email}</span>
                        <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary shrink-0" />{resumeData.phoneNumber}</span>
                        {resumeData.linkedIn && <span className="flex items-center gap-2" style={{wordBreak: 'break-all'}}><Linkedin className="w-4 h-4 text-primary shrink-0" />{resumeData.linkedIn}</span>}
                    </div>
                </div>
                 <div>
                    <h2 className="text-lg font-bold uppercase font-headline text-primary mb-3">Education</h2>
                    {resumeData.education.map(edu => (
                        <div key={edu.id}>
                            <h3 className="font-bold">{edu.degree}</h3>
                            <p className="italic">{edu.school}</p>
                            <p className="text-xs text-gray-500">{edu.graduationDate}</p>
                        </div>
                    ))}
                </div>
                <div>
                    <h2 className="text-lg font-bold uppercase font-headline text-primary mb-3">Skills</h2>
                    <p>{highlightText(resumeData.skills)}</p>
                </div>
            </div>
        </div>
    </div>
  );
  
  const MinimalistTemplate = () => (
    <div className="bg-white text-gray-700 font-body text-sm p-10">
        <header className="mb-8">
            <h1 className="text-4xl font-extrabold tracking-wider font-headline">{resumeData.fullName}</h1>
             <div className="flex items-center gap-6 text-xs mt-3 text-gray-500">
                <span style={{wordBreak: 'break-all'}}>{resumeData.email}</span>
                <span>{resumeData.phoneNumber}</span>
                <span style={{wordBreak: 'break-all'}}>{resumeData.linkedIn}</span>
            </div>
        </header>

        <section className="mb-8">
            <p className="text-base leading-relaxed">{highlightText(resumeData.summary)}</p>
        </section>

        <section className="mb-8">
            <h2 className="text-xs font-bold uppercase tracking-[.2em] mb-4 font-headline">Experience</h2>
            <div className="space-y-5">
                {resumeData.experience.map(exp => (
                    <div key={exp.id}>
                        <div className="flex items-baseline justify-between">
                            <h3 className="font-bold text-base">{exp.company}</h3>
                            <p className="text-xs text-gray-400">{exp.startDate} - {exp.endDate}</p>
                        </div>
                        <p className="italic mb-1">{exp.jobTitle}</p>
                        <ul className="text-gray-600 list-none pl-0">
                           {exp.description.split('\n').map((line, i) => line && <li className="pl-4 border-l-2 border-gray-200 mb-1" key={i}>{highlightText(line.replace(/^- /, ''))}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
        
        <div className="grid grid-cols-2 gap-8">
            <section>
                <h2 className="text-xs font-bold uppercase tracking-[.2em] mb-4 font-headline">Education</h2>
                {resumeData.education.map(edu => (
                    <div key={edu.id}>
                        <h3 className="font-bold">{edu.school}</h3>
                        <p>{edu.degree}</p>
                        <p className="text-gray-400 text-xs">{edu.graduationDate}</p>
                    </div>
                ))}
            </section>
            
            <section>
                <h2 className="text-xs font-bold uppercase tracking-[.2em] mb-4 font-headline">Skills</h2>
                <p>{highlightText(resumeData.skills)}</p>
            </section>
        </div>
    </div>
  );

  const ProfessionalTemplate = () => (
    <div className="flex font-body text-gray-800 text-[10pt] bg-white">
      <div className="w-2/3 p-8 border-r-2 border-professional">
        <header className="mb-8">
          <h1 className="text-4xl font-bold font-headline text-professional-dark">{resumeData.fullName}</h1>
          <p className="text-lg text-gray-600">{resumeData.experience[0]?.jobTitle || 'Professional'}</p>
        </header>

        <section className="mb-6">
          <h2 className="text-professional-dark font-headline font-bold uppercase tracking-widest text-sm border-b border-professional-light pb-1 mb-3">
            Profile
          </h2>
          <p className="leading-relaxed">{highlightText(resumeData.summary)}</p>
        </section>

        <section>
          <h2 className="text-professional-dark font-headline font-bold uppercase tracking-widest text-sm border-b border-professional-light pb-1 mb-3">
            Experience
          </h2>
          <div className="space-y-5">
            {resumeData.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-bold text-base">{exp.jobTitle}</h3>
                  <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                </div>
                <p className="italic text-gray-600">{exp.company}</p>
                <ul className="list-disc list-inside mt-1 space-y-1 text-gray-700 text-xs">
                  {exp.description.split('\n').map((line, i) => line && <li key={i}>{highlightText(line.replace(/^- /, ''))}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="w-1/3 p-6 bg-professional-ultralight">
        {avatarImage && <Image src={avatarImage.imageUrl} alt="Avatar" width={150} height={150} className="rounded-full mx-auto mb-6" />}
        
        <section className="mb-6 text-xs space-y-2">
           <h2 className="text-professional-dark font-headline font-bold uppercase tracking-widest text-sm mb-3">
            Contact
          </h2>
          <p className="flex items-center gap-2" style={{wordBreak: 'break-all'}}><Mail size={14} className="shrink-0" /> {resumeData.email}</p>
          <p className="flex items-center gap-2"><Phone size={14} className="shrink-0" /> {resumeData.phoneNumber}</p>
          {resumeData.linkedIn && <p className="flex items-center gap-2" style={{wordBreak: 'break-all'}}><Linkedin size={14} className="shrink-0" /> {resumeData.linkedIn}</p>}
        </section>

        <section className="mb-6">
           <h2 className="text-professional-dark font-headline font-bold uppercase tracking-widest text-sm mb-3">
            Education
          </h2>
          {resumeData.education.map((edu) => (
            <div key={edu.id} className="text-xs">
              <h3 className="font-bold">{edu.degree}</h3>
              <p>{edu.school}</p>
              <p className="text-gray-500">{edu.graduationDate}</p>
            </div>
          ))}
        </section>

        <section>
          <h2 className="text-professional-dark font-headline font-bold uppercase tracking-widest text-sm mb-3">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
             {resumeData.skills.split(',').map(skill => (
                <span key={skill} className="bg-professional-light text-professional-dark rounded px-2 py-1">{skill.trim()}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'classic': return <ClassicTemplate />;
      case 'modern': return <ModernTemplate />;
      case 'creative': return <CreativeTemplate />;
      case 'minimalist': return <MinimalistTemplate />;
      case 'professional': return <ProfessionalTemplate />;
      default: return <ClassicTemplate />;
    }
  };
  
  return (
    <Card id="resume-preview" className="h-full overflow-hidden">
        <ScrollArea className="h-full">
            <div className={cn(
              "min-h-full w-full bg-white text-black shadow-lg",
              "print:shadow-none print:p-0 print:m-0"
            )} style={{ transformOrigin: 'top left' }}>
              {renderTemplate()}
            </div>
        </ScrollArea>
    </Card>
  );
}
