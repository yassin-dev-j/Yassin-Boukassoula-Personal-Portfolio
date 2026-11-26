import {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {projectsData, type ProjectItem} from '../data/projects';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onInquireSimilar: (projectTitle: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
  onInquireSimilar,
}: ProjectDetailModalProps) {
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveScreenIndex(0);
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const prevProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];
  const currentScreen = project.screens[activeScreenIndex] ?? project.screens[0];

  return (
    <AnimatePresence>
      <motion.div
        key="project-modal-backdrop"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.25}}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-lg overflow-y-auto"
      >
        {/* Top Bar inside Modal */}
        <div className="sticky top-0 z-30 bg-[#080808]/92 backdrop-blur-md border-b border-[#C9A96E]/20">
          <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#92908C] truncate">
              <span className="text-[#C9A96E] tabular-nums">{project.number}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#F5F3EF] truncate">{project.title}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline text-[#E8D2A3]">
                {project.statusLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.18em] uppercase text-[#F5F3EF] border border-[#C9A96E]/35 hover:bg-[#C9A96E] hover:text-[#080808] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Case Study Content */}
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 sm:py-16 space-y-16">
          {/* 1, 2, 3: Title, Industry, Concept/Client Status */}
          <header className="space-y-6 border-b border-[#C9A96E]/15 pb-12">
            <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.22em] uppercase">
              <span className="text-[#E8D2A3] font-medium">
                {project.statusLabel}
              </span>
              <span aria-hidden="true" className="text-[#C9A96E]/50">
                ·
              </span>
              <span className="text-[#92908C]">{project.industry}</span>
              <span aria-hidden="true" className="text-[#C9A96E]/50">
                ·
              </span>
              <span className="text-[#92908C]">{project.filterCategory}</span>
            </div>

            <h2
              id="case-study-title"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F3EF] tracking-tight"
            >
              {project.title}
            </h2>

            <p className="text-sm sm:text-base text-[#E8D2A3]/90 max-w-3xl leading-relaxed">
              {project.statusNote}
            </p>
          </header>

          {/* 8: Homepage Preview Banner */}
          <section aria-label="Homepage preview" className="space-y-4">
            <div className="flex items-center justify-between text-xs tracking-[0.2em] uppercase text-[#92908C]">
              <span>Homepage Visual Direction</span>
              <span>Concept Study</span>
            </div>
            <div className="relative aspect-[16/9] w-full bg-[#141414] border border-[#C9A96E]/25 overflow-hidden">
              {!imgError ? (
                <img
                  src={project.heroImage}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#141414]">
                  <span className="font-serif text-3xl text-[#E8D2A3]">
                    {project.title}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A96E]">
                    {project.industry}
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-[#F5F3EF] mt-1">
                    {project.title}
                  </p>
                </div>
                <span className="text-xs tracking-[0.18em] uppercase text-[#E8D2A3]">
                  {project.statusLabel}
                </span>
              </div>
            </div>
          </section>

          {/* 4, 5, 6: Overview, Design Inspiration, Project Objectives */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-b border-[#C9A96E]/15 pb-14">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
                  Project Overview
                </h3>
                <p className="text-base sm:text-lg text-[#F5F3EF]/90 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div>
                <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
                  Design Inspiration
                </h3>
                <p className="text-sm sm:text-base text-[#92908C] leading-relaxed">
                  {project.designInspiration}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#141414] border border-[#C9A96E]/20 p-7 sm:p-8">
              <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-5">
                Project Objectives
              </h3>
              <ul className="space-y-4">
                {project.objectives.map((obj, idx) => (
                  <li key={obj} className="flex items-start gap-3.5">
                    <span className="font-serif text-sm text-[#C9A96E] tabular-nums pt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-[#F5F3EF]/90 leading-relaxed">
                      {obj}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 7: Visual Identity */}
          <section className="space-y-8 border-b border-[#C9A96E]/15 pb-14">
            <div>
              <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
                Visual Identity
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#141414] border border-[#C9A96E]/15 p-6">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#92908C] mb-2">
                    Typography Direction
                  </p>
                  <p className="text-sm sm:text-base text-[#F5F3EF]">
                    {project.visualIdentity.typography}
                  </p>
                </div>
                <div className="bg-[#141414] border border-[#C9A96E]/15 p-6">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#92908C] mb-2">
                    Atmospheric Mood
                  </p>
                  <p className="text-sm sm:text-base text-[#F5F3EF]">
                    {project.visualIdentity.mood}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {project.visualIdentity.palette.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="bg-[#141414] border border-[#C9A96E]/15 p-4 flex items-center gap-3.5"
                >
                  <span
                    className="w-10 h-10 shrink-0 border border-white/15"
                    style={{backgroundColor: swatch.hex}}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#F5F3EF] truncate">
                      {swatch.name}
                    </p>
                    <p className="text-[11px] text-[#92908C] uppercase tabular-nums">
                      {swatch.hex}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 9 & 10: Interactive Desktop & Mobile Concept Mockups */}
          <section className="space-y-8 border-b border-[#C9A96E]/15 pb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-2">
                  Desktop &amp; Mobile Interface Concept
                </h3>
                <p className="font-serif text-2xl sm:text-3xl text-[#F5F3EF]">
                  Interactive Screen Exploration
                </p>
              </div>

              {/* Screen Switcher Tabs */}
              <div className="flex flex-wrap gap-2">
                {project.screens.map((screen, idx) => (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveScreenIndex(idx)}
                    className={`px-3.5 py-2 text-xs tracking-[0.16em] uppercase border transition-colors cursor-pointer whitespace-nowrap ${
                      activeScreenIndex === idx
                        ? 'bg-[#C9A96E] text-[#080808] border-[#C9A96E] font-medium'
                        : 'bg-[#141414] text-[#92908C] border-[#C9A96E]/20 hover:text-[#F5F3EF]'
                    }`}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop + Mobile Side-by-Side Frame */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Desktop Mockup Frame */}
              <div className="lg:col-span-8 bg-[#101010] border border-[#C9A96E]/25 flex flex-col">
                <div className="px-4 py-3 border-b border-[#C9A96E]/15 flex items-center justify-between text-xs text-[#92908C]">
                  <div className="flex items-center gap-2">
                    <Monitor className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span className="tracking-[0.16em] uppercase">
                      Desktop View — {currentScreen.label}
                    </span>
                  </div>
                  <span className="text-[11px] tracking-wider text-[#92908C]">
                    1440px Grid
                  </span>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 bg-[#0B0B0B]">
                  {/* Mock Site Top Navigation */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 text-[11px] tracking-[0.2em] uppercase text-[#92908C]">
                    <span className="font-serif text-sm text-[#F5F3EF] tracking-normal">
                      {project.title}
                    </span>
                    <div className="hidden sm:flex items-center gap-5">
                      {project.screens.map((s) => (
                        <span
                          key={s.id}
                          className={
                            s.id === currentScreen.id
                              ? 'text-[#E8D2A3]'
                              : 'text-[#92908C]'
                          }
                        >
                          {s.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Mock Site Canvas */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-7 space-y-4">
                      <p className="text-[10px] tracking-[0.24em] uppercase text-[#C9A96E]">
                        {currentScreen.accentValue}
                      </p>
                      <h4 className="font-serif text-2xl sm:text-3xl text-[#F5F3EF] leading-tight">
                        {currentScreen.headline}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#92908C] leading-relaxed">
                        {currentScreen.subline}
                      </p>
                      <div className="pt-2 space-y-2">
                        {currentScreen.highlights.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2.5 text-xs text-[#E8D2A3]/90"
                          >
                            <span className="w-2.5 h-px bg-[#C9A96E]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="sm:col-span-5 aspect-[4/3] overflow-hidden border border-[#C9A96E]/20 bg-[#141414]">
                      <img
                        src={project.heroImage}
                        alt={`${project.title} ${currentScreen.label} preview`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Desktop Notes */}
                  <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#92908C]">
                    {project.desktopHighlights.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Mockup Frame */}
              <div className="lg:col-span-4 bg-[#101010] border border-[#C9A96E]/25 flex flex-col">
                <div className="px-4 py-3 border-b border-[#C9A96E]/15 flex items-center justify-between text-xs text-[#92908C]">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span className="tracking-[0.16em] uppercase">
                      Mobile View
                    </span>
                  </div>
                  <span className="text-[11px] tracking-wider text-[#92908C]">
                    390px
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-5 bg-[#0B0B0B]">
                  <div className="mx-auto w-full max-w-[260px] border border-[#C9A96E]/25 bg-[#121212] p-4 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <span className="font-serif text-xs text-[#F5F3EF]">
                        {project.title}
                      </span>
                      <span className="text-[10px] tracking-[0.18em] uppercase text-[#C9A96E]">
                        Menu
                      </span>
                    </div>

                    <div className="aspect-[4/3] overflow-hidden border border-[#C9A96E]/15">
                      <img
                        src={project.heroImage}
                        alt={`${project.title} mobile presentation`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A96E]">
                        {currentScreen.label}
                      </p>
                      <p className="font-serif text-base text-[#F5F3EF] leading-snug">
                        {currentScreen.headline}
                      </p>
                      <div className="pt-1 border-t border-white/10 space-y-1.5">
                        {currentScreen.highlights.slice(0, 2).map((item) => (
                          <p key={item} className="text-[11px] text-[#92908C]">
                            · {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-[#92908C] border-t border-white/10 pt-4">
                    {project.mobileHighlights.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 11 & 12: Main Design Decisions & Technologies Used */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-[#C9A96E]/15 pb-14">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E]">
                Main Design Decisions
              </h3>
              <ul className="space-y-4">
                {project.mainDesignDecisions.map((decision, idx) => (
                  <li
                    key={decision}
                    className="flex items-start gap-4 pb-4 border-b border-[#C9A96E]/10 last:border-b-0"
                  >
                    <span className="font-serif text-base text-[#C9A96E] tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[#F5F3EF]/90 leading-relaxed">
                      {decision}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#141414] border border-[#C9A96E]/20 p-7 sm:p-8 gap-8">
              <div>
                <h3 className="text-xs tracking-[0.22em] uppercase text-[#C9A96E] mb-4">
                  Technologies &amp; Craft Focus
                </h3>
                <p className="text-sm text-[#F5F3EF] leading-relaxed">
                  {project.technologies.join(' · ')}
                </p>
                <p className="text-xs text-[#92908C] mt-4 leading-relaxed">
                  Concept disclosure: This case study presents a visual and
                  front-end interface concept rather than a live commissioned
                  client deployment.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onInquireSimilar(project.title)}
                className="w-full py-3.5 px-5 bg-[#C9A96E] text-[#080808] hover:bg-[#E8D2A3] text-xs tracking-[0.18em] uppercase font-medium transition-colors cursor-pointer"
              >
                Request a Similar Website
              </button>
            </div>
          </section>

          {/* 13: Previous & Next Project Navigation */}
          <nav
            aria-label="Case study pagination"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
          >
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group p-6 bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/60 transition-colors text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#92908C] group-hover:text-[#C9A96E] transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Concept</span>
                </span>
                <p className="font-serif text-xl text-[#F5F3EF] mt-1">
                  {prevProject.title}
                </p>
              </div>
              <span className="font-serif text-lg text-[#C9A96E]/60 tabular-nums">
                {prevProject.number}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group p-6 bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/60 transition-colors text-right flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="font-serif text-lg text-[#C9A96E]/60 tabular-nums">
                {nextProject.number}
              </span>
              <div>
                <span className="inline-flex items-center justify-end gap-2 text-[11px] tracking-[0.2em] uppercase text-[#92908C] group-hover:text-[#C9A96E] transition-colors">
                  <span>Next Concept</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="font-serif text-xl text-[#F5F3EF] mt-1">
                  {nextProject.title}
                </p>
              </div>
            </button>
          </nav>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
