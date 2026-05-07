"use client"

import { motion } from "framer-motion"

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'staggerContainer' | 'staggerItem';
  className?: string;
  delay?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  variant = 'fadeUp',
  className = '',
  delay = 0,
  once = false,
}: ScrollRevealProps) {
  
  // Premium, soft, stable animation configurations
  // No bounce, no floating, no heavy slide, very small upward settle (y: 10)
  const variants: any = {
    fadeUp: {
      hidden: { opacity: 0, y: 15 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay } }
    },
    fadeLeft: {
      hidden: { opacity: 0, x: -40 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay } }
    },
    fadeRight: {
      hidden: { opacity: 0, x: 40 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay } }
    },
    staggerContainer: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.15,
          delayChildren: delay || 0.1,
        }
      }
    },
    staggerItem: {
      hidden: { opacity: 0, y: 10 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } }
    }
  }

  return (
    <motion.div
      variants={variants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: once, margin: "-100px" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
