'use client';

import { useState, useEffect } from 'react';
import type { Section } from '@/lib/types';
import { useScrollSpy } from '@/hooks/use-scroll-spy';

import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { AboutSection } from '@/components/sections/about';
import { HistorySection } from '@/components/sections/history';
import { ShowcaseSection } from '@/components/sections/showcase';
import { InterestsSection } from '@/components/sections/interests';
import { KeywordsSection } from '@/components/sections/keywords';

import { User, Briefcase, Star, Heart, Lightbulb, Code } from 'lucide-react';

const sections: Section[] = [
  { id: 'about', label: 'About', icon: User },
  { id: 'history', label: 'History', icon: Briefcase },
  { id: 'showcase', label: 'Showcase', icon: Star },
  { id: 'interests', label: 'Interests', icon: Heart },
  { id: 'keywords', label: 'Keywords', icon: Lightbulb },
];
const sectionIds = sections.map((s) => s.id);

export default function PortfolioPage() {
  const activeSection = useScrollSpy(sectionIds, {
    rootMargin: '0% 0% -80% 0%',
  });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header sections={sections} activeSection={activeSection} />
      <main className="flex-1">
        <AboutSection id="about" />
        <HistorySection id="history" />
        <ShowcaseSection id="showcase" />
        <InterestsSection id="interests" />
        <KeywordsSection id="keywords" />
      </main>
      <BottomNav sections={sections} activeSection={activeSection} />
    </div>
  );
}
