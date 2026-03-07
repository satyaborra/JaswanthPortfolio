'use client';

import type { Section } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Code } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

interface HeaderProps {
  sections: Section[];
  activeSection?: string;
}

export function Header({ sections, activeSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="/portfolio" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Code className="h-6 w-6" />
            <span>Jaswanth satya</span>
          </a>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex md:space-x-8">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={cn(
                    'text-sm font-medium transition-colors relative',
                    activeSection === section.id
                      ? 'text-primary'
                      : 'text-foreground/60 hover:text-primary/80',
                    'after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:bg-primary after:transition-transform after:duration-300',
                    activeSection === section.id ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  )}
                >
                  {section.label}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
