'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SectionWrapper } from '@/components/section-wrapper';
import { projectsData, awardsData, certificationsData } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';

export function ShowcaseSection(props: { id: string }) {
  const [filter, setFilter] = useState('All');
  const tags = ['All', ...Array.from(new Set(projectsData.flatMap(p => p.tags)))];

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => p.tags.includes(filter));

  return (
    <SectionWrapper id={props.id}>
      <h2 className="text-3xl font-bold text-center text-primary mb-12 font-headline">Showcase</h2>
      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="awards">Awards</TabsTrigger>
          <TabsTrigger value="certifications">Certs</TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-10">
          <div className="flex justify-center flex-wrap gap-2 mb-8">
            {tags.map(tag => (
              <Button
                key={tag}
                variant={filter === tag ? 'default' : 'secondary'}
                onClick={() => setFilter(tag)}
                className="rounded-full"
              >
                {tag}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden group bg-secondary/20 border-primary/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    data-ai-hint={project.imageHint}
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{project.description}</CardDescription>
                  <div className="flex gap-4 mt-4">
                    {project.githubUrl && <Button asChild variant="ghost" size="sm"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="mr-2 h-4 w-4"/> GitHub</a></Button>}
                    {project.liveUrl && <Button asChild variant="ghost" size="sm"><a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4"/> Live Demo</a></Button>}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="awards" className="mt-10">
            <div className="space-y-6 max-w-2xl mx-auto">
                {awardsData.map((award, index) => (
                    <Card key={index} className="bg-secondary/20 border-primary/20 transition-all duration-300 hover:shadow-md hover:bg-secondary/30 hover:-translate-y-1">
                        <CardHeader>
                            <CardTitle>{award.name}</CardTitle>
                            <CardDescription>{award.issuer} - {award.date}</CardDescription>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="certifications" className="mt-10">
            <div className="space-y-6 max-w-2xl mx-auto">
                {certificationsData.map((cert, index) => (
                     <Card key={index} className="bg-secondary/20 border-primary/20 transition-all duration-300 hover:shadow-md hover:bg-secondary/30 hover:-translate-y-1">
                        <CardHeader>
                            <CardTitle>{cert.name}</CardTitle>
                            <CardDescription>{cert.issuer} - {cert.date}</CardDescription>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </SectionWrapper>
  );
}
