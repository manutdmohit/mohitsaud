import Link from 'next/link';
import { siteConfig } from '@/lib/site-data';

export default function Contact() {
  return (
    <section id="contact" className="band">
      <div className="wrap">
        <h2 className="text-4xl sm:text-6xl max-w-4xl leading-[1.02]">
          Hiring a remote Next.js developer? Let&apos;s talk.
        </h2>
        <p className="mt-10">
          <Link
            href={`mailto:${siteConfig.email}`}
            className="font-display text-[clamp(1.75rem,6vw,4.5rem)] leading-none tracking-[-0.03em] underline decoration-[hsl(var(--marigold))] decoration-[0.08em] underline-offset-[0.14em] hover:text-primary transition-colors break-all"
          >
            {siteConfig.email}
          </Link>
        </p>
        <p className="mt-8 measure text-lg text-muted-foreground leading-relaxed">
          <span className="todo">[How fast you reply, and which time zones you can work in]</span>
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          <li>
            <Link href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">
              WhatsApp {siteConfig.phone}
            </Link>
          </li>
          <li>
            <Link href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
              LinkedIn
            </Link>
          </li>
          <li>
            <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub
            </Link>
          </li>
          <li>
            <Link href={siteConfig.resume} download className="text-link">
              Download CV
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
