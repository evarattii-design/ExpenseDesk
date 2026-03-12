"use client";

import { motion, type MotionProps } from "framer-motion";
import { cn } from "@/components/utils/cn";

type FadeInProps = MotionProps & {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function FadeIn({
  children,
  className,
  delay = 0,
  ...props
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98], delay }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

