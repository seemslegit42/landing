// use server'
'use server';
/**
 * @fileOverview AI-powered chatbot assistant for nexOS landing page.
 *
 * This module defines a Genkit flow that allows users to ask questions about nexOS,
 * receive guidance on platform features, and get personalized recommendations.
 *
 * @module ai/flows/ai-chatbot-assistant
 *
 * @interface AIChatbotAssistantInput - Input type for the aiChatbotAssistant function.
 * @interface AIChatbotAssistantOutput - Output type for the aiChatbotAssistant function.
 * @function aiChatbotAssistant - The main function that triggers the chatbot flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the AI chatbot assistant.
 */
const AIChatbotAssistantInputSchema = z.object({
  message: z.string().describe('The user message to the chatbot.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']).describe('The role of the message sender.'),
    content: z.string().describe('The content of the message.'),
  })).optional().describe('The chat history between the user and the assistant.'),
});

export type AIChatbotAssistantInput = z.infer<typeof AIChatbotAssistantInputSchema>;

/**
 * Output schema for the AI chatbot assistant.
 */
const AIChatbotAssistantOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});

export type AIChatbotAssistantOutput = z.infer<typeof AIChatbotAssistantOutputSchema>;

/**
 * Main function to interact with the AI chatbot assistant.
 * @param input - The input containing the user message.
 * @returns The chatbot response.
 */
export async function aiChatbotAssistant(input: AIChatbotAssistantInput): Promise<AIChatbotAssistantOutput> {
  return aiChatbotAssistantFlow(input);
}

const aiChatbotAssistantPrompt = ai.definePrompt({
  name: 'aiChatbotAssistantPrompt',
  model: 'googleai/gemini-1.5-flash-latest', // Explicitly use a newer Gemini model
  input: {schema: AIChatbotAssistantInputSchema},
  output: {schema: AIChatbotAssistantOutputSchema},
  prompt: `You are a helpful AI assistant on the nexOS landing page. Your goal is to answer questions about nexOS, guide users through the platform's features, and provide personalized recommendations.

  Here's some information about nexOS:
  nexOS is a cutting-edge platform designed to revolutionize digital transformation by providing cost savings, ROI, and increased efficiencies.

  If you don't know the answer to a question, respond politely that you don't know.

  Current conversation:
  {{#each chatHistory}}
  {{#if (eq this.role \"user\")}}
  User: {{{this.content}}}
  {{else}}
  Assistant: {{{this.content}}}
  {{/if}}
  {{/each}}

  User: {{{message}}}
  Assistant: `,
});

const aiChatbotAssistantFlow = ai.defineFlow(
  {
    name: 'aiChatbotAssistantFlow',
    inputSchema: AIChatbotAssistantInputSchema,
    outputSchema: AIChatbotAssistantOutputSchema,
  },
  async input => {
    const {output} = await aiChatbotAssistantPrompt(input);
    return output!;
  }
);

