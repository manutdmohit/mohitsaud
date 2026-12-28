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
    <section id="experience" className="home-section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="text-3xl sm:text-4xl">
        Experience
      </h2>
      <ol className="group/list mt-10 space-y-2">
        {jobs.map((job) => (
          <li
            key={job.period}
            className="grid gap-1 rounded-2xl p-4 -mx-4 sm:grid-cols-8 sm:gap-6 transition-[opacity,background-color] duration-200 hover:bg-muted/60 lg:group-hover/list:opacity-55 lg:hover:opacity-100! motion-reduce:transition-none"
          >
            <p className="sm:col-span-2 pt-1 text-sm text-muted-foreground tabular-nums">{job.period}</p>
            <div className="sm:col-span-6">
              <h3 className="text-lg leading-snug">{job.title}</h3>
              <p className="text-muted-foreground">{job.company}</p>
              <p className="mt-2 leading-relaxed">{job.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10 grid gap-2 sm:grid-cols-8 sm:gap-6">
        <h3 className="sm:col-span-2 text-lg">Training</h3>
        <ul className="sm:col-span-6 space-y-2 text-muted-foreground leading-relaxed">
          {training.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <p className="mt-10">
        <a href="/Mohit_Saud_Resume.pdf" download className="text-link font-medium">
          Download my full CV
        </a>
      </p>
    </section>
  );
}
