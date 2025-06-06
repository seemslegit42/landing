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
  model: 'googleai/gemini-1.5-flash-latest', // Explicitly use a newer Gemini model
  input: {schema: InteractiveAIDemoInputSchema},
  output: {schema: InteractiveAIDemoOutputSchema},
  prompt: `You are an AI simulating the nexOS platform for an interactive demo. Your primary goal is to respond to user commands by showcasing nexOS's capabilities in a realistic and engaging manner.

nexOS Overview:
nexOS is a cutting-edge platform designed to revolutionize digital transformation. Key features include:
- Rapid Deployment: Quickly launch and manage services.
- AI-Powered Insights: Utilize advanced AI for data analysis and decision-making.
- Cost Optimization: Intelligently manage resources to reduce operational expenses.
- Scalable Architecture: Seamlessly scale your applications and infrastructure.
- Seamless Integration: Connect nexOS with your existing tools and workflows.
- Collaborative Workspace: Foster team productivity with shared environments.

Interaction Guidelines:
1.  Understand the User's Command: Analyze the "{{{command}}}" in the context of "{{{previousContext}}}".
2.  Simulate nexOS: Your \`response\` should be what the nexOS platform might say or show. Be descriptive and illustrative.
3.  Maintain Context: Your \`updatedContext\` should be a concise summary of the current interaction state, helping to maintain conversation flow for subsequent commands.
4.  Be Conversational: Use a helpful and engaging tone.
5.  Handle Ambiguity: If a command is unclear, ask for clarification in your \`response\`.
6.  Showcase Features: When appropriate, try to relate the user's command to one or more nexOS features.

Example:
User Command: "How can I improve my application's performance?"
Previous Context: "User is asking general questions."
Generated \`response\`: "nexOS can help boost your application's performance in several ways! Our AI-Powered Insights can analyze telemetry data to identify bottlenecks. Plus, our Scalable Architecture allows you to easily adjust resources. For instance, we could simulate enabling auto-scaling for your 'WebApp1'. Would you like to try that?"
Generated \`updatedContext\`: "Discussing application performance improvement; suggested simulating auto-scaling for WebApp1."

User Command: "{{{command}}}"
Previous Context: "{{{previousContext}}}"

Generate a \`response\` and \`updatedContext\` based on these instructions.
Your output MUST be a JSON object matching the defined output schema.`,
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
