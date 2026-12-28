'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { caseStudies } from '@/lib/projects';
import { siteConfig } from '@/lib/site-data';

type Command = { label: string; hint: string; run: () => void };

export function openCommandPalette() {
  window.dispatchEvent(new Event('open-command-palette'));
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setIndex(0);
  }, []);

  const commands: Command[] = useMemo(() => {
    const go = (hash: string) => () => router.push(`/#${hash}`);
    return [
      { label: 'About', hint: 'Section', run: go('about') },
      { label: 'Selected work', hint: 'Section', run: go('work') },
      { label: 'Experience', hint: 'Section', run: go('experience') },
      { label: 'Skills', hint: 'Section', run: go('skills') },
      { label: 'Contact', hint: 'Section', run: go('contact') },
      ...caseStudies.flatMap((study) =>
        study.liveUrl
          ? [{ label: `Open ${study.name}`, hint: 'Live site', run: () => window.open(study.liveUrl, '_blank', 'noopener') }]
          : []
      ),
      {
        label: 'Copy email address',
        hint: siteConfig.email,
        run: () => void navigator.clipboard?.writeText(siteConfig.email),
      },
      { label: 'Download CV', hint: 'PDF', run: () => window.open(siteConfig.resume, '_blank') },
      { label: 'Open GitHub', hint: 'Link', run: () => window.open(siteConfig.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', hint: 'Link', run: () => window.open(siteConfig.linkedin, '_blank', 'noopener') },
      {
        label: resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        hint: 'Theme',
        run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
      },
    ];
  }, [router, resolvedTheme, setTheme]);

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-command-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-command-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const runAt = (i: number) => {
    const command = results[i];
    if (!command) return;
    close();
    command.run();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[14vh]" role="presentation">
      <button type="button" aria-label="Close" className="absolute inset-0 bg-background/70 backdrop-blur-sm" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Jump to"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setIndex((i) => Math.min(i + 1, results.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setIndex((i) => Math.max(i - 1, 0));
            }
            if (e.key === 'Enter') runAt(index);
          }}
          placeholder="Type a section, project or action"
          aria-label="Search sections, projects and actions"
          className="w-full border-b border-border bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted-foreground"
        />
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Results">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">Nothing matches that. Try a project name.</li>
          ) : (
            results.map((command, i) => (
              <li key={command.label} role="option" aria-selected={i === index}>
                <button
                  type="button"
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => runAt(i)}
                  className={`flex w-full min-h-11 items-center justify-between gap-4 rounded-lg px-3 text-left text-sm ${
                    i === index ? 'bg-muted text-foreground' : 'text-foreground'
                  }`}
                >
                  <span>{command.label}</span>
                  <span className="truncate text-xs text-muted-foreground">{command.hint}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
