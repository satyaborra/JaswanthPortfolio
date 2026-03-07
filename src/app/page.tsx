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
      <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute left-0 top-0 z-[-2] h-screen w-screen bg-background bg-[radial-gradient(100%_50%_at_50%_0%,rgba(128,0,128,0.1)_0,rgba(128,0,128,0)_50%,rgba(128,0,128,0)_100%)]"></div>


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
