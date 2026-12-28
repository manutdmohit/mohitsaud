import Image from 'next/image';
import Link from 'next/link';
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
        sizes="(min-width: 1024px) 640px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="band">
      <div className="wrap">
        <h2 className="text-4xl sm:text-5xl">Selected work</h2>
        <p className="mt-4 measure text-lg text-muted-foreground leading-relaxed">
          Three client projects, each with a short write-up of the problem, what I built and how it
          turned out.
        </p>

        <div className="mt-14">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="grid gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center py-12 border-t border-border first:border-t-0 first:pt-0"
            >
              <div className="lg:col-span-5">
                <p className="text-sm text-muted-foreground">
                  {study.client}
                </p>
                <h3 className="mt-2 text-3xl sm:text-4xl">{study.name}</h3>
                <p className="mt-4 text-lg leading-relaxed">{study.summary}</p>
                <p className="mt-4 leading-relaxed">
                  <span className="font-medium">Result: </span>
                  <Placeholder text={study.result} />
                </p>
                <p className="mt-4 text-sm text-muted-foreground">Built with {study.stack.join(', ')}</p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  <Link href={`/work/${study.slug}`} className="text-link font-medium">
                    Read the case study
                  </Link>
                  <Link href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    Visit the live site
                  </Link>
                </div>
              </div>
              <Link
                href={`/work/${study.slug}`}
                className="lg:col-span-7 block"
                aria-label={`Read the ${study.name} case study`}
              >
                <Screenshot src={study.image.src} alt={study.image.alt} />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 pt-12 border-t border-border grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h3 className="text-2xl">More client websites</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Sites for companies, schools and organisations in Australia and Nepal.
            </p>
          </div>
          <ul className="lg:col-span-7 grid sm:grid-cols-2 gap-x-8">
            {moreWork.map((site) => (
              <li key={site.url} className="border-b border-border">
                <Link
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-between gap-4 py-2 hover:text-primary transition-colors"
                >
                  <span>{site.name}</span>
                  <span className="text-sm text-muted-foreground truncate">
                    {site.url.replace(/^https?:\/\/(www\.)?/, '')}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-12 measure text-muted-foreground leading-relaxed">
          On GitHub I have 130+ public repositories, including a MERN e-commerce store, a MERN
          sign-in app and a Jobs REST API documented with Swagger.{' '}
          <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-link">
            See them on GitHub
          </Link>
        </p>
      </div>
    </section>
  );
}
