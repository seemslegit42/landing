
import type { Metadata, NextPage, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { blogPosts, type BlogPost } from '@/data/blog';
import { CalendarDays, Tag, ArrowLeft } from 'lucide-react';
import AnimatedScrollWrapper from '@/components/common/AnimatedScrollWrapper';

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata(
  { params }: BlogPostPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found | nexOS Blog',
      description: 'The blog post you are looking for does not exist.',
    }
  }

  return {
    title: `${post.title} | nexOS Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  }
}


const BlogPostPage: NextPage<BlogPostPageProps> = ({ params }) => {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <article className="py-16 md:py-24 bg-gradient-to-b from-background to-primary/5">
          <div className="container mx-auto px-4 md:px-8 max-w-4xl">
            <AnimatedScrollWrapper>
              <div className="mb-8">
                <Link href="/blog" passHref>
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog
                  </Button>
                </Link>
              </div>

              <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
                {post.title}
              </h1>
              <div className="flex items-center text-sm text-muted-foreground mb-6 md:mb-8 space-x-4">
                <div className="flex items-center">
                  <CalendarDays className="h-4 w-4 mr-1.5" /> {post.date}
                </div>
                <div className="flex items-center">
                  <Tag className="h-4 w-4 mr-1.5" /> {post.category}
                </div>
              </div>
            </AnimatedScrollWrapper>

            <AnimatedScrollWrapper delay="delay-100">
              <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg mb-8 md:mb-12">
                <Image
                  src={post.image}
                  alt={post.title}
                  layout="fill"
                  objectFit="cover"
                  className="bg-muted"
                  data-ai-hint={post.aiHint}
                  priority
                />
              </div>
            </AnimatedScrollWrapper>

            <AnimatedScrollWrapper delay="delay-200">
              <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground text-opacity-90">
                {/* Use post.content if available, otherwise fall back to excerpt */}
                <p className="lead text-xl mb-6">{post.excerpt}</p>
                {post.content ? (
                  post.content.split('\\n\\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))
                ) : (
                  <p>Detailed content for this post is not yet available. Check back soon!</p>
                )}
              </div>
            </AnimatedScrollWrapper>

             <AnimatedScrollWrapper delay="delay-300" className="mt-12 text-center">
                <Link href="/blog" passHref>
                  <Button variant="default" size="lg">
                    Explore More Articles
                  </Button>
                </Link>
              </AnimatedScrollWrapper>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPostPage;

