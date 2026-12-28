import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Placeholder, Screenshot } from '@/components/Work';
import { caseStudies, getCaseStudy } from '@/lib/projects';
import { siteConfig, siteUrl } from '@/lib/site-data';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const title = `${study.name} case study | ${siteConfig.name}`;
  return {
    title,
    description: study.summary,
    alternates: { canonical: `${siteUrl}/work/${study.slug}` },
    openGraph: { title, description: study.summary, url: `${siteUrl}/work/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = caseStudies.findIndex((s) => s.slug === study.slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  const facts = [
    { label: 'Client', value: study.client },
    { label: 'Role', value: study.role },
    { label: 'When', value: study.year },
    { label: 'Stack', value: study.stack.join(', ') },
  ];

  return (
    <>
    <Navbar />
    <article className="pt-32 sm:pt-40">
      <div className="wrap">
        <Link href="/#work" className="text-link">
          Back to all work
        </Link>
        <p className="mt-10 text-muted-foreground">{study.kind}</p>
        <h1 className="mt-2 font-display font-bold text-[clamp(3rem,9vw,7rem)] leading-[0.92] tracking-[-0.045em]">
          {study.name}
        </h1>
        <p className="mt-6 measure text-xl sm:text-2xl leading-relaxed text-muted-foreground">{study.summary}</p>

        <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="pt-4 border-t border-border">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 font-medium">
                <Placeholder text={fact.value} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14">
          <Screenshot src={study.image.src} alt={study.image.alt} priority />
        </div>
        <p className="mt-4">
          <Link href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            Visit the live site
          </Link>
        </p>
      </div>

      <div className="band mt-20">
        <div className="wrap grid gap-12 lg:grid-cols-3">
          <section>
            <h2 className="text-2xl">The problem</h2>
            <p className="mt-4 leading-relaxed">
              <Placeholder text={study.problem} />
            </p>
          </section>
          <section>
            <h2 className="text-2xl">What I built</h2>
            <ul className="mt-4 space-y-3 leading-relaxed list-disc pl-5">
              {study.built.map((line) => (
                <li key={line}>
                  <Placeholder text={line} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl">The hard part</h2>
            <p className="mt-4 leading-relaxed">
              <Placeholder text={study.hardPart} />
            </p>
          </section>
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <h2 className="text-2xl">The result</h2>
          <p className="mt-4 font-display text-3xl sm:text-5xl leading-tight tracking-tight max-w-4xl">
            <Placeholder text={study.result} />
          </p>
        </div>
      </div>

      <div className="band">
        <div className="wrap">
          <h2 className="text-2xl">Inside the project</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {study.extraShots.map((label) => (
              <div
                key={label}
                className="aspect-[16/10] rounded-[0.875rem] border-2 border-dashed border-border flex items-center justify-center text-center p-6 text-muted-foreground"
              >
                <span className="todo">[Screenshot: {label}]</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="band">
        <div className="wrap flex flex-wrap items-baseline justify-between gap-6">
          <Link href="/#work" className="text-link">
            Back to all work
          </Link>
          <Link href={`/work/${next.slug}`} className="font-display text-3xl sm:text-4xl tracking-tight hover:text-primary transition-colors">
            Next: {next.name}
          </Link>
        </div>
      </div>
    </article>
    </>
  );
}
