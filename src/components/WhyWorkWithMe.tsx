import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

export function WhyWorkWithMe() {
  return (
    <section
      aria-labelledby="why-work-heading"
      className="relative py-24 sm:py-28 bg-[#101010] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4">
              Why Work With Me
            </p>
            <h2
              id="why-work-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F5F3EF] leading-[1.12] mb-6"
            >
              THE DETAILS MAKE THE DIFFERENCE.
            </h2>
            <p className="text-sm sm:text-base text-[#92908C] leading-relaxed max-w-md">
              Working directly with an independent developer means your vision
              never gets lost between account managers and handoffs.
            </p>
          </motion.div>

          {/* Right 4 Principles Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {siteConfig.principles.map((principle, idx) => (
              <motion.div
                key={principle.number}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/55 transition-colors duration-300 p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <span className="font-serif text-2xl text-[#C9A96E]/80 group-hover:text-[#E8D2A3] transition-colors tabular-nums">
                  {principle.number}
                </span>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl tracking-wide text-[#F5F3EF] mb-2.5">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-[#92908C] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
