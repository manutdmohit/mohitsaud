import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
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
    <>
      <Hero />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
