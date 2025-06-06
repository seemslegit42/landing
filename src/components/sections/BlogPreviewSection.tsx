import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Tag } from 'lucide-react';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

const blogPosts = [
  {
    id: "1",
    title: "The Future of Digital Transformation: Trends to Watch",
    slug: "future-digital-transformation",
    date: "October 26, 2023",
    category: "Digital Transformation",
    excerpt: "Explore the key trends shaping the future of digital transformation and how nexOS is leading the charge in innovation.",
    image: "https://placehold.co/600x400.png",
    aiHint: "futuristic city technology",
  },
  {
    id: "2",
    title: "nexOS Product Update: Enhanced AI Capabilities",
    slug: "nexos-product-update-ai",
    date: "November 5, 2023",
    category: "Product Updates",
    excerpt: "Discover the latest enhancements to nexOS, including more powerful AI tools for deeper insights and automation.",
    image: "https://placehold.co/600x400.png",
    aiHint: "artificial intelligence network",
  },
  {
    id: "3",
    title: "Maximizing ROI with nexOS: A Customer Success Story",
    slug: "maximizing-roi-nexos",
    date: "November 12, 2023",
    category: "Case Studies",
    excerpt: "Read how one of our clients leveraged nexOS to achieve a 200% ROI in just six months. Real results, real impact.",
    image: "https://placehold.co/600x400.png",
    aiHint: "business success graph",
  },
];

const BlogPreviewSection: FC = () => {
  return (
    <section id="blog" className="bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4 md:px-8">
        <AnimatedScrollWrapper>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-4">
            Latest Insights from <span className="text-primary">nexOS</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
            Stay updated with the latest news, trends in digital transformation, and product announcements from the nexOS team.
          </p>
        </AnimatedScrollWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post, index) => (
            <AnimatedScrollWrapper key={post.id} delay={`delay-${index * 100}`}>
              <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow duration-300 glass-card">
                <Link href={`/blog/${post.slug}`} passHref>
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={600}
                    height={300}
                    className="w-full h-48 object-cover cursor-pointer"
                    data-ai-hint={post.aiHint}
                  />
                </Link>
                <CardHeader className="pb-3">
                  <div className="flex items-center text-xs text-muted-foreground mb-1">
                    <CalendarDays className="h-4 w-4 mr-1.5" /> {post.date}
                    <span className="mx-1.5">|</span>
                    <Tag className="h-4 w-4 mr-1.5" /> {post.category}
                  </div>
                  <Link href={`/blog/${post.slug}`} passHref>
                    <CardTitle className="font-headline text-xl cursor-pointer hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </Link>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardContent>
                <CardFooter>
                  <Link href={`/blog/${post.slug}`} passHref>
                    <Button variant="link" className="text-primary p-0">
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </AnimatedScrollWrapper>
          ))}
        </div>
        <AnimatedScrollWrapper className="text-center mt-12">
           <Link href="/blog" passHref>
            <Button variant="outline" size="lg">
                View All Posts
            </Button>
           </Link>
        </AnimatedScrollWrapper>
      </div>
    </section>
  );
};

export default BlogPreviewSection;
