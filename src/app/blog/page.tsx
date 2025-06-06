
import type { NextPage } from 'next';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, CalendarDays, Tag } from 'lucide-react';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';
import { blogPosts, type BlogPost } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog | nexOS',
  description: 'Latest insights, news, and articles from nexOS.',
};

const BlogPage: NextPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <section id="blog-listing" className="py-16 md:py-24 bg-gradient-to-b from-background to-primary/5">
          <div className="container mx-auto px-4 md:px-8">
            <AnimatedScrollWrapper>
              <h1 className="font-headline text-4xl md:text-5xl font-bold text-center mb-6">
                nexOS <span className="text-primary">Blog</span>
              </h1>
              <p className="text-lg text-muted-foreground text-center mb-12 md:mb-16 max-w-2xl mx-auto">
                Stay informed with our latest articles on digital transformation, AI, product updates, and industry insights.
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
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPage;
