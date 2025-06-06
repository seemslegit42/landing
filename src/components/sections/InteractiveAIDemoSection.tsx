"use client";

import type { FC } from 'react';
import { useState, useRef, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { interactiveAIDemo, type InteractiveAIDemoOutput } from '@/ai/flows/interactive-ai-demo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Send, Terminal, User, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const demoFormSchema = z.object({
  command: z.string().min(3, "Command must be at least 3 characters."),
});

type DemoFormValues = z.infer<typeof demoFormSchema>;

interface Message {
  type: 'user' | 'ai' | 'context';
  content: string;
}

const InteractiveAIDemoSection: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [previousContext, setPreviousContext] = useState<string | undefined>(undefined);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: {
      command: "",
    },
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
    scrollToBottom();
  }, [messages]);

  const onSubmit: SubmitHandler<DemoFormValues> = async (data) => {
    setIsLoading(true);
    setMessages(prev => [...prev, { type: 'user', content: data.command }]);
    
    try {
      const output: InteractiveAIDemoOutput = await interactiveAIDemo({
        command: data.command,
        previousContext: previousContext,
      });
      
      setMessages(prev => [
        ...prev,
        { type: 'ai', content: output.response },
      ]);
      if (output.updatedContext) {
        setMessages(prev => [ ...prev, { type: 'context', content: `Context updated: ${output.updatedContext.substring(0,100)}...` }]);
      }
      setPreviousContext(output.updatedContext);
      form.reset();
    } catch (e) {
      console.error("Interactive AI Demo Error:", e);
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred during the demo.";
      setMessages(prev => [...prev, { type: 'ai', content: `Error: ${errorMessage}` }]);
      toast({
        title: "Demo Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="demo" className="bg-gradient-to-b from-accent/10 to-background">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Experience <span className="text-accent">nexOS Live</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Interact with a live simulation of the nexOS platform. Use natural language commands to explore its capabilities and see the AI in action.
          </p>
        </AnimatedScrollWrapper>

        <AnimatedScrollWrapper>
        <Card className="max-w-3xl mx-auto shadow-2xl glass-card">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center">
              <Terminal className="mr-2 h-6 w-6 text-accent" /> nexOS Interactive Demo
            </CardTitle>
            <CardDescription>Type your commands below (e.g., "Show me sales data for Q3" or "Generate a report on user engagement").</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px] w-full rounded-md border p-4 mb-4 bg-muted/20" ref={scrollAreaRef}>
              {messages.length === 0 && <p className="text-muted-foreground text-center py-10">Demo output will appear here...</p>}
              {messages.map((msg, index) => (
                <div key={index} className={`mb-3 flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-lg max-w-[80%] ${
                    msg.type === 'user' ? 'bg-primary text-primary-foreground' : 
                    msg.type === 'ai' ? 'bg-secondary text-secondary-foreground' :
                    'bg-muted text-muted-foreground text-xs italic'
                  }`}>
                    {msg.type === 'user' && <User className="inline-block h-4 w-4 mr-1 align-text-bottom" />}
                    {msg.type === 'ai' && <Bot className="inline-block h-4 w-4 mr-1 align-text-bottom" />}
                    {msg.content}
                  </div>
                </div>
              ))}
            </ScrollArea>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-2">
                <FormField
                  control={form.control}
                  name="command"
                  render={({ field }) => (
                    <FormItem className="flex-grow">
                      <FormControl>
                        <Input placeholder="Enter your command..." {...field} disabled={isLoading} autoComplete="off" />
                      </FormControl>
                      <FormMessage className="mt-1" />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  <span className="sr-only">Send</span>
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">This is a simulated environment. For a full demo, please contact sales.</p>
          </CardFooter>
        </Card>
        </AnimatedScrollWrapper>
      </div>
    </section>
  );
};

export default InteractiveAIDemoSection;
