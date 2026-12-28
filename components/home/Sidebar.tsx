'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { easeOut } from '@/lib/motion';
import { Github, Linkedin, Mail, Search } from 'lucide-react';
import { siteConfig } from '@/lib/site-data';
import { openCommandPalette } from '@/components/CommandPalette';

export default function Sidebar() {
  const reduceMotion = useReducedMotion();
  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: easeOut },
        };

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start lg:w-[40%] lg:pb-16">
      <div>
        <motion.p {...enter(0)} className="inline-flex items-center gap-2.5 text-sm font-medium">
          <span className="relative flex h-2.5 w-2.5" aria-hidden>
            <span className="absolute inset-0 rounded-sm bg-[hsl(var(--marigold))] animate-ping opacity-60 motion-reduce:animate-none" />
            <span className="relative h-2.5 w-2.5 rounded-sm bg-[hsl(var(--marigold))]" />
          </span>
          Open to remote Next.js and MERN stack roles
        </motion.p>
        <motion.h1 {...enter(0.08)} className="mt-5 font-display font-bold text-[clamp(3rem,5.5vw,4.75rem)] leading-[0.92] tracking-[-0.05em]">
          <Link href="/">{siteConfig.name}</Link>
        </motion.h1>
        <motion.p {...enter(0.16)} className="mt-4 text-xl font-medium">Full-stack developer, Next.js and Node.js</motion.p>
        <motion.p {...enter(0.22)} className="mt-4 max-w-sm text-lg leading-relaxed text-muted-foreground">
          I build booking flows, payments, dashboards and fast websites for teams in Australia and
          Nepal.
        </motion.p>
      </div>

      <motion.div {...enter(0.3)} className="mt-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={openCommandPalette}
          className="inline-flex lg:hidden min-h-10 items-center gap-2 rounded-full border border-border px-4 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
        >
          <Search className="h-4 w-4" aria-hidden />
          Jump to
          <kbd className="rounded border border-border px-1.5 text-xs font-sans">Ctrl K</kbd>
        </button>
        <Link
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:-translate-y-0.5 transition motion-reduce:transform-none"
        >
          <Github className="h-5 w-5" />
        </Link>
        <Link
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:-translate-y-0.5 transition motion-reduce:transform-none"
        >
          <Linkedin className="h-5 w-5" />
        </Link>
        <Link
          href={`mailto:${siteConfig.email}`}
          aria-label="Email"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:-translate-y-0.5 transition motion-reduce:transform-none"
        >
          <Mail className="h-5 w-5" />
        </Link>
      </motion.div>
    </aside>
  );
}
