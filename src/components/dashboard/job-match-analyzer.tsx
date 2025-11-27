'use client';

import { useState } from 'react';
import { useResume } from '@/contexts/resume-context';
import { matchJobDescription } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, Bot, XCircle } from 'lucide-react';
import { Badge } from '../ui/badge';

export default function JobMatchAnalyzer() {
    const { resumeData, setJobMatchAnalysis, loading, setLoading, jobMatchAnalysis } = useResume();
    const [jobDescription, setJobDescription] = useState('');
    const { toast } = useToast();

    const resumeText = Object.values(resumeData).join(' ');

    const handleAnalyze = async () => {
        if (!jobDescription.trim()) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please paste a job description.' });
            return;
        }
        setLoading('job-match', true);
        const result = await matchJobDescription({
            resumeText,
            jobDescriptionText: jobDescription,
        });
        setLoading('job-match', false);

        if (result.success && result.data) {
            setJobMatchAnalysis(result.data);
            toast({ title: 'Analysis Complete', description: 'Matching and missing keywords identified.' });
        } else {
            toast({ variant: 'destructive', title: 'Analysis Failed', description: result.error });
        }
    };

    return (
        <Card className="border-0 shadow-none">
            <CardHeader>
                <CardTitle className="font-headline">Job Description Matcher</CardTitle>
                <CardDescription>Paste a job description below to see how well your resume matches.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea
                    placeholder="Paste the job description here..."
                    rows={8}
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                />
                <Button onClick={handleAnalyze} disabled={loading['job-match']}>
                    <Bot className="mr-2 h-4 w-4" />
                    {loading['job-match'] ? 'Analyzing...' : 'Analyze with AI'}
                </Button>
                {jobMatchAnalysis && (
                    <div className="space-y-4 pt-4">
                        <div>
                            <h4 className="font-semibold flex items-center mb-2">
                                <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                                Matching Keywords
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {jobMatchAnalysis.matchingKeywords.map(kw => <Badge key={kw} variant="secondary">{kw}</Badge>)}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold flex items-center mb-2">
                                <XCircle className="h-5 w-5 mr-2 text-destructive" />
                                Missing Keywords
                            </h4>
                             <div className="flex flex-wrap gap-2">
                                {jobMatchAnalysis.missingKeywords.map(kw => <Badge key={kw} variant="destructive">{kw}</Badge>)}
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
