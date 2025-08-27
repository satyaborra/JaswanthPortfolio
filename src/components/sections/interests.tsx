import { SectionWrapper } from '@/components/section-wrapper';
import { interestsData } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function InterestsSection(props: { id: string }) {
  return (
    <SectionWrapper id={props.id} className="bg-secondary/50">
      <h2 className="text-3xl font-bold text-center text-primary mb-12 font-headline">Beyond the Code</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {interestsData.map((interest, index) => {
          const Icon = interest.icon;
          return (
            <Card key={index} className="text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="p-4 bg-accent/20 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>{interest.name}</CardTitle>
              </CardHeader>
              <CardDescription className="px-6 pb-6">
                {interest.description}
              </CardDescription>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
