'use client';

import { useState } from 'react';
import { useResume } from '@/contexts/resume-context';
import { optimizeResumeKeywords } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Wand2 } from 'lucide-react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import type { OptimizeResumeKeywordsOutput } from '@/ai/flows/optimize-resume-keywords';

export default function KeywordOptimizer() {
    const { resumeData, setResumeData, loading, setLoading } = useResume();
    const [industry, setIndustry] = useState('');
    const [jobRole, setJobRole] = useState('');
    const [optimizationResult, setOptimizationResult] = useState<OptimizeResumeKeywordsOutput | null>(null);
    const { toast } = useToast();

    const resumeText = Object.values(resumeData).join(' ');

    const handleOptimize = async () => {
        if (!industry.trim() || !jobRole.trim()) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please provide both industry and job role.' });
            return;
        }
        setLoading('keyword-optimize', true);
        const result = await optimizeResumeKeywords({ resumeText, industry, jobRole });
        setLoading('keyword-optimize', false);

        if (result.success && result.data) {
            setOptimizationResult(result.data);
            toast({ title: 'Optimization Complete', description: 'Keywords and an optimized version are ready.' });
        } else {
            toast({ variant: 'destructive', title: 'Optimization Failed', description: result.error });
        }
    };
    
    const applyOptimizedResume = () => {
        if(optimizationResult?.optimizedResume) {
            // This is a simplified application. A real app might parse and update individual fields.
            const updatedSummary = optimizationResult.optimizedResume.split('\n\n')[0] || resumeData.summary;
            setResumeData({ ...resumeData, summary: updatedSummary });
            toast({ title: 'Resume Updated', description: 'The optimized content has been applied to your summary.' });
        }
    };

    return (
        <Card className="border-0 shadow-none">
            <CardHeader>
                <CardTitle className="font-headline">Keyword Optimizer</CardTitle>
                <CardDescription>Enter an industry and job role to get AI-suggested keywords and an optimized resume.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="e.g., Technology" value={industry} onChange={e => setIndustry(e.target.value)} />
                    <Input placeholder="e.g., Senior Frontend Developer" value={jobRole} onChange={e => setJobRole(e.target.value)} />
                </div>
                <Button onClick={handleOptimize} disabled={loading['keyword-optimize']}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    {loading['keyword-optimize'] ? 'Optimizing...' : 'Optimize Keywords'}
                </Button>

                {optimizationResult && (
                    <div className="space-y-6 pt-4">
                        <div>
                            <h4 className="font-semibold mb-2">Suggested Keywords</h4>
                            <div className="flex flex-wrap gap-2">
                                {optimizationResult.suggestedKeywords.map(kw => <Badge key={kw}>{kw}</Badge>)}
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-semibold">Optimized Resume Draft</h4>
                                <Button size="sm" variant="outline" onClick={applyOptimizedResume}>
                                    <Wand2 className="mr-2 h-4 w-4" /> Apply
                                </Button>
                            </div>
                            <Textarea
                                readOnly
                                value={optimizationResult.optimizedResume}
                                rows={10}
                                className="bg-muted/50"
                            />
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
