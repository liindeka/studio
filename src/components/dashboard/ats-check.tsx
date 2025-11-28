'use client'

import { CheckCircle, HelpCircle, Loader2, UploadCloud, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { useState, useRef } from 'react';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { analyzeAtsCompatibility } from '@/lib/actions';
import type { AnalyzeAtsCompatibilityOutput } from '@/ai/flows/analyze-ats-compatibility';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { useResume } from '@/contexts/resume-context';

export default function AtsCheck() {
    const { resumeData } = useResume();
    const [analysis, setAnalysis] = useState<AnalyzeAtsCompatibilityOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            toast({
                variant: 'destructive',
                title: 'Invalid File Type',
                description: 'Please upload a PDF file.',
            });
            return;
        }

        setIsLoading(true);
        setAnalysis(null);

        const arrayBuffer = await file.arrayBuffer();
        
        const result = await analyzeAtsCompatibility({
            // The resumeText is now a Base64 string for the server action
            resumeText: Buffer.from(arrayBuffer).toString('base64'),
        });

        setIsLoading(false);
        if (result.success && result.data) {
            setAnalysis(result.data);
            toast({
                title: 'Analysis Complete',
                description: "Your resume's ATS report is ready.",
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: result.error,
            });
        }
    };
    
    const handleAnalyzeCurrentResume = async () => {
        setIsLoading(true);
        setAnalysis(null);

        // Convert current resume data to a simple text format
        const resumeText = `
            ${resumeData.fullName}
            ${resumeData.email} | ${resumeData.phoneNumber} | ${resumeData.linkedIn}

            SUMMARY
            ${resumeData.summary}

            EXPERIENCE
            ${resumeData.experience.map(exp => `
                ${exp.jobTitle} at ${exp.company} (${exp.startDate} - ${exp.endDate})
                ${exp.description}
            `).join('\n')}

            EDUCATION
            ${resumeData.education.map(edu => `
                ${edu.degree}, ${edu.school} (${edu.graduationDate})
            `).join('\n')}

            SKILLS
            ${resumeData.skills}
        `;

        // Here we pass the text directly, not base64 encoded
        const result = await analyzeAtsCompatibility({ resumeText, isBase64: false });
        
        setIsLoading(false);
        if (result.success && result.data) {
            setAnalysis(result.data);
            toast({
                title: 'Analysis Complete',
                description: "Your resume's ATS report is ready.",
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: result.error,
            });
        }
    };

    return (
        <div>
            <h3 className="font-headline text-lg font-semibold mb-4">ATS Compatibility Check</h3>
            <Card className="bg-muted/50">
                <CardHeader className="pb-4">
                    <CardTitle className="text-base">Analyze Your Resume</CardTitle>
                    <CardDescription>Upload your PDF resume or analyze the one you're currently editing.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2">
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept="application/pdf"
                            disabled={isLoading}
                        />
                        <Button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isLoading}
                            variant="outline"
                            className="flex-1"
                        >
                            <UploadCloud className="mr-2 h-4 w-4" />
                            Upload PDF
                        </Button>
                        <Button
                            onClick={handleAnalyzeCurrentResume}
                            disabled={isLoading}
                            className="flex-1"
                        >
                             {isLoading && analysis === null ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                            Analyze Current
                        </Button>
                    </div>
                </CardContent>

                {isLoading && (
                    <CardFooter className='flex-col items-start gap-2 border-t pt-4'>
                        <p className="text-sm text-muted-foreground flex items-center"><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing your resume, please wait...</p>
                        <Progress value={undefined} className="animate-pulse" />
                    </CardFooter>
                )}

                {analysis && (
                    <CardFooter className="flex-col items-start gap-4 border-t pt-4">
                         <div>
                            <h4 className="font-semibold">Overall Score: {analysis.overallScore}%</h4>
                            <Progress value={analysis.overallScore} className="mt-1 h-2" />
                            <p className="text-xs text-muted-foreground mt-1">{analysis.overallAssessment}</p>
                         </div>
                         <div className="w-full space-y-2">
                            {analysis.checks.map(check => (
                                <div key={check.id} className="flex items-start text-sm">
                                    {check.passed ? 
                                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-green-500 shrink-0" /> : 
                                        <XCircle className="h-4 w-4 mr-2 mt-0.5 text-destructive shrink-0" />}
                                    <div>
                                        <span className="font-medium">{check.name}</span>
                                        <p className="text-xs text-muted-foreground">{check.reasoning}</p>
                                    </div>
                                </div>
                            ))}
                         </div>
                          <div>
                            <h4 className="font-semibold mb-2">Suggestions for Improvement</h4>
                            <div className="flex flex-wrap gap-2">
                                {analysis.recommendations.map((rec, i) => (
                                    <Badge key={i} variant="outline">{rec}</Badge>
                                ))}
                            </div>
                        </div>
                    </CardFooter>
                )}
            </Card>
        </div>
    );
}
