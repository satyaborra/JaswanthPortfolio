import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {}

export function SectionWrapper({ className, children, ...props }: SectionWrapperProps) {
  return (
    <section
      className={cn("w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24", className)}
      {...props}
    >
      {children}
    </section>
  );
}
