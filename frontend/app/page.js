import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ResearchSection from '@/components/ResearchSection';
import Team from '@/components/Team';
import Publications from '@/components/Publications';
import Facilities from '@/components/Facilities';
import News from '@/components/News';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { getContent } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [research, team, publications, facilities, news] = await Promise.all([
    getContent('research'),
    getContent('team'),
    getContent('publications'),
    getContent('facilities'),
    getContent('news'),
  ]);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ResearchSection items={research} />
      <Team members={team} />
      <Publications items={publications} />
      <Facilities items={facilities} />
      <News items={news} />
      <Contact />
      <Footer />
    </>
  );
}
