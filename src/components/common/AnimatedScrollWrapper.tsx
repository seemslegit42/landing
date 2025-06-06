"use client";

import type { FC, ReactNode, HTMLAttributes } from 'react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedScrollWrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  animationClass?: string;
  visibleClass?: string;
  className?: string;
  delay?: string; // e.g., "delay-200ms"
}

const AnimatedScrollWrapper: FC<AnimatedScrollWrapperProps> = ({
  children,
  animationClass = "scroll-animate",
  visibleClass = "scroll-animate-visible",
  className,
  delay,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1, // Adjust as needed, 0.1 means 10% of the element is visible
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(className, animationClass, { [visibleClass]: isVisible }, delay)}
      {...props}
    >
      {children}
    </div>
  );
};

export default AnimatedScrollWrapper;
