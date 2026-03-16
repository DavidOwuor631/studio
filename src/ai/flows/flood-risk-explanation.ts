'use server';
/**
 * @fileOverview A Genkit flow that generates a natural language explanation for a predicted flood risk level.
 *
 * - floodRiskExplanation - A function that handles generating the flood risk explanation.
 * - FloodRiskExplanationInput - The input type for the floodRiskExplanation function.
 * - FloodRiskExplanationOutput - The return type for the floodRiskExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FloodRiskExplanationInputSchema = z.object({
  riskLevel: z.enum(['Low', 'Medium', 'High']).describe('The predicted flood risk level.'),
  location: z.string().describe('The geographical location for which the flood risk is predicted.'),
  rainfallData: z
    .string()
    .describe(
      'Summary of current and forecast rainfall data relevant to the prediction. e.g., "Current rainfall: 5mm/hr, Forecast: 10mm/hr over next 24 hours."' + 'If no specific rainfall data is available, state "No specific rainfall data available.".'
    ),
  historicalFloodData: z
    .string()
    .describe(
      'Summary of historical flood patterns or events in the location. e.g., "Historically, the area experienced minor flooding in 2010 with 50mm of rain."'+ 'If no specific historical flood data is available, state "No specific historical flood data available.".'
    ),
});
export type FloodRiskExplanationInput = z.infer<typeof FloodRiskExplanationInputSchema>;

const FloodRiskExplanationOutputSchema = z.object({
  explanation: z.string().describe('A natural language explanation of the flood risk prediction.'),
});
export type FloodRiskExplanationOutput = z.infer<typeof FloodRiskExplanationOutputSchema>;

export async function floodRiskExplanation(input: FloodRiskExplanationInput): Promise<FloodRiskExplanationOutput> {
  return floodRiskExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'floodRiskExplanationPrompt',
  input: {schema: FloodRiskExplanationInputSchema},
  output: {schema: FloodRiskExplanationOutputSchema},
  prompt: `You are an expert in flood prediction and risk communication. Your task is to provide a clear, natural language explanation of the predicted flood risk level for a given location, considering rainfall and historical data.

Flood Risk Level: {{{riskLevel}}}
Location: {{{location}}}
Rainfall Data: {{{rainfallData}}}
Historical Flood Data: {{{historicalFloodData}}}

Based on the above information, explain in a concise and easy-to-understand manner why the flood risk level is predicted as '{{{riskLevel}}}' for {{{location}}}. Highlight the key contributing factors from the rainfall and historical data.

Include actionable advice relevant to the risk level. For example, for a 'High' risk, advise on immediate preparations; for 'Medium', suggest monitoring; for 'Low', reassure but advise vigilance.`,
});

const floodRiskExplanationFlow = ai.defineFlow(
  {
    name: 'floodRiskExplanationFlow',
    inputSchema: FloodRiskExplanationInputSchema,
    outputSchema: FloodRiskExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
