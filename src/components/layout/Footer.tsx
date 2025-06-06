import type { FC } from 'react';
import Link from 'next/link';
import Logo from '@/components/common/Logo';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer: FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container mx-auto max-w-screen-2xl px-4 py-8 md:px-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div>
            <Logo className="text-primary mb-2" />
            <p className="text-sm text-muted-foreground">
              Revolutionizing digital transformation.
            </p>
          </div>
          <div className="flex flex-col md:items-center space-y-2">
            <h4 className="font-semibold text-foreground mb-1">Quick Links</h4>
            <Link href="#features" className="text-sm text-muted-foreground hover:text-primary">Features</Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-primary">Pricing</Link>
            <Link href="#contact-sales" className="text-sm text-muted-foreground hover:text-primary">Contact</Link>
          </div>
          <div className="flex flex-col md:items-end">
            <h4 className="font-semibold text-foreground mb-2">Connect With Us</h4>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Github" className="text-muted-foreground hover:text-primary">
                <Github size={20} />
              </Link>
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary">
                <Twitter size={20} />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          &copy; {currentYear} nexOS. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
