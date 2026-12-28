'use client';

import { useEffect, useState } from 'react';
import { Briefcase, Check, Clock, Copy, FileDown, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-data';

const HOME_ZONE = 'Asia/Kathmandu';
const HOME_OFFSET_MINUTES = 5 * 60 + 45; // Nepal is UTC+5:45 all year

function describeGap(viewerOffset: number) {
  const diff = HOME_OFFSET_MINUTES - viewerOffset;
  if (diff === 0) return 'same time as you';
  const abs = Math.abs(diff);
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  const parts = [hours ? `${hours}h` : '', minutes ? `${minutes}m` : ''].filter(Boolean).join(' ');
  return `${parts} ${diff > 0 ? 'ahead of' : 'behind'} you`;
}

function LiveTime() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: HOME_ZONE,
      }).format(now);
      setLabel(`${time} in Nepal, ${describeGap(-now.getTimezoneOffset())}`);
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{label ?? 'Nepal time, UTC+5:45'}</span>;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
      aria-live="polite"
    >
      {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function QuickFacts() {
  const row = 'flex min-h-12 items-center gap-3 py-2';
  const icon = 'h-4 w-4 shrink-0 text-muted-foreground';

  return (
    <ul className="grid sm:grid-cols-2 gap-x-8 border-y border-border py-2">
      <li className={row}>
        <Briefcase className={icon} aria-hidden />
        Freelance full-stack developer
      </li>
      <li className={row}>
        <MapPin className={icon} aria-hidden />
        {siteConfig.location}
      </li>
      <li className={row}>
        <Clock className={icon} aria-hidden />
        <LiveTime />
      </li>
      <li className={row}>
        <MessageCircle className={icon} aria-hidden />
        <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
          WhatsApp {siteConfig.phone}
        </a>
      </li>
      <li className={`${row} justify-between sm:col-span-2 sm:order-last`}>
        <span className="flex items-center gap-3 min-w-0">
          <Mail className={icon} aria-hidden />
          <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-primary transition-colors">
            {siteConfig.email}
          </a>
        </span>
        <CopyEmail />
      </li>
      <li className={row}>
        <FileDown className={icon} aria-hidden />
        <a href={siteConfig.resume} download className="hover:text-primary transition-colors">
          Download my CV (PDF)
        </a>
      </li>
    </ul>
  );
}
