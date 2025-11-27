'use server';

/**
 * @fileOverview Generates initial resume content based on user-provided information.
 *
 * - generateResumeContent - A function that generates resume content.
 * - GenerateResumeContentInput - The input type for the generateResumeContent function.
 * - GenerateResumeContentOutput - The return type for the generateResumeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResumeContentInputSchema = z.object({
  workHistory: z.string().describe('The user provided work history.'),
  skills: z.string().describe('The user provided skills.'),
  desiredJobRole: z.string().describe('The desired job role of the user.'),
});
export type GenerateResumeContentInput = z.infer<
  typeof GenerateResumeContentInputSchema
>;

const GenerateResumeContentOutputSchema = z.object({
  resumeContent: z.string().describe('The generated resume content.'),
});
export type GenerateResumeContentOutput = z.infer<
  typeof GenerateResumeContentOutputSchema
>;

export async function generateResumeContent(
  input: GenerateResumeContentInput
): Promise<GenerateResumeContentOutput> {
  return generateResumeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateResumeContentPrompt',
  input: {schema: GenerateResumeContentInputSchema},
  output: {schema: GenerateResumeContentOutputSchema},
  prompt: `You are an expert resume writer. Based on the provided work history, skills, and desired job role, generate compelling resume content.

Work History: {{{workHistory}}}
Skills: {{{skills}}}
Desired Job Role: {{{desiredJobRole}}}

Resume Content:`,
});

const generateResumeContentFlow = ai.defineFlow(
  {
    name: 'generateResumeContentFlow',
    inputSchema: GenerateResumeContentInputSchema,
    outputSchema: GenerateResumeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
