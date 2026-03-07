'use client';

import type { Section } from '@/lib/types';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  sections: Section[];
  activeSection?: string;
}

export function BottomNav({ sections, activeSection }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-background/95 backdrop-blur-sm border-t border-primary/20 md:hidden">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full gap-1 text-xs transition-colors',
                activeSection === section.id
                  ? 'text-primary'
                  : 'text-foreground/60 hover:text-primary/80'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{section.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
