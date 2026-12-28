import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import About from '@/components/home/About';
import Sidebar from '@/components/home/Sidebar';
import Skills from '@/components/Skills';
import Reveal from '@/components/Reveal';
import Work from '@/components/Work';
import { siteConfig, siteUrl } from '@/lib/site-data';

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.summary,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    url: siteUrl,
    title: siteConfig.title,
    description: siteConfig.summary,
  },
};

export default function Home() {
  return (
    <div className="wrap pt-28 sm:pt-32 lg:flex lg:items-start lg:justify-between lg:gap-16">
      <Sidebar />
      <div className="pt-20 lg:w-[56%] lg:pt-0">
        <Reveal delay={0.35}>
          <About />
        </Reveal>
        <Reveal>
          <Work />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </div>
    </div>
  );
}
