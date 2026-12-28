const core = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'];

const groups = [
  { name: 'Frontend', items: 'App Router and Server Components, Tailwind CSS, Shadcn UI, Bootstrap, HTML and CSS' },
  { name: 'Backend', items: 'REST API design, JWT sign-in, role-based access, NestJS (basic), MySQL, Python' },
  { name: 'Payments and email', items: 'Stripe, Khalti, SendGrid, Resend, Nodemailer, Cloudinary, Telegram Bot API' },
  { name: 'Tools', items: 'Git and GitHub, Vercel, Sentry, Swagger, Postman, AWS (basic), SEO and Core Web Vitals' },
];

export default function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-4xl sm:text-5xl">Skills</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">The tools I reach for on most projects.</p>
        </div>
        <div className="lg:col-span-8">
          <ul className="flex flex-wrap gap-3" aria-label="Core skills">
            {core.map((skill) => (
              <li
                key={skill}
                className="font-display text-2xl sm:text-3xl px-5 py-2 rounded-full border border-foreground/20"
              >
                {skill}
              </li>
            ))}
          </ul>
          <dl className="mt-12">
            {groups.map((group) => (
              <div key={group.name} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-8 py-4 border-t border-border">
                <dt className="font-medium">{group.name}</dt>
                <dd className="text-muted-foreground leading-relaxed">{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
