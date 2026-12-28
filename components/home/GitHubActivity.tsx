import Link from 'next/link';
import { siteConfig } from '@/lib/site-data';

type Day = { date: string; count: number; level: number };

const USERNAME = 'manutdmohit';

async function getContributions(): Promise<{ total: number; days: Day[] } | null> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { total?: Record<string, number>; contributions?: Day[] };
    if (!Array.isArray(data.contributions) || data.contributions.length === 0) return null;
    const total = data.total?.lastYear ?? data.contributions.reduce((sum, d) => sum + d.count, 0);
    return { total, days: data.contributions };
  } catch {
    return null;
  }
}

const levelClass = [
  'bg-muted',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-primary',
];

export default async function GitHubActivity() {
  const data = await getContributions();
  if (!data) return null;

  // Group days into weeks (columns), starting each week on Sunday like GitHub.
  const weeks: (Day | null)[][] = [];
  let week: (Day | null)[] = Array(new Date(data.days[0].date).getUTCDay()).fill(null);
  for (const day of data.days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);

  return (
    <figure className="mt-10">
      <div>
        <div
          className="grid grid-flow-col gap-[2px] sm:gap-[3px] w-full"
          style={{ gridTemplateRows: 'repeat(7, auto)', gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          role="img"
          aria-label={`${data.total} GitHub contributions in the last year`}
        >
          {weeks.flatMap((w, wi) =>
            Array.from({ length: 7 }, (_, di) => {
              const day = w[di];
              return (
                <span
                  key={`${wi}-${di}`}
                  className={`cell-in aspect-square w-full rounded-[2px] ${day ? levelClass[Math.min(day.level, 4)] : 'bg-transparent'}`}
                  style={{ animationDelay: `${0.4 + wi * 0.012}s` }}
                  title={day ? `${day.count} on ${day.date}` : undefined}
                />
              );
            })
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        {data.total.toLocaleString('en-US')} contributions on{' '}
        <Link href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-link">
          GitHub
        </Link>{' '}
        in the last year
      </figcaption>
    </figure>
  );
}
