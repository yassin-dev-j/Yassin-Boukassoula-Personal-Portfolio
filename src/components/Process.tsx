import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

export function Process() {
  return (
    <section
      id="process"
      className="relative py-24 sm:py-32 bg-[#080808] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl mb-16 sm:mb-20"
        >
          <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4 tabular-nums">
            04 — THE PROCESS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F3EF] leading-[1.12]">
            FROM IDEA TO DIGITAL REALITY.
          </h2>
        </motion.div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting Horizontal Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-[22px] left-0 right-0 h-px bg-[#C9A96E]/25"
          />

          <div className="grid grid-cols-4 gap-8">
            {siteConfig.process.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-60px'}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative pt-12"
              >
                {/* Node Marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-11 h-11 bg-[#080808] border border-[#C9A96E]/45 group-hover:border-[#E8D2A3] group-hover:bg-[#C9A96E] flex items-center justify-center transition-colors duration-300"
                >
                  <span className="font-serif text-sm text-[#E8D2A3] group-hover:text-[#080808] tabular-nums transition-colors duration-300">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif text-xl tracking-wide text-[#F5F3EF] group-hover:text-[#E8D2A3] transition-colors mt-4 mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[#92908C] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-14 space-y-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-px bg-[#C9A96E]/25"
          />

          {siteConfig.process.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative pb-2"
            >
              <div
                aria-hidden="true"
                className="absolute -left-14 top-0 w-10 h-10 bg-[#080808] border border-[#C9A96E]/45 flex items-center justify-center"
              >
                <span className="font-serif text-sm text-[#E8D2A3] tabular-nums">
                  {step.number}
                </span>
              </div>

              <h3 className="font-serif text-xl tracking-wide text-[#F5F3EF] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#92908C] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
