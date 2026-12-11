import { motion } from "motion/react";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function AnimatedSection({ children, delay = 0, className = "" }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}        // Initial state: transparent + shifted down 30px
      whileInView={{ opacity: 1, y: 0 }}     // Animation target when entering viewport
      viewport={{ once: true, amount: 0.2 }} // Trigger when 20% of the element is visible, only once
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}