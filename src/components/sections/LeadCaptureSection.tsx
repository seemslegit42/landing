"use client";

import type { FC } from 'react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Send, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const leadFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  company: z.string().min(2, "Company name must be at least 2 characters.").optional(),
  message: z.string().min(10, "Message must be at least 10 characters.").optional(),
  requestType: z.enum(["demo", "sales"]),
});

type LeadFormValues = z.infer<typeof leadFormSchema>;

const LeadCaptureSection: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      requestType: "demo",
    },
  });

  // Mock submission handler
  const onSubmit: SubmitHandler<LeadFormValues> = async (data) => {
    setIsLoading(true);
    console.log("Lead Capture Data:", data);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setIsSubmitted(true);
    form.reset(); 
    toast({
      title: "Request Sent!",
      description: "Thank you! We'll be in touch shortly.",
      variant: "default",
    });
  };

  if (isSubmitted) {
    return (
      <section id="contact-sales" className="bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 md:px-8 py-16 md:py-24 text-center">
          <AnimatedScrollWrapper>
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
              Thank You!
            </h2>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Your request has been received. Our team will get back to you as soon as possible.
            </p>
             <Button onClick={() => setIsSubmitted(false)} className="mt-8">Send Another Request</Button>
          </AnimatedScrollWrapper>
        </div>
      </section>
    );
  }


  return (
    <section id="contact-sales" className="bg-gradient-to-b from-primary/10 to-background">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Ready to <span className="text-primary">Elevate Your Business?</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Whether you're interested in a personalized demo or have specific questions for our sales team, we're here to help. Fill out the form below, and let's start your nexOS journey.
          </p>
        </AnimatedScrollWrapper>

        <AnimatedScrollWrapper>
        <Card className="max-w-2xl mx-auto shadow-2xl glass-card">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Get in Touch</CardTitle>
            <CardDescription>Let us know how we can assist you.</CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="e.g., jane.doe@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Innovatech Inc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="requestType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>I'm interested in:</FormLabel>
                      <FormControl>
                        <div className="flex space-x-4">
                           <Button type="button" variant={field.value === 'demo' ? 'default' : 'outline'} onClick={() => field.onChange('demo')}>Requesting a Demo</Button>
                           <Button type="button" variant={field.value === 'sales' ? 'default' : 'outline'} onClick={() => field.onChange('sales')}>Contacting Sales</Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us a bit about your needs or questions..." className="min-h-[100px]" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="mr-2 h-4 w-4" />
                  )}
                  Send Request
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
        </AnimatedScrollWrapper>
      </div>
    </section>
  );
};

export default LeadCaptureSection;
