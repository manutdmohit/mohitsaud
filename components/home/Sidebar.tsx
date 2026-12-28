'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, Search } from 'lucide-react';
import { ModeToggle } from '@/components/mode-toggle';
import { siteConfig } from '@/lib/site-data';
import { cn } from '@/lib/utils';

export const sections = [
  { id: 'about', name: 'About' },
  { id: 'work', name: 'Work' },
  { id: 'experience', name: 'Experience' },
  { id: 'skills', name: 'Skills' },
  { id: 'contact', name: 'Contact' },
] as const;

export function openCommandPalette() {
  window.dispatchEvent(new Event('open-command-palette'));
}

export default function Sidebar() {
  const [active, setActive] = useState<string>('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <p className="inline-flex items-center gap-2.5 text-sm font-medium">
          <span className="h-2.5 w-2.5 rounded-sm bg-[hsl(var(--marigold))]" aria-hidden />
          Open to remote Next.js and MERN stack roles
        </p>
        <h1 className="mt-5 font-display font-bold text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.92] tracking-[-0.05em]">
          <Link href="/">{siteConfig.name}</Link>
        </h1>
        <p className="mt-4 text-xl font-medium">Full-stack developer, Next.js and Node.js</p>
        <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted-foreground">
          I build booking flows, payments, dashboards and fast websites for teams in Australia and
          Nepal.
        </p>

        <nav className="mt-14 hidden lg:block" aria-label="Sections">
          <ul className="space-y-1">
            {sections.map(({ id, name }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="group flex min-h-10 items-center gap-4"
                >
                  <span
                    className={cn(
                      'h-px transition-all duration-200 motion-reduce:transition-none',
                      active === id
                        ? 'w-16 bg-foreground'
                        : 'w-8 bg-muted-foreground/60 group-hover:w-16 group-hover:bg-foreground'
                    )}
                    aria-hidden
                  />
                  <span
                    className={cn(
                      'text-sm font-medium transition-colors',
                      active === id ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'
                    )}
                  >
                    {name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={openCommandPalette}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
        >
          <Github className="h-5 w-5" />
        </Link>
        <Link
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
        >
          <Linkedin className="h-5 w-5" />
        </Link>
        <Link
          href={`mailto:${siteConfig.email}`}
          aria-label="Email"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
        >
          <Mail className="h-5 w-5" />
        </Link>
        <ModeToggle />
      </div>
    </header>
  );
}
