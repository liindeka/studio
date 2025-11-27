'use server';

import { generateResumeContent as generateResumeContentFlow, GenerateResumeContentInput } from '@/ai/flows/generate-resume-content';
import { optimizeResumeKeywords as optimizeResumeKeywordsFlow, OptimizeResumeKeywordsInput } from '@/ai/flows/optimize-resume-keywords';
import { matchJobDescription as matchJobDescriptionFlow, MatchJobDescriptionInput } from '@/ai/flows/match-job-description';

export async function generateResumeContent(input: GenerateResumeContentInput) {
    try {
        const result = await generateResumeContentFlow(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error in generateResumeContent:", error);
        return { success: false, error: "Failed to generate resume content." };
    }
}

export async function optimizeResumeKeywords(input: OptimizeResumeKeywordsInput) {
    try {
        const result = await optimizeResumeKeywordsFlow(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error in optimizeResumeKeywords:", error);
        return { success: false, error: "Failed to optimize keywords." };
    }
}

export async function matchJobDescription(input: MatchJobDescriptionInput) {
    try {
        const result = await matchJobDescriptionFlow(input);
        return { success: true, data: result };
    } catch (error) {
        console.error("Error in matchJobDescription:", error);
        return { success: false, error: "Failed to match job description." };
    }
}
