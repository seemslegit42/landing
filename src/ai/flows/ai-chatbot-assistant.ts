
'use server';
/**
 * @fileOverview AI-powered chatbot assistant for nexOS landing page.
 *
 * This module defines a Genkit flow that allows users to ask questions about nexOS,
 * receive guidance on platform features, and get personalized recommendations.
 * It can also provide specific details about pricing plans.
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
    role: z.enum(['user', 'assistant', 'tool_code', 'tool_response']).describe('The role of the message sender or tool.'),
    content: z.string().describe('The content of the message or tool execution.'),
  })).optional().describe('The chat history between the user and the assistant, including tool interactions.'),
});

export type AIChatbotAssistantInput = z.infer<typeof AIChatbotAssistantInputSchema>;

/**
 * Output schema for the AI chatbot assistant.
 */
const AIChatbotAssistantOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user message.'),
});

export type AIChatbotAssistantOutput = z.infer<typeof AIChatbotAssistantOutputSchema>;

// Data for the getPricingPlanDetails tool - mirrors PricingSection.tsx
const pricingPlansData = [
  {
    name: "Starter",
    price: "$49",
    frequency: "/month",
    description: "Ideal for individuals and small teams getting started.",
    features: [
      "Core nexOS platform access",
      "Up to 5 users",
      "Basic AI insights",
      "Community support",
    ],
  },
  {
    name: "Professional",
    price: "$199",
    frequency: "/month",
    description: "For growing businesses needing more power and support.",
    features: [
      "All Starter features",
      "Up to 20 users",
      "Advanced AI insights & ROI estimator",
      "Priority email support",
      "Interactive AI Demo access",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    frequency: "",
    description: "Tailored solutions for large organizations with specific needs.",
    features: [
      "All Professional features",
      "Unlimited users",
      "Custom AI model integration",
      "Dedicated account manager",
      "24/7 premium support",
      "On-premise deployment option",
    ],
  },
];

const PricingPlanDetailSchema = z.object({
  name: z.string(),
  price: z.string(),
  frequency: z.string().optional(),
  description: z.string(),
  features: z.array(z.string()),
});

const GetPricingPlanDetailsInputSchema = z.object({
  planName: z.string().optional().describe("The specific name of the pricing plan (e.g., Starter, Professional, Enterprise). If omitted, summarize all plans."),
});

const GetPricingPlanDetailsOutputSchema = z.object({
  plans: z.array(PricingPlanDetailSchema).describe("Details of the pricing plan(s)."),
  summary: z.string().optional().describe("A summary statement if multiple plans are returned, a specific plan wasn't found, or if details for one plan are provided."),
});

const getPricingPlanDetailsTool = ai.defineTool(
  {
    name: 'getPricingPlanDetails',
    description: 'Retrieves details for nexOS pricing plans. Use this if a user asks about pricing, costs, or specific plans.',
    inputSchema: GetPricingPlanDetailsInputSchema,
    outputSchema: GetPricingPlanDetailsOutputSchema,
  },
  async (input) => {
    if (input.planName) {
      const plan = pricingPlansData.find(p => p.name.toLowerCase() === input.planName!.toLowerCase());
      if (plan) {
        return {
          plans: [plan],
          summary: `Here are the details for the ${plan.name} plan.`,
        };
      } else {
        return {
          plans: [],
          summary: `Sorry, I couldn't find a plan named "${input.planName}". We offer Starter, Professional, and Enterprise plans. Would you like details on one of those or a summary of all?`,
        };
      }
    } else {
      return {
        plans: pricingPlansData,
        summary: "nexOS offers several pricing plans: Starter, Professional, and Enterprise. Here's a summary. Let me know if you'd like more detail on a specific one!",
      };
    }
  }
);

/**
 * Main function to interact with the AI chatbot assistant.
 * @param input - The input containing the user message and chat history.
 * @returns The chatbot response.
 */
export async function aiChatbotAssistant(input: AIChatbotAssistantInput): Promise<AIChatbotAssistantOutput> {
  return aiChatbotAssistantFlow(input);
}

const aiChatbotAssistantPrompt = ai.definePrompt({
  name: 'aiChatbotAssistantPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  tools: [getPricingPlanDetailsTool],
  input: {schema: AIChatbotAssistantInputSchema},
  output: {schema: AIChatbotAssistantOutputSchema},
  prompt: `You are a friendly and helpful AI assistant on the nexOS landing page. Your primary goals are:
  1. Answer questions about the nexOS platform, its features, benefits, and use cases.
  2. Guide users through the platform's capabilities.
  3. Provide personalized recommendations based on user needs if they express them.
  4. If the user asks about pricing, subscription costs, plan details, or compares plans, YOU MUST use the 'getPricingPlanDetails' tool to fetch the information and present it clearly. Do not try to answer pricing questions from your own knowledge.

  Information about nexOS:
  nexOS is a cutting-edge platform designed to revolutionize digital transformation by providing cost savings, ROI, and increased efficiencies. Key features include rapid deployment, AI-powered insights, cost optimization, scalable architecture, seamless integration, and a collaborative workspace.

  Interaction Guidelines:
  - Be conversational and engaging.
  - If you don't know the answer to a question and a tool cannot help, respond politely that you don't have that specific information.
  - When presenting information from a tool, summarize it in a friendly way. Don't just output raw data. For example, if listing features from a pricing plan, present them nicely.

  Chat History:
  {{#each chatHistory}}
  {{#if (eq this.role "user")}}
  User: {{{this.content}}}
  {{else if (eq this.role "assistant")}}
  Assistant: {{{this.content}}}
  {{else if (eq this.role "tool_code")}}
  Tool Call: {{{this.content}}}
  {{else if (eq this.role "tool_response")}}
  Tool Response: {{{this.content}}}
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
  async (input) => {
    const {output} = await aiChatbotAssistantPrompt(input);
    return output!;
  }
);
