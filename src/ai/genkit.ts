
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

/**
 * Genkit instance configured for Google AI (Gemini).
 * 
 * IMPORTANT: You must set the GOOGLE_GENAI_API_KEY or GEMINI_API_KEY 
 * environment variable in your .env file for AI features to function.
 */
export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GOOGLE_GENAI_API_KEY || process.env.GEMINI_API_KEY,
    }),
  ],
  model: 'googleai/gemini-2.5-flash',
});
