'use server';

/**
 * @fileOverview A flow to analyze resume text for ATS compatibility.
 *
 * - analyzeAtsCompatibility - A function that handles the analysis.
 * - AnalyzeAtsCompatibilityInput - The input type for the function.
 * - AnalyzeAtsCompatibilityOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeAtsCompatibilityInputSchema = z.object({
  resumeText: z.string().describe('The full text content of the resume to analyze.'),
});
export type AnalyzeAtsCompatibilityInput = z.infer<typeof AnalyzeAtsCompatibilityInputSchema>;

const AtsCheckSchema = z.object({
  id: z.string().describe('A unique identifier for the check (e.g., "fonts", "keywords").'),
  name: z.string().describe('The name of the check (e.g., "Readable Fonts").'),
  passed: z.boolean().describe('Whether the resume passed this specific check.'),
  reasoning: z.string().describe('A brief explanation of why the check passed or failed.'),
});

const AnalyzeAtsCompatibilityOutputSchema = z.object({
  overallScore: z.number().min(0).max(100).describe('An overall ATS compatibility score from 0 to 100.'),
  overallAssessment: z.string().describe('A brief, one-sentence assessment of the overall compatibility.'),
  checks: z.array(AtsCheckSchema).describe('A list of specific ATS compatibility checks and their results.'),
  recommendations: z.array(z.string()).describe('A list of actionable recommendations to improve the ATS score.'),
});
export type AnalyzeAtsCompatibilityOutput = z.infer<typeof AnalyzeAtsCompatibilityOutputSchema>;


export async function analyzeAtsCompatibility(input: AnalyzeAtsCompatibilityInput): Promise<AnalyzeAtsCompatibilityOutput> {
  return analyzeAtsCompatibilityFlow(input);
}


const prompt = ai.definePrompt({
    name: 'analyzeAtsCompatibilityPrompt',
    input: { schema: AnalyzeAtsCompatibilityInputSchema },
    output: { schema: AnalyzeAtsCompatibilityOutputSchema },
    prompt: `You are an expert Applicant Tracking System (ATS) analyst. Your task is to analyze the provided resume text and evaluate its compatibility with modern ATS.

    Resume Text:
    {{{resumeText}}}

    Perform the following analysis:
    1.  **Overall Score:** Calculate an overall ATS compatibility score from 0 to 100.
    2.  **Overall Assessment:** Provide a brief, one-sentence summary of the resume's ATS-friendliness.
    3.  **Checks:** Evaluate the resume against the following criteria. For each, provide a 'passed' status (true/false) and a brief 'reasoning'.
        - **Parsing & Readability:** Does the resume use a simple format without tables, columns, or excessive graphics that could confuse a parser? Are standard, readable fonts likely used?
        - **Keywords:** Does the resume contain relevant keywords for a potential job? (You may have to infer the industry).
        - **Standard Sections:** Are common section headings like "Experience", "Education", and "Skills" present?
        - **Action Verbs:** Does the resume use strong action verbs to describe accomplishments?
        - **File Format:** Assuming the file was a standard type like PDF or DOCX, is the content parsable? (You can assume this is true if you can read the text).
    4.  **Recommendations:** Provide a list of the most important, actionable recommendations for the user to improve their resume's ATS score.

    Return the entire analysis in the specified JSON format.
    `,
});


const analyzeAtsCompatibilityFlow = ai.defineFlow(
  {
    name: 'analyzeAtsCompatibilityFlow',
    inputSchema: AnalyzeAtsCompatibilityInputSchema,
    outputSchema: AnalyzeAtsCompatibilityOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
