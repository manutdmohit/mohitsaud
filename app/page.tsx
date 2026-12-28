import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import About from '@/components/home/About';
import Sidebar from '@/components/home/Sidebar';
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
    <div className="mx-auto max-w-[76rem] px-6 sm:px-10 lg:px-16 pt-16 lg:pt-0 lg:flex lg:justify-between lg:gap-16">
      <Sidebar />
      <div className="pt-20 lg:w-[52%] lg:py-24">
        <About />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </div>
    </div>
  );
}
