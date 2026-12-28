'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/lib/site-data';
import { easeOut } from '@/lib/motion';

const HOME_ZONE = 'Asia/Kathmandu';

function formatTime(date: Date, timeZone?: string) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone,
  }).format(date);
}

// Nepal runs on UTC+5:45, so the "how far apart are we" line is useful
// to a remote team and a little unusual.
function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  const [sameZone, setSameZone] = useState(false);

  useEffect(() => {
    setNow(new Date());
    setSameZone(Intl.DateTimeFormat().resolvedOptions().timeZone === HOME_ZONE);
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className="font-display text-2xl sm:text-3xl leading-snug tracking-tight max-w-3xl" aria-live="off">
      {now ? (
        <>
          It&apos;s{' '}
          <span className="tabular-nums underline decoration-[hsl(var(--marigold))] decoration-4 underline-offset-[0.18em]">
            {formatTime(now, HOME_ZONE)}
          </span>{' '}
          in Tikapur, Nepal, where clocks run at UTC+5:45.{' '}
          <span className="text-muted-foreground">
            {sameZone ? 'Same time as you.' : `It's ${formatTime(now)} where you are.`}
          </span>
        </>
      ) : (
        <>I work from Tikapur, Nepal, where clocks run at UTC+5:45.</>
      )}
    </p>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const item = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: easeOut },
        };

  return (
    <section id="home" className="pt-32 sm:pt-40 pb-20 sm:pb-28">
      <div className="wrap">
        <motion.p {...item(0)} className="inline-flex items-center gap-2.5 text-base font-medium">
          <span className="h-3 w-3 rounded-sm bg-[hsl(var(--marigold))]" aria-hidden />
          Open to remote Next.js and MERN stack roles
        </motion.p>

        <motion.h1
          {...item(0.08)}
          className="mt-6 font-display font-bold text-[clamp(3.5rem,11vw,9rem)] leading-[0.9] tracking-[-0.05em]"
        >
          Mohit Saud
        </motion.h1>

        <motion.p
          {...item(0.16)}
          className="mt-8 measure text-xl sm:text-2xl leading-relaxed text-muted-foreground"
        >
          I build web apps with Next.js, React and Node.js. Since 2023 I&apos;ve worked remotely
          for clients in Australia and Nepal on booking and payment flows, admin dashboards,
          REST APIs and fast websites.
        </motion.p>

        <motion.div {...item(0.24)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/#work"
            className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            See my work
          </Link>
          <Link
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-12 items-center rounded-full border border-foreground/25 px-6 font-medium hover:border-foreground transition-colors"
          >
            Email me
          </Link>
          <span className="flex flex-wrap gap-x-5 gap-y-2 text-base">
            <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </Link>
            <Link href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </Link>
            <Link href={siteConfig.resume} download className="text-link">
              Download CV
            </Link>
          </span>
        </motion.div>

        <motion.div {...item(0.4)} className="mt-16 sm:mt-24 pt-8 border-t border-border">
          <LocalTime />
        </motion.div>
      </div>
    </section>
  );
}
