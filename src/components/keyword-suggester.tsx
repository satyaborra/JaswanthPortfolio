'use client';

import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getKeywordSuggestions, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Loader2, Lightbulb, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';


const initialState: FormState = {
  status: 'idle',
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Lightbulb className="mr-2 h-4 w-4" />}
      {pending ? 'Analyzing...' : 'Get Suggestions'}
    </Button>
  );
}

export function KeywordSuggester() {
  const [state, formAction] = useActionState(getKeywordSuggestions, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'error') {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      })
    }
  }, [state, toast]);


  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Resume Content</CardTitle>
          <CardDescription>
            Enter your resume text to generate keyword suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            name="resume"
            placeholder="Paste your resume content here... (at least 100 characters)"
            rows={10}
            required
            className="text-sm"
          />
        </CardContent>
        <CardFooter className="flex justify-end">
          <SubmitButton />
        </CardFooter>
      </form>

      {state.status === 'success' && state.keywords && (
         <CardContent>
            <Alert>
              <Lightbulb className="h-4 w-4" />
              <AlertTitle>Suggested Keywords</AlertTitle>
              <AlertDescription className="mt-4 flex flex-wrap gap-2">
                {state.keywords.map((keyword, index) => (
                    <Badge key={index} variant="default" className="text-base py-1 px-3 bg-accent text-accent-foreground hover:bg-accent/90">
                        {keyword}
                    </Badge>
                ))}
              </AlertDescription>
            </Alert>
         </CardContent>
      )}
    </Card>
  );
}
