'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

export default function WelcomePage() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <motion.div
          className="absolute inset-0 z-[-1] bg-[radial-gradient(circle_at_50%_50%,_rgba(128,0,128,0.2),_rgba(0,0,0,0)_70%)]"
          animate={{
            transform: [
              'translate(0px, 0px) scale(1)',
              'translate(20px, -20px) scale(1.1)',
              'translate(-20px, 20px) scale(0.9)',
              'translate(0px, 0px) scale(1)',
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute inset-0 z-[-2] bg-[radial-gradient(circle_at_20%_80%,_rgba(75,0,130,0.15),_rgba(0,0,0,0)_60%)]"
          animate={{
            transform: [
              'translate(0, 0) scale(1)',
              'translate(-30px, 10px) scale(1.2)',
              'translate(30px, -10px) scale(0.8)',
              'translate(0, 0) scale(1)',
            ],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 5,
          }}
        />
      </div>

      <motion.div
        className="z-10 flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-5xl font-bold text-transparent sm:text-7xl md:text-8xl font-headline"
        >
          Jaswanth Satya
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-xl text-lg text-foreground/70 sm:text-xl"
        >
          A Full-Stack Developer Crafting Digital Excellence
        </motion.p>
        <motion.div variants={itemVariants}>
          <Button
            size="lg"
            className="mt-8 rounded-full px-8 py-6 text-lg font-semibold"
            onClick={() => router.push('/portfolio')}
          >
            Explore My Work
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
