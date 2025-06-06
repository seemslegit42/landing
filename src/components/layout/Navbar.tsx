"use client";

import type { FC } from 'react';
import Link from 'next/link';
import Logo from '@/components/common/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, BriefcaseBusiness } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#roi-estimator', label: 'ROI Estimator' },
  { href: '#social-proof', label: 'Testimonials' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#blog', label: 'Blog' },
  { href: '#demo', label: 'Demo' },
];

const Navbar: FC = () => {
  const isMobile = useIsMobile();

  const NavMenu = () => (
    <>
      {navLinks.map((link) => (
        <Link key={link.href} href={link.href} passHref>
          <Button variant="ghost" className="text-foreground hover:text-primary transition-colors">
            {link.label}
          </Button>
        </Link>
      ))}
      <Link href="#contact-sales" passHref>
        <Button variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <BriefcaseBusiness className="mr-2 h-4 w-4" /> Contact Sales
        </Button>
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 md:px-8">
        <Link href="/" passHref>
          <Logo className="text-primary cursor-pointer" />
        </Link>
        {isMobile ? (
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
              <nav className="flex flex-col space-y-4 mt-8">
                <NavMenu />
              </nav>
            </SheetContent>
          </Sheet>
        ) : (
          <nav className="hidden md:flex items-center space-x-2 lg:space-x-4">
            <NavMenu />
          </nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
