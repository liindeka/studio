'use client';

import Image from 'next/image';
import { useResume } from '@/contexts/resume-context';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Template } from '@/types';
import { cn } from '@/lib/utils';

const templates: { id: Template; name: string }[] = [
  { id: 'classic', name: 'Classic' },
  { id: 'modern', name: 'Modern' },
  { id: 'creative', name: 'Creative' },
  { id: 'minimalist', name: 'Minimalist' },
  { id: 'professional', name: 'Professional' },
];

export default function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useResume();

  const templateImages = {
    classic: PlaceHolderImages.find(p => p.id === 'template-1'),
    modern: PlaceHolderImages.find(p => p.id === 'template-2'),
    creative: PlaceHolderImages.find(p => p.id === 'template-3'),
    minimalist: PlaceHolderImages.find(p => p.id === 'template-4'),
    professional: PlaceHolderImages.find(p => p.id === 'template-5'),
  };

  return (
    <div>
      <h3 className="font-headline text-lg font-semibold mb-4">Select a Template</h3>
      <div className="grid grid-cols-3 gap-2">
        {templates.map((template) => {
          const image = templateImages[template.id];
          return (
            <button
              key={template.id}
              onClick={() => setSelectedTemplate(template.id)}
              className={cn(
                'rounded-lg overflow-hidden border-2 transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                selectedTemplate === template.id ? 'border-primary ring-2 ring-primary' : 'border-transparent hover:border-primary/50'
              )}
            >
              {image && (
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  width={100}
                  height={141}
                  className="w-full h-auto"
                />
              )}
              <span className="block text-xs py-1 font-medium">{template.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
