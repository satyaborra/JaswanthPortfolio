'use client';

import type { Section } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Code } from 'lucide-react';

interface HeaderProps {
  sections: Section[];
  activeSection?: string;
}

export function Header({ sections, activeSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Code className="h-6 w-6" />
            <span>Satya Portfolio</span>
          </a>
          <nav className="hidden md:flex md:space-x-8">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={cn(
                  'text-sm font-medium transition-colors',
                  activeSection === section.id
                    ? 'text-primary'
                    : 'text-foreground/60 hover:text-foreground/80'
                )}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
