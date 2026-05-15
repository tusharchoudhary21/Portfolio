import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import Experience from '@/components/sections/Experience';
import Resume from '@/components/sections/Resume';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF7]">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}