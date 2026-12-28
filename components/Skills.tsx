const core = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'];

const groups = [
  { name: 'Frontend', items: 'App Router and Server Components, Tailwind CSS, Shadcn UI, Bootstrap, HTML and CSS' },
  { name: 'Backend', items: 'REST API design, JWT sign-in, role-based access, NestJS (basic), MySQL, Python' },
  { name: 'Payments and email', items: 'Stripe, Khalti, SendGrid, Resend, Nodemailer, Cloudinary, Telegram Bot API' },
  { name: 'Tools', items: 'Git and GitHub, Vercel, Sentry, Swagger, Postman, AWS (basic), SEO and Core Web Vitals' },
];

export default function Skills() {
  return (
    <section id="skills" className="home-section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="text-3xl sm:text-4xl">
        Skills
      </h2>
      <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Core skills">
        {core.map((skill) => (
          <li key={skill} className="font-display text-xl sm:text-2xl px-4 py-1.5 rounded-full border border-foreground/20 transition duration-200 hover:-translate-y-1 hover:border-primary hover:text-primary motion-reduce:transform-none">
            {skill}
          </li>
        ))}
      </ul>
      <dl className="mt-10">
        {groups.map((group) => (
          <div key={group.name} className="grid gap-1 sm:grid-cols-8 sm:gap-6 py-4 border-t border-border">
            <dt className="sm:col-span-2 font-medium">{group.name}</dt>
            <dd className="sm:col-span-6 text-muted-foreground leading-relaxed">{group.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
