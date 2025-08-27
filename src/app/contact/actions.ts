'use server';

import { z } from 'zod';

const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required.'),
  lastName: z.string().min(1, 'Last name is required.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters long.'),
});

export type FormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    const errorMessages = Object.values(validatedFields.error.flatten().fieldErrors).flat().join(' ');
    return {
      status: 'error',
      message: errorMessages || 'Invalid input.',
    };
  }

  try {
    // In a real application, you would handle the form submission here,
    // for example, by sending an email or saving the data to a database.
    console.log('Form data submitted:', validatedFields.data);
    
    // We'll simulate a successful submission for now.
    return { status: 'success', message: 'Your message has been sent successfully!' };

  } catch (error) {
    console.error('Contact Form Submission Error:', error);
    return { status: 'error', message: 'An unexpected error occurred. Please try again later.' };
  }
}
