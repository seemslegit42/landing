'use server';

/**
 * @fileOverview ROI Estimator flow for prospective nexOS customers.
 *
 * - roiEstimator - A function that estimates ROI based on user-provided data.
 * - ROIEstimatorInput - The input type for the roiEstimator function.
 * - ROIEstimatorOutput - The return type for the roiEstimator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ROIEstimatorInputSchema = z.object({
  companySize: z
    .number()
    .describe('The number of employees in the company.'),
  currentSoftwareCosts: z
    .number()
    .describe('The current annual software costs in USD.'),
  estimatedEfficiencyGain: z
    .number()
    .describe(
      'Estimated percentage gain in efficiency after implementing nexOS.'
    ),
});
export type ROIEstimatorInput = z.infer<typeof ROIEstimatorInputSchema>;

const ROIEstimatorOutputSchema = z.object({
  annualSavings: z
    .number()
    .describe('The estimated annual cost savings in USD.'),
  roiPercentage: z
    .number()
    .describe('The estimated return on investment as a percentage.'),
  efficiencyImprovementDescription: z
    .string()
    .describe(
      'A description of how nexOS improves efficiency based on the input.'
    ),
});
export type ROIEstimatorOutput = z.infer<typeof ROIEstimatorOutputSchema>;

export async function roiEstimator(input: ROIEstimatorInput): Promise<ROIEstimatorOutput> {
  return roiEstimatorFlow(input);
}

const roiEstimatorPrompt = ai.definePrompt({
  name: 'roiEstimatorPrompt',
  model: 'googleai/gemini-1.5-flash-latest', // Explicitly use a newer Gemini model
  input: {schema: ROIEstimatorInputSchema},
  output: {schema: ROIEstimatorOutputSchema},
  prompt: `You are an ROI estimation expert. You will take the input data provided by the user and calculate expected cost savings, ROI percentage, and efficiency improvements with nexOS.

  Company Size: {{{companySize}}}
  Current Software Costs: {{{currentSoftwareCosts}}}
  Estimated Efficiency Gain: {{{estimatedEfficiencyGain}}}

  Based on the input data, calculate the annual savings and ROI percentage. Also, describe how nexOS improves efficiency, using the estimatedEfficiencyGain as a factor.
  Your output MUST be a JSON object matching the defined output schema.
`,
});

const roiEstimatorFlow = ai.defineFlow(
  {
    name: 'roiEstimatorFlow',
    inputSchema: ROIEstimatorInputSchema,
    outputSchema: ROIEstimatorOutputSchema,
  },
  async input => {
    const {output} = await roiEstimatorPrompt(input);
    return output!;
  }
);
