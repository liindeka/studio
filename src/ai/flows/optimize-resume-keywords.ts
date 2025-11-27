'use server';

/**
 * @fileOverview Flow to analyze a resume and suggest industry-specific keywords.
 *
 * - optimizeResumeKeywords - Analyzes a resume and suggests keywords.
 * - OptimizeResumeKeywordsInput - The input type for the optimizeResumeKeywords function.
 * - OptimizeResumeKeywordsOutput - The return type for the optimizeResumeKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeResumeKeywordsInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be optimized.'),
  industry: z.string().describe('The industry for which the resume is intended.'),
  jobRole: z.string().describe('The specific job role for which the resume is intended.'),
});
export type OptimizeResumeKeywordsInput = z.infer<typeof OptimizeResumeKeywordsInputSchema>;

const OptimizeResumeKeywordsOutputSchema = z.object({
  optimizedResume: z
    .string()
    .describe('The resume text optimized with industry-specific keywords.'),
  suggestedKeywords: z
    .array(z.string())
    .describe('A list of industry-specific keywords to improve the resume.'),
});
export type OptimizeResumeKeywordsOutput = z.infer<typeof OptimizeResumeKeywordsOutputSchema>;

export async function optimizeResumeKeywords(
  input: OptimizeResumeKeywordsInput
): Promise<OptimizeResumeKeywordsOutput> {
  return optimizeResumeKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizeResumeKeywordsPrompt',
  input: {schema: OptimizeResumeKeywordsInputSchema},
  output: {schema: OptimizeResumeKeywordsOutputSchema},
  prompt: `You are an expert resume optimizer specializing in Applicant Tracking Systems (ATS). You will analyze the resume and provide an optimized version with industry-specific keywords, along with a list of suggested keywords to improve its chances of being noticed by ATS.

  Resume Text: {{{resumeText}}}
  Industry: {{{industry}}}
  Job Role: {{{jobRole}}}

  Optimize the resume by seamlessly incorporating relevant keywords for the specified industry and job role. Provide a list of suggested keywords that could further enhance the resume's ATS compatibility.

  Ensure the optimized resume maintains a professional tone and readability.
  Your response should include the optimized resume text and a list of suggested keywords.
  `,
});

const optimizeResumeKeywordsFlow = ai.defineFlow(
  {
    name: 'optimizeResumeKeywordsFlow',
    inputSchema: OptimizeResumeKeywordsInputSchema,
    outputSchema: OptimizeResumeKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
