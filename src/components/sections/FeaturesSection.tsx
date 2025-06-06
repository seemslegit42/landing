import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { BarChart, Cpu, DollarSign, Users, Settings, Zap, Maximize } from 'lucide-react';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const features = [
  {
    icon: <Zap className="h-10 w-10 text-primary mb-4" />,
    title: "Rapid Deployment",
    description: "Get up and running in minutes with our streamlined onboarding process.",
    image: "https://placehold.co/600x400.png",
    aiHint: "server deployment",
  },
  {
    icon: <Cpu className="h-10 w-10 text-primary mb-4" />,
    title: "AI-Powered Insights",
    description: "Leverage cutting-edge AI to gain actionable insights from your data.",
    image: "https://placehold.co/600x400.png",
    aiHint: "artificial intelligence brain",
  },
  {
    icon: <DollarSign className="h-10 w-10 text-primary mb-4" />,
    title: "Cost Optimization",
    description: "Significantly reduce operational costs with intelligent resource management.",
    image: "https://placehold.co/600x400.png",
    aiHint: "financial savings",
  },
  {
    icon: <Maximize className="h-10 w-10 text-primary mb-4" />,
    title: "Scalable Architecture",
    description: "Scale your operations seamlessly as your business grows, without limits.",
    image: "https://placehold.co/600x400.png",
    aiHint: "cloud infrastructure",
  },
  {
    icon: <Settings className="h-10 w-10 text-primary mb-4" />,
    title: "Seamless Integration",
    description: "Connect nexOS with your existing tools and workflows effortlessly.",
    image: "https://placehold.co/600x400.png",
    aiHint: "connected gears",
  },
  {
    icon: <Users className="h-10 w-10 text-primary mb-4" />,
    title: "Collaborative Workspace",
    description: "Enhance team productivity with shared environments and real-time collaboration.",
    image: "https://placehold.co/600x400.png",
    aiHint: "team collaboration",
  },
];

const FeaturesSection: FC = () => {
  return (
    <section id="features" className="bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Core Capabilities of <span className="text-primary">nexOS</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Discover how nexOS empowers your business with a suite of powerful features designed for growth, innovation, and efficiency.
          </p>
        </AnimatedScrollWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <AnimatedScrollWrapper key={index} delay={`delay-${index * 100}`}>
              <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 glass-card">
                <CardHeader className="items-center text-center">
                  {feature.icon}
                  <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={600}
                    height={400}
                    className="rounded-md mb-4 aspect-video object-cover"
                    data-ai-hint={feature.aiHint}
                  />
                  <CardDescription className="text-base text-muted-foreground">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
