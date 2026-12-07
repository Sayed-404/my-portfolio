import { useEffect } from 'react';
import ParticlesBackground from '@/components/ParticlesBackground';
import ParallaxBackground from '@/components/ParallaxBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import StatsSection from '@/components/StatsSection';
import EducationSection from '@/components/EducationSection';
import ExperienceSection from '@/components/ExperienceSection';
import CertificationsSection from '@/components/CertificationsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import ThemeToggle from '@/components/ThemeToggle';
import ShareButton from '@/components/ShareButton';
import LoadingScreen from '@/components/LoadingScreen';

const NAV_OFFSET = 72;

const scrollToHash = (smooth = false) => {
  const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  if (!id) return false;
  const el = document.getElementById(id);
  if (!el) return false;

  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  const html = document.documentElement;

  if (smooth) {
    window.scrollTo({ top, behavior: 'smooth' });
  } else {
    // jump instantly on first load, ignoring the global smooth-scroll rule
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, top);
    html.style.scrollBehavior = previous;
  }
  return true;
};

const Index = () => {
  useEffect(() => {
    // Deep links: the target sections only exist after React mounts, so the
    // browser's own #hash scroll misses them. Retry once the app has rendered
    // and again after the loading screen has gone.
    const firstTry = window.setTimeout(() => scrollToHash(), 250);
    const afterLoader = window.setTimeout(() => scrollToHash(), 1700);

    const onHashChange = () => scrollToHash(true);
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.clearTimeout(firstTry);
      window.clearTimeout(afterLoader);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <>
      <LoadingScreen />
      <div className="min-h-screen bg-background relative overflow-x-hidden">
        <ParallaxBackground />
        <ParticlesBackground />
        <Navbar />
        <main>
          <HeroSection />
          <StatsSection />
          <AboutSection />
          <EducationSection />
          <ExperienceSection />
          <CertificationsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTop />
        <ThemeToggle />
        <ShareButton />
      </div>
    </>
  );
};

export default Index;
