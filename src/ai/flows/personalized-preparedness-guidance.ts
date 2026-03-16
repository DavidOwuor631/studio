'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating personalized flood preparedness guidance.
 *
 * - personalizedPreparednessGuidance - A function that generates actionable preparedness advice based on flood risk level and location.
 * - PersonalizedPreparednessGuidanceInput - The input type for the personalizedPreparednessGuidance function.
 * - PersonalizedPreparednessGuidanceOutput - The return type for the personalizedPreparednessGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPreparednessGuidanceInputSchema = z.object({
  riskLevel: z.enum(['Low', 'Medium', 'High']).describe('The current flood risk level for the location.'),
  location: z.string().describe('The geographical location for which to generate advice (e.g., "New Orleans, LA" or "123 Main St, Anytown").'),
});
export type PersonalizedPreparednessGuidanceInput = z.infer<typeof PersonalizedPreparednessGuidanceInputSchema>;

const PersonalizedPreparednessGuidanceOutputSchema = z.object({
  advice: z.string().describe('Personalized, actionable flood preparedness advice.'),
});
export type PersonalizedPreparednessGuidanceOutput = z.infer<typeof PersonalizedPreparednessGuidanceOutputSchema>;

const personalizedPreparednessGuidancePrompt = ai.definePrompt({
  name: 'personalizedPreparednessGuidancePrompt',
  input: {schema: PersonalizedPreparednessGuidanceInputSchema},
  output: {schema: PersonalizedPreparednessGuidanceOutputSchema},
  prompt: `You are a flood preparedness expert. Given the flood risk level for a specific location, provide personalized, actionable preparedness advice. Your advice should be clear, concise, and easy to understand for residents.

---
Risk Level: {{{riskLevel}}}
Location: {{{location}}}
---

Based on the risk level and location, generate a comprehensive set of actionable steps residents should take.

- If the risk is 'High', emphasize immediate safety measures, potential evacuation routes, and contacting emergency services.
- If the risk is 'Medium', focus on securing property, preparing an emergency kit, and staying informed.
- If the risk is 'Low', advise on monitoring weather updates, reviewing flood insurance, and understanding local flood plans.

Ensure the advice is tailored to the specific risk level and hints at geographical considerations if the location suggests it (e.g., coastal vs. inland). Format the advice as a clear, easy-to-read paragraph or bullet points.`,
});

const personalizedPreparednessGuidanceFlow = ai.defineFlow(
  {
    name: 'personalizedPreparednessGuidanceFlow',
    inputSchema: PersonalizedPreparednessGuidanceInputSchema,
    outputSchema: PersonalizedPreparednessGuidanceOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedPreparednessGuidancePrompt(input);
    return output!;
  }
);

export async function personalizedPreparednessGuidance(input: PersonalizedPreparednessGuidanceInput): Promise<PersonalizedPreparednessGuidanceOutput> {
  return personalizedPreparednessGuidanceFlow(input);
}
