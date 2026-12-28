import GitHubActivity from '@/components/home/GitHubActivity';
import QuickFacts from '@/components/home/QuickFacts';

export default function About() {
  return (
    <section id="about" className="home-section" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">
        About
      </h2>
      <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
        <p>
          I&apos;m a full-stack developer with 5+ years on the web. Since 2023 I&apos;ve worked
          remotely for clients in Australia and Nepal, building their products end to end: booking
          and payment flows, admin dashboards with role-based access, REST APIs and fast,
          search-friendly websites.
        </p>
        <p>
          Before that I built Node.js and MongoDB apps at Prabidhi Labs in Kathmandu, where I made
          search faster by improving the queries behind it, and wrote Node.js tutorials at
          Nikolavinci. My degree is in electronics and communication engineering.
        </p>
      </div>
      <div className="mt-10">
        <QuickFacts />
      </div>
      <GitHubActivity />
    </section>
  );
}
