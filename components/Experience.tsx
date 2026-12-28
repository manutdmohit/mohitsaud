const jobs = [
  {
    period: 'Oct 2023 to now',
    title: 'Freelance Full-Stack Developer',
    company: 'Remote',
    text: 'Web apps built end to end for clients in Australia and Nepal: booking platforms, admin dashboards with role-based access, payment integrations and 8+ production sites, most of them deployed and looked after on Vercel.',
  },
  {
    period: 'Mar 2022 to Aug 2023',
    title: 'Node.js Developer',
    company: 'Prabidhi Labs, Kathmandu',
    text: 'Built and maintained production apps with Node.js, Express and MongoDB in a cross-functional team. Designed and documented REST APIs, and made search faster by improving the MongoDB queries behind it.',
  },
  {
    period: 'Jun 2021 to Dec 2021',
    title: 'Node.js Technical Writer',
    company: 'Nikolavinci, Kathmandu',
    text: 'Wrote in-depth tutorials and documentation on Node.js, REST API design and middleware.',
  },
];

const training = [
  'Bachelor of Engineering in Electronics and Communication, Tribhuvan University (2013 to 2017)',
  'Node.js API Masterclass',
  'MERN Stack Projects',
  'Next.js From Scratch (2024)',
];

export default function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-4xl sm:text-5xl">Experience</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Five years on the web, from Node.js teams in Kathmandu to remote client work.
          </p>
        </div>
        <div className="lg:col-span-8">
          <ol>
            {jobs.map((job) => (
              <li key={job.period} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8 py-8 border-t border-border first:border-t-0 first:pt-0">
                <p className="text-muted-foreground tabular-nums">{job.period}</p>
                <div>
                  <h3 className="text-xl">{job.title}</h3>
                  <p className="text-muted-foreground">{job.company}</p>
                  <p className="mt-3 measure leading-relaxed">{job.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 pt-8 border-t border-border grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
            <h3 className="text-xl">Training</h3>
            <ul className="space-y-2 text-muted-foreground leading-relaxed">
              {training.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
