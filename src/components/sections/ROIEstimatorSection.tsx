"use client";

import type { FC } from 'react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { roiEstimator, type ROIEstimatorOutput } from '@/ai/flows/roi-estimator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, TrendingUp, CheckCircle, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const formSchema = z.object({
  companySize: z.coerce.number().min(1, "Company size must be at least 1").max(1000000, "Company size seems too large"),
  currentSoftwareCosts: z.coerce.number().min(0, "Costs cannot be negative").max(100000000, "Costs seem too large"),
  estimatedEfficiencyGain: z.coerce.number().min(1, "Efficiency gain must be at least 1%").max(100, "Efficiency gain cannot exceed 100%"),
});

type ROIEstimatorFormValues = z.infer<typeof formSchema>;

const ROIEstimatorSection: FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ROIEstimatorOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<ROIEstimatorFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companySize: 100,
      currentSoftwareCosts: 50000,
      estimatedEfficiencyGain: 15,
    },
  });

  const onSubmit: SubmitHandler<ROIEstimatorFormValues> = async (data) => {
    setIsLoading(true);
    setResults(null);
    setError(null);
    try {
      const output = await roiEstimator(data);
      setResults(output);
      toast({
        title: "ROI Estimation Complete!",
        description: "Your potential savings have been calculated.",
        variant: "default",
      });
    } catch (e) {
      console.error("ROI Estimation Error:", e);
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
      setError(errorMessage);
      toast({
        title: "Estimation Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="roi-estimator" className="bg-gradient-to-b from-background to-accent/10">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Estimate Your <span className="text-accent">Potential ROI</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Curious about the tangible benefits nexOS can bring to your organization? Fill out the form below to get a personalized estimate of your potential cost savings and return on investment.
          </p>
        </AnimatedScrollWrapper>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start">
          <AnimatedScrollWrapper>
            <Card className="shadow-xl glass-card">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">ROI Calculator</CardTitle>
                <CardDescription>Enter your company's details to see the nexOS advantage.</CardDescription>
              </CardHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <CardContent className="space-y-6">
                    <FormField
                      control={form.control}
                      name="companySize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Number of Employees</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 100" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="currentSoftwareCosts"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Annual Software Costs (USD)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 50000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="estimatedEfficiencyGain"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Efficiency Gain (%)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="e.g., 15" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                  <CardFooter>
                    <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      {isLoading ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ) : (
                        <TrendingUp className="mr-2 h-4 w-4" />
                      )}
                      Calculate ROI
                    </Button>
                  </CardFooter>
                </form>
              </Form>
            </Card>
          </AnimatedScrollWrapper>

          <AnimatedScrollWrapper delay="delay-200">
            {isLoading && (
              <Card className="flex flex-col items-center justify-center min-h-[300px] glass-card">
                <Loader2 className="h-16 w-16 text-accent animate-spin mb-4" />
                <p className="text-muted-foreground">Calculating your results...</p>
              </Card>
            )}
            {error && !isLoading && (
               <Card className="min-h-[300px] border-destructive glass-card">
                <CardHeader>
                  <CardTitle className="text-destructive flex items-center"><AlertTriangle className="mr-2"/> Estimation Failed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-destructive-foreground">{error}</p>
                  <p className="text-sm text-muted-foreground mt-2">Please check your inputs or try again later.</p>
                </CardContent>
               </Card>
            )}
            {results && !isLoading && (
              <Card className="shadow-xl glass-card bg-gradient-to-br from-accent/20 to-accent/5">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl flex items-center text-accent">
                    <CheckCircle className="mr-2 h-6 w-6" /> Your Estimated Results
                  </CardTitle>
                  <CardDescription>Based on the information you provided.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Estimated Annual Savings</h3>
                    <p className="text-3xl font-bold text-accent">
                      ${results.annualSavings.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Estimated ROI Percentage</h3>
                    <p className="text-3xl font-bold text-accent">
                      {results.roiPercentage.toFixed(2)}%
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Efficiency Improvement</h3>
                    <p className="text-foreground">{results.efficiencyImprovementDescription}</p>
                  </div>
                </CardContent>
                <CardFooter>
                    <p className="text-xs text-muted-foreground">These are estimates. For a detailed analysis, please contact our sales team.</p>
                </CardFooter>
              </Card>
            )}
            {!isLoading && !results && !error && (
                <Card className="flex flex-col items-center justify-center min-h-[300px] text-center glass-card">
                    <TrendingUp className="h-16 w-16 text-muted-foreground mb-4" />
                    <p className="text-lg text-muted-foreground">Your potential savings will appear here.</p>
                    <p className="text-sm text-muted-foreground mt-1">Fill the form to get started.</p>
                </Card>
            )}
          </AnimatedScrollWrapper>
        </div>
      </div>
    </section>
  );
};

export default ROIEstimatorSection;
