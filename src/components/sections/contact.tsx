'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { motion } from 'framer-motion';

import { SectionWrapper } from '@/components/section-wrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm, type FormState } from '@/app/contact/actions';
import { Loader2, Send } from 'lucide-react';


const initialState: FormState = {
  status: 'idle',
  message: '',
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
        {pending ? 'Submitting...' : 'Submit'}
      </Button>
    );
}

export function ContactSection(props: { id: string }) {
    const [state, formAction] = useActionState(submitContactForm, initialState);
    const { toast } = useToast();

    useEffect(() => {
        if (state.status === 'success') {
          toast({
            title: "Success!",
            description: state.message,
          });
        } else if (state.status === 'error') {
          toast({
            variant: "destructive",
            title: "Error",
            description: state.message,
          })
        }
      }, [state, toast]);

  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <SectionWrapper id={props.id}>
        <motion.h2 
            className="text-3xl font-bold text-center text-primary mb-2 font-headline"
            initial={{opacity: 0, y: -20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.5}}
        >
            Contact Me
        </motion.h2>
        <motion.p 
            className="text-center text-muted-foreground mb-12"
            initial={{opacity: 0, y: -20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.5, delay: 0.2}}
        >
            Connect
        </motion.p>
        <motion.div variants={formVariants}>
            <Card className="max-w-2xl mx-auto shadow-lg border-primary/20">
                <CardHeader>
                    <CardTitle>Get in touch</CardTitle>
                    <CardDescription>
                    For more information about fees and availability, drop me a line, or connect with me on social media.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="first-name">First Name *</Label>
                                <Input id="first-name" name="firstName" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="last-name">Last Name *</Label>
                                <Input id="last-name" name="lastName" required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input id="email" name="email" type="email" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message *</Label>
                            <Textarea id="message" name="message" rows={5} required />
                        </div>
                        <SubmitButton />
                    </form>
                </CardContent>
            </Card>
        </motion.div>
    </SectionWrapper>
  );
}
