'use server';

import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import Contact from '@/models/Contact';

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
    await dbConnect();

    const { firstName, lastName, email, message } = validatedFields.data;
    const name = `${firstName} ${lastName}`.trim();

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();

    return { status: 'success', message: 'Your message has been sent successfully!' };

  } catch (error) {
    console.error('Contact Form Submission Error:', error);
    return { status: 'error', message: 'An unexpected error occurred. Please try again later.' };
  }
}
