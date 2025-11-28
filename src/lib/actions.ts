'use server';

import { generateResumeContent as generateResumeContentFlow, GenerateResumeContentInput } from '@/ai/flows/generate-resume-content';
import { optimizeResumeKeywords as optimizeResumeKeywordsFlow, OptimizeResumeKeywordsInput } from '@/ai/flows/optimize-resume-keywords';
import { matchJobDescription as matchJobDescriptionFlow, MatchJobDescriptionInput } from '@/ai/flows/match-job-description';
import { analyzeAtsCompatibility as analyzeAtsCompatibilityFlow, AnalyzeAtsCompatibilityInput } from '@/ai/flows/analyze-ats-compatibility';
import pdf from 'pdf-parse';

type AnalyzeAtsInput = {
    resumeText: string;
    isBase64?: boolean;
}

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

export async function analyzeAtsCompatibility(input: AnalyzeAtsInput) {
    try {
        let resumeText = input.resumeText;
        // if the client sends a base64 string, it's a PDF file upload
        // otherwise it's the text from the current editor
        if (input.isBase64 !== false) {
             const pdfBuffer = Buffer.from(input.resumeText, 'base64');
             const data = await pdf(pdfBuffer);
             resumeText = data.text;
        }

        const result = await analyzeAtsCompatibilityFlow({ resumeText });
        return { success: true, data: result };
    } catch (error) {
        console.error("Error in analyzeAtsCompatibility:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during ATS analysis.";
        return { success: false, error: `Failed to analyze resume. ${errorMessage}` };
    }
}
