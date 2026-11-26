"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.16, 1, 0.3, 1] as const;

/** Blago pojavljivanje pri skrolu. */
export function Reveal({ children, delay = 0, y = 28, className, ...rest }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Naslov koji se otkriva red po red (svaki red maskiran). */
export function SplitLines({ lines, className, id, delay = 0, as: Tag = "h2" }: { lines: ReactNode[]; className?: string; id?: string; delay?: number; as?: "h1" | "h2" }) {
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mt-[0.18em] block overflow-hidden pt-[0.18em] pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.05, ease, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.28em] ${className}`}>
      <span aria-hidden className="h-px w-8 bg-current opacity-60" />
      {children}
    </p>
  );
}

type BtnProps = { children: ReactNode; variant?: "solid" | "ghost" | "light"; className?: string; href: string };

/** Dugme sa "kliznim" popunjavanjem na hover. */
export function Button({ children, variant = "solid", className = "", href }: BtnProps) {
  const styles = {
    solid: "bg-tomato text-paper before:bg-ink",
    ghost: "border border-current text-current before:bg-current hover:text-cream",
    light: "bg-paper text-ink before:bg-tomato hover:text-paper",
  }[variant];
  const cls = `group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 text-[0.8rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-[cubic-bezier(.16,1,.3,1)] hover:before:scale-y-100 ${styles} ${className}`;
  const inner = (
    <>
      <span className="relative">{children}</span>
      <span aria-hidden className="relative transition-transform duration-500 group-hover:translate-x-1">→</span>
    </>
  );
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  );
}
