import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';
import { Zap, TrendingUp, ShieldCheck } from 'lucide-react';

const HeroSection: FC = () => {
  return (
    <section id="hero" className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center bg-gradient-to-br from-background via-background to-primary/10">
      <div className="absolute inset-0 opacity-5">
        {/* Subtle background pattern or image if desired */}
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <AnimatedScrollWrapper className="space-y-6 text-center md:text-left">
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Transform Your Future with <span className="text-primary">nexOS</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
              Unlock unprecedented cost savings, ROI, and efficiencies. nexOS is the cutting-edge platform designed to revolutionize your digital transformation journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="#demo" passHref>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                  Request a Demo
                </Button>
              </Link>
              <Link href="#features" passHref>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>
          </AnimatedScrollWrapper>
          
          <AnimatedScrollWrapper className="hidden md:block" delay="delay-200">
            <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl overflow-hidden glass-card">
              <CardContent className="p-0">
                <Image
                  src="https://placehold.co/800x600.png"
                  alt="nexOS Platform Showcase"
                  width={800}
                  height={600}
                  className="object-cover"
                  data-ai-hint="futuristic technology interface"
                  priority
                />
              </CardContent>
            </Card>
          </AnimatedScrollWrapper>
        </div>
        <AnimatedScrollWrapper className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8" delay="delay-400">
            {[
              { icon: <Zap className="h-6 w-6 text-primary" />, title: "Boost Efficiency", description: "Streamline workflows and automate processes." },
              { icon: <TrendingUp className="h-6 w-6 text-primary" />, title: "Maximize ROI", description: "Achieve significant returns on your investment." },
              { icon: <ShieldCheck className="h-6 w-6 text-primary" />, title: "Secure & Reliable", description: "Enterprise-grade security and uptime." },
            ].map((item, index) => (
              <Card key={index} className="bg-card/70 backdrop-blur-sm border-border/50 p-6 text-center glass-card">
                <div className="flex justify-center mb-3">{item.icon}</div>
                <h3 className="font-headline text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </AnimatedScrollWrapper>
      </div>
    </section>
  );
};

export default HeroSection;
