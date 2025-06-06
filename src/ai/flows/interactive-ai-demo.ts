'use server';

/**
 * @fileOverview Interactive AI demo flow for simulating nexOS platform capabilities.
 *
 * - interactiveAIDemo - A function that handles the interactive AI demo process.
 * - InteractiveAIDemoInput - The input type for the interactiveAIDemo function.
 * - InteractiveAIDemoOutput - The return type for the interactiveAIDemo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InteractiveAIDemoInputSchema = z.object({
  command: z.string().describe('The natural language command from the user.'),
  previousContext: z.string().optional().describe('The context from the previous turn in the conversation.'),
});
export type InteractiveAIDemoInput = z.infer<typeof InteractiveAIDemoInputSchema>;

const InteractiveAIDemoOutputSchema = z.object({
  response: z.string().describe('The AI-generated response to the user command.'),
  updatedContext: z.string().describe('The updated context for the next turn in the conversation.'),
});
export type InteractiveAIDemoOutput = z.infer<typeof InteractiveAIDemoOutputSchema>;

export async function interactiveAIDemo(input: InteractiveAIDemoInput): Promise<InteractiveAIDemoOutput> {
  return interactiveAIDemoFlow(input);
}

const interactiveAIDemoPrompt = ai.definePrompt({
  name: 'interactiveAIDemoPrompt',
  input: {schema: InteractiveAIDemoInputSchema},
  output: {schema: InteractiveAIDemoOutputSchema},
  prompt: `You are an interactive AI demo simulating the nexOS platform. Your goal is to demonstrate the platform's capabilities to new users using natural language commands.  Use the previousContext to keep the conversation going, if it is present.

User command: {{{command}}}

Previous context: {{{previousContext}}}

Response: {response}
Updated context: {updatedContext}`,
});

const interactiveAIDemoFlow = ai.defineFlow(
  {
    name: 'interactiveAIDemoFlow',
    inputSchema: InteractiveAIDemoInputSchema,
    outputSchema: InteractiveAIDemoOutputSchema,
  },
  async input => {
    const {output} = await interactiveAIDemoPrompt(input);
    return output!;
  }
);
