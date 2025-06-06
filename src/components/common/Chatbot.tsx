"use client";

import type { FC } from 'react';
import { useState, useRef, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { aiChatbotAssistant, type AIChatbotAssistantInput } from '@/ai/flows/ai-chatbot-assistant';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageSquare, Send, Loader2, X, User, Bot, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const chatFormSchema = z.object({
  message: z.string().min(1, "Message cannot be empty."),
});

type ChatFormValues = z.infer<typeof chatFormSchema>;

interface ChatMessage {
  role: 'user' | 'assistant' | 'tool_code' | 'tool_response';
  content: string;
}

const AIChatbotAssistant: FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<ChatFormValues>({
    resolver: zodResolver(chatFormSchema),
    defaultValues: { message: "" },
  });

  const scrollToBottom = () => {
     if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    if (isOpen) {
      if (chatHistory.length === 0) {
        setChatHistory([{ role: 'assistant', content: "Hello! I'm the nexOS AI Assistant. How can I help you today? Feel free to ask about features, pricing, or anything else about nexOS!" }]);
      }
    }
  }, [isOpen, chatHistory.length]);
  
  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const onSubmit: SubmitHandler<ChatFormValues> = async (data) => {
    setIsLoading(true);
    const userMessage: ChatMessage = { role: 'user', content: data.message };
    
    // Add user message to history for display
    setChatHistory(prev => [...prev, userMessage]);
    form.reset();

    // Prepare history for the AI (filter out non-essential tool messages for the AI's context window if needed, though Genkit handles this)
    const aiInputHistory: AIChatbotAssistantInput['chatHistory'] = chatHistory.filter(msg => msg.role !== 'tool_code' && msg.role !== 'tool_response') as any;


    try {
      const response = await aiChatbotAssistant({
        message: data.message,
        // Pass the current full history including the new user message
        chatHistory: [...aiInputHistory, userMessage],
      });
      const assistantMessage: ChatMessage = { role: 'assistant', content: response.response };
      setChatHistory(prev => [...prev, assistantMessage]);
    } catch (e) {
      console.error("Chatbot Error:", e);
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
      const errorResponseMessage: ChatMessage = { role: 'assistant', content: `Sorry, I encountered an error: ${errorMessage}`};
      setChatHistory(prev => [...prev, errorResponseMessage]);
      toast({
        title: "Chatbot Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button
        variant="default"
        size="lg"
        className="fixed bottom-6 right-6 rounded-full shadow-xl p-4 h-16 w-16 bg-primary hover:bg-primary/90 text-primary-foreground z-50"
        onClick={() => setIsOpen(true)}
        aria-label="Open Chatbot"
      >
        <MessageSquare className="h-7 w-7" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px] md:max-w-[550px] lg:max-w-[600px] p-0 flex flex-col h-[80vh] max-h-[700px] glass-card">
          <DialogHeader className="p-6 pb-2 border-b">
            <DialogTitle className="font-headline text-xl flex items-center">
              <Bot className="mr-2 h-6 w-6 text-primary" /> nexOS AI Assistant
            </DialogTitle>
            <DialogDescription>
              Ask me anything about nexOS, our features, or pricing.
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="flex-grow p-6" ref={scrollAreaRef}>
            <div className="space-y-4">
            {chatHistory.map((msg, index) => {
              // We won't display tool_code and tool_response messages to the user
              if (msg.role === 'tool_code' || msg.role === 'tool_response') {
                return null; 
              }
              return (
                <div
                  key={index}
                  className={cn(
                    "flex items-end gap-2",
                    msg.role === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.role === 'assistant' && <Bot className="h-6 w-6 text-primary shrink-0 mb-1" />}
                  <div
                    className={cn(
                      "max-w-[75%] rounded-lg px-3 py-2 text-sm shadow break-words",
                      msg.role === 'user'
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    )}
                  >
                    {msg.content}
                  </div>
                  {msg.role === 'user' && <User className="h-6 w-6 text-muted-foreground shrink-0 mb-1" />}
                </div>
              );
            })}
            {isLoading && chatHistory.some(m => m.role === 'user') && (
                 <div className="flex items-end gap-2 justify-start">
                    <Bot className="h-6 w-6 text-primary shrink-0 mb-1" />
                    <div className="max-w-[75%] rounded-lg px-3 py-2 text-sm shadow bg-secondary text-secondary-foreground">
                         <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                </div>
            )}
            </div>
          </ScrollArea>

          <DialogFooter className="p-4 border-t">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full items-center space-x-2">
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="flex-grow">
                      <FormControl>
                        <Input placeholder="Type your message..." {...field} disabled={isLoading} autoComplete="off" className="text-base"/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} size="icon" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </Form>
          </DialogFooter>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AIChatbotAssistant;
