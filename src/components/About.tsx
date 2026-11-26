import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {YBMonogram} from './YBMonogram';

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#101010] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl mb-16 sm:mb-20"
        >
          <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4 tabular-nums">
            01 — THE PERSON BEHIND THE CODE
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F3EF] leading-[1.12]">
            MORE THAN CODE. A PASSION FOR DIGITAL CRAFT.
          </h2>
        </motion.div>

        {/* Main Profile Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Monogram Artwork & Philosophy */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 bg-[#141414] border border-[#C9A96E]/20 p-8 sm:p-10 flex flex-col justify-between gap-10"
          >
            <div className="flex items-center justify-between border-b border-[#C9A96E]/15 pb-6">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A96E]">
                  Identity
                </p>
                <p className="font-serif text-xl text-[#F5F3EF] mt-1">
                  {siteConfig.brand.fullName}
                </p>
              </div>
              <span className="text-xs tracking-[0.18em] uppercase text-[#92908C]">
                {siteConfig.brand.location}
              </span>
            </div>

            <div className="py-4 flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#C9A96E]/10 blur-3xl rounded-full"
                />
                <YBMonogram size="xl" />
              </div>
            </div>

            <div className="border-t border-[#C9A96E]/15 pt-6">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A96E] mb-3">
                Personal Philosophy
              </p>
              <blockquote className="font-serif italic text-lg sm:text-xl text-[#E8D2A3] leading-relaxed">
                &ldquo;{siteConfig.brand.philosophy}&rdquo;
              </blockquote>
            </div>
          </motion.div>

          {/* Right Column: Narrative & Editable Core Capabilities */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between gap-12"
          >
            <div className="space-y-6 text-base sm:text-lg leading-relaxed text-[#92908C]">
              <p className="text-[#F5F3EF] text-lg sm:text-xl leading-relaxed">
                I&apos;m Yassin Boukassoula, an aspiring independent web developer
                from Tunisia.
              </p>
              <p>
                I&apos;m passionate about technology, modern design and creating
                digital experiences that combine beauty with functionality.
              </p>
              <p>
                My approach is simple: understand the vision, focus on the
                details and create a website that reflects the identity and
                ambitions of each business.
              </p>
              <p>
                I&apos;m constantly learning, experimenting and improving my
                skills to deliver better digital experiences.
              </p>
            </div>

            {/* Editable Skills Grid (driven by src/config/siteConfig.ts) */}
            <div className="pt-8 border-t border-[#C9A96E]/15">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
                <h3 className="text-xs tracking-[0.24em] uppercase text-[#C9A96E]">
                  Core Disciplines &amp; Capabilities
                </h3>
                <span className="text-xs text-[#92908C]">
                  Focused front-end foundation
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {siteConfig.skills.map((skill, index) => (
                  <div
                    key={skill.id}
                    className="group py-3.5 border-b border-[#C9A96E]/15 hover:border-[#C9A96E]/45 transition-colors duration-200 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[#F5F3EF] group-hover:text-[#E8D2A3] transition-colors">
                        {skill.name}
                      </p>
                      <p className="text-xs text-[#92908C] mt-1">
                        {skill.focus}
                      </p>
                    </div>
                    <span className="text-xs text-[#C9A96E]/70 tabular-nums shrink-0 pt-0.5">
                      0{index + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
