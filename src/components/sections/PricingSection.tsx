import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const pricingPlans = [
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
    cta: "Get Started",
    popular: false,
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
    cta: "Choose Pro",
    popular: true,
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
    cta: "Contact Sales",
    popular: false,
  },
];

const PricingSection: FC = () => {
  return (
    <section id="pricing" className="bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Flexible Pricing for Every Need
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Choose the nexOS plan that's right for you. All plans come with our commitment to innovation and customer success.
          </p>
        </AnimatedScrollWrapper>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <AnimatedScrollWrapper key={plan.name} delay={`delay-${index * 100}`} className="flex">
              <Card className={`w-full flex flex-col shadow-lg ${plan.popular ? 'border-primary border-2 relative glass-card' : 'glass-card'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold rounded-full shadow-md">
                    POPULAR
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="font-headline text-2xl text-primary">{plan.name}</CardTitle>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.frequency && <span className="text-muted-foreground ml-1">{plan.frequency}</span>}
                  </div>
                  <CardDescription className="min-h-[40px]">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-3">
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href={plan.cta === "Contact Sales" ? "#contact-sales" : "#"} passHref className="w-full">
                    <Button className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-accent hover:bg-accent/90 text-accent-foreground'}`}>
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
        <AnimatedScrollWrapper className="text-center mt-12">
          <p className="text-muted-foreground">
            Need a custom solution or have more questions?
          </p>
          <Link href="#contact-sales" passHref>
            <Button variant="link" className="text-primary text-lg">
              <HelpCircle className="mr-2 h-5 w-5" /> Contact our sales team
            </Button>
          </Link>
        </AnimatedScrollWrapper>
      </div>
    </section>
  );
};

export default PricingSection;
