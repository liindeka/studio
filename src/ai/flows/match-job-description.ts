'use server';

/**
 * @fileOverview Flow to match a job description against a resume and highlight matching and missing keywords/skills.
 *
 * - matchJobDescription - A function that handles the job description matching process.
 * - MatchJobDescriptionInput - The input type for the matchJobDescription function.
 * - MatchJobDescriptionOutput - The return type for the matchJobDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchJobDescriptionInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume.'),
  jobDescriptionText: z.string().describe('The text content of the job description.'),
});
export type MatchJobDescriptionInput = z.infer<typeof MatchJobDescriptionInputSchema>;

const MatchJobDescriptionOutputSchema = z.object({
  matchingKeywords: z.array(z.string()).describe('Keywords and skills from the job description that are present in the resume.'),
  missingKeywords: z.array(z.string()).describe('Keywords and skills from the job description that are missing from the resume.'),
});
export type MatchJobDescriptionOutput = z.infer<typeof MatchJobDescriptionOutputSchema>;

export async function matchJobDescription(input: MatchJobDescriptionInput): Promise<MatchJobDescriptionOutput> {
  return matchJobDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchJobDescriptionPrompt',
  input: {schema: MatchJobDescriptionInputSchema},
  output: {schema: MatchJobDescriptionOutputSchema},
  prompt: `You are an AI assistant designed to analyze a resume and a job description and identify matching and missing keywords and skills.

  Resume Text: {{{resumeText}}}

  Job Description Text: {{{jobDescriptionText}}}

  Analyze the resume and job description. Extract keywords and skills from both. Determine which keywords and skills from the job description are present in the resume and which are missing.  Return the matching and missing keywords and skills as arrays.
  `,
});

const matchJobDescriptionFlow = ai.defineFlow(
  {
    name: 'matchJobDescriptionFlow',
    inputSchema: MatchJobDescriptionInputSchema,
    outputSchema: MatchJobDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
