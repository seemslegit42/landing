import type { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const testimonials = [
  {
    name: "Sarah L.",
    role: "CTO, Innovatech",
    avatar: "https://placehold.co/100x100.png?text=SL",
    aiHint: "professional woman",
    quote: "nexOS has fundamentally changed how we approach digital transformation. The efficiency gains and cost savings are remarkable. Our ROI was visible within the first quarter!",
    stars: 5,
  },
  {
    name: "John B.",
    role: "CEO, Future Solutions",
    avatar: "https://placehold.co/100x100.png?text=JB",
    aiHint: "business man",
    quote: "The AI-powered insights from nexOS are a game-changer. We're making smarter decisions faster, and our team collaboration has never been better. Highly recommended!",
    stars: 5,
  },
  {
    name: "Emily K.",
    role: "Head of Operations, Global Corp",
    avatar: "https://placehold.co/100x100.png?text=EK",
    aiHint: "operations manager",
    quote: "Migrating to nexOS was seamless. The platform is incredibly intuitive, and the support team is top-notch. We've seen a significant reduction in our operational overhead.",
    stars: 5,
  },
];

const caseStudies = [
    {
        title: "Innovatech Achieves 300% ROI with nexOS",
        summary: "Learn how Innovatech leveraged nexOS to streamline operations, reduce costs, and triple their return on investment within six months.",
        image: "https://placehold.co/600x400.png",
        aiHint: "business growth chart",
        link: "#"
    },
    {
        title: "Future Solutions Scales New Heights",
        summary: "Future Solutions utilized nexOS's scalable architecture to support rapid growth, enhancing their market competitiveness.",
        image: "https://placehold.co/600x400.png",
        aiHint: "mountain peak success",
        link: "#"
    }
]

const SocialProofSection: FC = () => {
  return (
    <section id="social-proof" className="bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Don't just take our word for it. See what our satisfied customers are saying about nexOS and how it's transforming their businesses.
          </p>
        </AnimatedScrollWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <AnimatedScrollWrapper key={index} delay={`delay-${index * 100}`}>
              <Card className="h-full flex flex-col shadow-lg glass-card">
                <CardHeader className="pb-4">
                  <div className="flex items-center mb-3">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={50}
                      height={50}
                      className="rounded-full mr-4"
                      data-ai-hint={testimonial.aiHint}
                    />
                    <div>
                      <CardTitle className="text-lg font-semibold">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <Quote className="h-8 w-8 text-primary/50 mb-2 transform scale-x-[-1]" />
                  <p className="text-muted-foreground italic">&ldquo;{testimonial.quote}&rdquo;</p>
                </CardContent>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>

        <AnimatedScrollWrapper>
            <h3 className="font-headline text-2xl md:text-3xl font-bold text-center mt-16 mb-4">
                Real-World Success Stories
            </h3>
            <p className="text-md text-muted-foreground text-center mb-12 max-w-xl mx-auto">
                Explore our case studies to see detailed examples of nexOS in action.
            </p>
        </AnimatedScrollWrapper>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {caseStudies.map((study, index) => (
                 <AnimatedScrollWrapper key={index} delay={`delay-${(index + testimonials.length) * 100}`}>
                    <Card className="overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 glass-card">
                        <Image
                            src={study.image}
                            alt={study.title}
                            width={600}
                            height={300} /* Adjusted for a more typical banner aspect ratio */
                            className="w-full h-48 object-cover" /* Fixed height and object-cover */
                            data-ai-hint={study.aiHint}
                        />
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">{study.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground text-sm mb-4">{study.summary}</p>
                            <a href={study.link} className="text-primary font-semibold hover:underline">
                                Read Case Study &rarr;
                            </a>
                        </CardContent>
                    </Card>
                 </AnimatedScrollWrapper>
            ))}
        </div>

      </div>
    </section>
  );
};

export default SocialProofSection;
