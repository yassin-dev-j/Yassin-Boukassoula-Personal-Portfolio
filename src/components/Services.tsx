import {ArrowUpRight, Globe, LayoutTemplate, ShoppingBag} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

interface ServicesProps {
  onSelectService: (projectType: string) => void;
}

const iconMap: Record<string, typeof Globe> = {
  'website-development': Globe,
  'landing-page-design': LayoutTemplate,
  'ecommerce-development': ShoppingBag,
};

export function Services({onSelectService}: ServicesProps) {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-[#080808] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 sm:mb-20"
        >
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4 tabular-nums">
              02 — WHAT I OFFER
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F3EF] leading-[1.12]">
              DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#92908C] max-w-md leading-relaxed">
            Tailored front-end development and visual design focused on clarity,
            responsiveness, and lasting brand credibility.
          </p>
        </motion.div>

        {/* Three Premium Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.services.map((service, idx) => {
            const Icon = iconMap[service.id] ?? Globe;
            return (
              <motion.article
                key={service.id}
                initial={{opacity: 0, y: 22}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/70 transition-all duration-300 p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  {/* Number & Icon Header */}
                  <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#C9A96E]/15">
                    <span className="font-serif text-2xl text-[#C9A96E] tabular-nums">
                      {service.number}
                    </span>
                    <div className="w-11 h-11 flex items-center justify-center border border-[#C9A96E]/25 text-[#E8D2A3] group-hover:bg-[#C9A96E] group-hover:text-[#080808] transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#F5F3EF] group-hover:text-[#E8D2A3] transition-colors mb-4">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#92908C] leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="mb-10">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A96E] mb-4">
                      Scope &amp; Deliverables
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-[#F5F3EF]/85"
                        >
                          <span
                            aria-hidden="true"
                            className="w-3 h-px bg-[#C9A96E]/70 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => onSelectService(service.projectTypeOption)}
                  className="w-full py-3.5 px-5 border border-[#C9A96E]/35 group-hover:border-[#C9A96E] flex items-center justify-between text-xs tracking-[0.18em] uppercase text-[#E8D2A3] group-hover:bg-[#C9A96E] group-hover:text-[#080808] transition-all duration-200 cursor-pointer"
                >
                  <span className="whitespace-nowrap">Discuss This Service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
