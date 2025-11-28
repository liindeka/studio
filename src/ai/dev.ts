import { config } from 'dotenv';
config();

import '@/ai/flows/match-job-description.ts';
import '@/ai/flows/optimize-resume-keywords.ts';
import '@/ai/flows/generate-resume-content.ts';
import '@/ai/flows/analyze-ats-compatibility.ts';
