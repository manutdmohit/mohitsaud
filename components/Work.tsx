import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies, isPlaceholder, moreWork } from '@/lib/projects';
import { siteConfig } from '@/lib/site-data';

export function Placeholder({ text }: { text: string }) {
  return isPlaceholder(text) ? <span className="todo">{text}</span> : <>{text}</>;
}

export function Screenshot({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="shot">
      <div className="shot-bar" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={813}
        priority={priority}
        sizes="(min-width: 1024px) 900px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="home-section" aria-labelledby="work-title">
      <h2 id="work-title" className="text-3xl sm:text-4xl">
        Selected work
      </h2>
      <p className="mt-3 text-muted-foreground leading-relaxed">
        Client projects, each with a short write-up of the problem and what I built.
      </p>

      <ol className="group/list mt-10 space-y-4">
        {caseStudies.map((study) => (
          <li
            key={study.slug}
            className="group/row relative grid gap-5 rounded-2xl p-4 -mx-4 sm:grid-cols-8 sm:gap-6 transition-[opacity,background-color] duration-200 hover:bg-muted/60 lg:group-hover/list:opacity-55 lg:hover:opacity-100! motion-reduce:transition-none"
          >
            <div className="sm:col-span-3 sm:order-1 order-2 overflow-hidden rounded-lg border border-border">
              <Image
                src={study.image.src}
                alt=""
                width={1440}
                height={813}
                sizes="(min-width: 640px) 240px, 100vw"
                className="h-auto w-full transition-transform duration-500 ease-out group-hover/row:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover/row:scale-100"
              />
            </div>
            <div className="sm:col-span-5 sm:order-2 order-1">
              <h3 className="text-xl leading-snug">
                <Link
                  href={`/work/${study.slug}`}
                  className="inline-flex items-baseline gap-1 after:absolute after:inset-0 after:rounded-2xl after:content-['']"
                >
                  {study.name}
                  <ArrowUpRight className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform duration-200 group-hover/row:-translate-y-0 group-hover/row:translate-x-1 motion-reduce:transition-none" aria-hidden />
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{study.client}</p>
              <p className="mt-3 leading-relaxed">{study.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Built with">
                {study.stack.map((tech) => (
                  <li key={tech} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-xl">More client websites</h3>
      <ul className="mt-4 border-t border-border">
        {moreWork.map((site) => (
          <li key={site.url} className="border-b border-border">
            <Link
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-between gap-4 py-2 hover:text-primary hover:pl-2 transition-all duration-200 motion-reduce:transition-none"
            >
              <span>{site.name}</span>
              <span className="text-sm text-muted-foreground truncate">
                {site.url.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-muted-foreground leading-relaxed">
        I also keep 130+ public repositories, including a MERN e-commerce store, a MERN sign-in app
        and a Jobs REST API documented with Swagger.{' '}
        <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-link">
          Browse them on GitHub
        </Link>
      </p>
    </section>
  );
}
