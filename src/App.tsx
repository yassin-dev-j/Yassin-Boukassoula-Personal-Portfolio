import {useCallback, useEffect, useState} from 'react';
import {About} from './components/About';
import {Contact} from './components/Contact';
import {CustomCursor} from './components/CustomCursor';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {NotFoundView} from './components/NotFoundView';
import {Portfolio} from './components/Portfolio';
import {Preloader} from './components/Preloader';
import {Process} from './components/Process';
import {ProjectDetailModal} from './components/ProjectDetailModal';
import {ScrollProgress} from './components/ScrollProgress';
import {Services} from './components/Services';
import {Technologies} from './components/Technologies';
import {WhyWorkWithMe} from './components/WhyWorkWithMe';
import {siteConfig} from './config/siteConfig';
import type {ProjectItem} from './data/projects';

function isUnknownRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path !== '/' && path !== '/index.html';
}

export default function App() {
  const [notFound, setNotFound] = useState<boolean>(isUnknownRoute);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [preselectedProjectType, setPreselectedProjectType] =
    useState<string>('');

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const handleReturnHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setNotFound(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setNotFound(isUnknownRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (notFound) return;

    const sectionIds = siteConfig.navigation.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {rootMargin: '-38% 0px -52% 0px', threshold: 0},
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [notFound]);

  const handleSelectService = useCallback(
    (projectType: string) => {
      setPreselectedProjectType(projectType);
      navigateToSection('contact');
    },
    [navigateToSection],
  );

  const handleInquireSimilar = useCallback(
    (projectTitle: string) => {
      setSelectedProject(null);
      setPreselectedProjectType(
        projectTitle.includes('STUDIO') || projectTitle.includes('ÉLÉGANCE')
          ? 'E-Commerce Storefront'
          : projectTitle.includes('FORMA')
            ? 'Landing Page Design'
            : 'Business / Corporate Website',
      );
      window.setTimeout(() => {
        navigateToSection('contact');
      }, 150);
    },
    [navigateToSection],
  );

  if (notFound) {
    return (
      <div className="min-h-screen bg-[#080808] text-[#F5F3EF] relative bg-grain">
        <CustomCursor />
        <NotFoundView onReturnHome={handleReturnHome} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F3EF] relative selection:bg-[#C9A96E]/30 selection:text-[#E8D2A3]">
      {/* Subtle Surface Grain Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-50 bg-grain opacity-70"
      />

      <Preloader />
      <ScrollProgress />
      <CustomCursor />

      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      <main>
        <Hero onNavigate={navigateToSection} />
        <About />
        <Services onSelectService={handleSelectService} />
        <Portfolio onSelectProject={setSelectedProject} />
        <Process />
        <WhyWorkWithMe />
        <Technologies />
        <Contact preselectedProjectType={preselectedProjectType} />
      </main>

      <Footer onNavigate={navigateToSection} />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onInquireSimilar={handleInquireSimilar}
      />
    </div>
  );
}
