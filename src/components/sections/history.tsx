import { SectionWrapper } from '@/components/section-wrapper';
import { experienceData, educationData } from '@/lib/data';
import { Briefcase, GraduationCap } from 'lucide-react';

export function HistorySection(props: { id: string }) {
  return (
    <SectionWrapper id={props.id} className="bg-secondary/20">
      <h2 className="text-3xl font-bold text-center text-primary mb-12 font-headline">My Journey</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h3 className="flex items-center gap-3 text-2xl font-semibold mb-8">
            <Briefcase className="h-7 w-7 text-primary" />
            Work Experience
          </h3>
          <div className="relative flex flex-col gap-8 border-l-2 border-primary/20 pl-6 after:absolute after:bg-primary after:h-4 after:w-1 after:-left-[1.5px]">
            {experienceData.map((item, index) => (
              <div key={index} className="relative p-4 rounded-lg transition-all duration-300 hover:bg-background/10 hover:shadow-md">
                <div className="absolute -left-[31px] top-5 h-4 w-4 rounded-full bg-primary border-4 border-secondary/20"></div>
                <p className="text-sm text-muted-foreground">{item.date}</p>
                <h4 className="font-semibold text-lg mt-1">{item.role}</h4>
                <p className="text-base text-primary/90">{item.company}</p>
                <p className="mt-2 text-sm text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="flex items-center gap-3 text-2xl font-semibold mb-8">
            <GraduationCap className="h-7 w-7 text-primary" />
            Education
          </h3>
          <div className="relative flex flex-col gap-8 border-l-2 border-primary/20 pl-6 after:absolute after:bg-primary after:h-4 after:w-1 after:-left-[1.5px]">
            {educationData.map((item, index) => (
              <div key={index} className="relative p-4 rounded-lg transition-all duration-300 hover:bg-background/10 hover:shadow-md">
                 <div className="absolute -left-[31px] top-5 h-4 w-4 rounded-full bg-primary border-4 border-secondary/20"></div>
                <p className="text-sm text-muted-foreground">{item.date}</p>
                <h4 className="font-semibold text-lg mt-1">{item.degree}</h4>
                <p className="text-base text-primary/90">{item.institution}</p>
                <p className="mt-2 text-sm text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
