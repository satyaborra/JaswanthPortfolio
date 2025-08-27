'use server';

import { suggestKeywords, SuggestKeywordsInput } from '@/ai/flows/suggest-keywords';
import { z } from 'zod';

const keywordSchema = z.object({
  resume: z.string().min(100, 'Resume content must be at least 100 characters long.'),
});

export type FormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  keywords?: string[];
};

export async function getKeywordSuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = keywordSchema.safeParse({
    resume: formData.get('resume'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: validatedFields.error.flatten().fieldErrors.resume?.[0] ?? 'Invalid input.',
    };
  }
  
  try {
    const input: SuggestKeywordsInput = { resumeContent: validatedFields.data.resume };
    const result = await suggestKeywords(input);

    if (result.keywords) {
      const keywordsArray = result.keywords.split(',').map(k => k.trim()).filter(Boolean);
      return { status: 'success', message: 'Keywords generated successfully.', keywords: keywordsArray };
    }
    return { status: 'error', message: 'Could not generate keywords. The result was empty. Please try again with a more detailed resume.' };
  } catch (error) {
    console.error('Keyword Suggestion Error:', error);
    return { status: 'error', message: 'An unexpected error occurred on the server. Please try again later.' };
  }
}
