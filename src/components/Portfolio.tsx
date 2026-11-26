import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {
  projectFilterCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

interface PortfolioProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Portfolio({onSelectProject}: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ALL');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'ALL'
      ? projectsData
      : projectsData.filter((p) => p.filterCategory === activeCategory);

  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 bg-[#101010] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4 tabular-nums">
              03 — SELECTED WORK
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F3EF] leading-[1.12]">
              CRAFTED WITH PURPOSE. DESIGNED TO STAND OUT.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#92908C] max-w-md leading-relaxed border-t lg:border-t-0 pt-4 lg:pt-0 border-[#C9A96E]/15">
            The showcase below presents original <strong className="font-medium text-[#E8D2A3]">CONCEPT PROJECTS</strong> designed
            to demonstrate aesthetic direction, responsive architecture, and
            interactive front-end execution.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 pb-10 mb-10 border-b border-[#C9A96E]/15"
        >
          {projectFilterCategories.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2.5 text-xs tracking-[0.18em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#C9A96E] text-[#080808] border-[#C9A96E] font-medium'
                    : 'bg-transparent text-[#92908C] border-[#C9A96E]/20 hover:text-[#F5F3EF] hover:border-[#C9A96E]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/65 transition-colors duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Visual Preview Frame */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`View ${project.title} case study`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B] text-left cursor-pointer block"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.heroImage}
                    alt={project.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [project.id]: true}))
                    }
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#161616] to-[#0A0A0A] p-8 text-center">
                    <span className="font-serif text-2xl text-[#E8D2A3]">
                      {project.title}
                    </span>
                    <span className="text-xs tracking-[0.2em] uppercase text-[#92908C] mt-2">
                      {project.industry}
                    </span>
                  </div>
                )}

                {/* Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/15 to-transparent"
                />

                {/* Bottom Overlay Index & Status */}
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <span className="font-serif text-3xl text-[#E8D2A3]/90 tabular-nums">
                    {project.number}
                  </span>
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#E8D2A3]">
                    {project.statusLabel}
                  </span>
                </div>
              </button>

              {/* Editorial Card Body */}
              <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between gap-6">
                <div>
                  {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#92908C] mb-3">
                    <span className="text-[#C9A96E]">{project.statusLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.industry}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F3EF] group-hover:text-[#E8D2A3] transition-colors mb-3">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#92908C] leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Line & View Project Action */}
                <div className="pt-5 border-t border-[#C9A96E]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#92908C] tracking-wide">
                    {project.technologies.slice(0, 4).join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-medium text-[#E8D2A3] hover:text-[#F5F3EF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
