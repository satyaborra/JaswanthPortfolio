import { SectionWrapper } from '@/components/section-wrapper';
import { KeywordSuggester } from '@/components/keyword-suggester';

export function KeywordsSection(props: { id: string }) {
  return (
    <SectionWrapper id={props.id}>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Resume Keyword Optimizer</h2>
        <p className="max-w-3xl mx-auto text-muted-foreground mb-12">
          Paste the content of your resume below to get AI-powered suggestions for relevant keywords. This can help improve your resume's visibility to recruiters and applicant tracking systems (ATS).
        </p>
      </div>
      <KeywordSuggester />
    </SectionWrapper>
  );
}
