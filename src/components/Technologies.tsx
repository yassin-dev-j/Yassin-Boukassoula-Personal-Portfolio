import type {ReactNode} from 'react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

function TechIcon({id}: {id: string}): ReactNode {
  switch (id) {
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M4 3L5.4 19.2L12 21L18.6 19.2L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M16 7.5H8.5L9 11.5H15L14.5 15.5L12 16.3L9.5 15.5L9.3 13.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M4 3L5.4 19.2L12 21L18.6 19.2L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8 7.5H16L15.3 11.5H9.2M15.3 11.5L14.6 15.5L12 16.3L9.4 15.5L9.2 13.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M10.5 11V16C10.5 17 9.7 17.6 8.6 17.6C7.8 17.6 7.2 17.2 7 16.7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M16.8 12.2C16.4 11.4 15.6 11 14.8 11C13.8 11 13.2 11.6 13.2 12.4C13.2 13.4 14.1 13.8 15.1 14.2C16.1 14.6 17 15.1 17 16.2C17 17.1 16.1 17.7 14.9 17.7C13.9 17.7 13.1 17.2 12.7 16.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'responsive':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <rect
            x="2.5"
            y="4.5"
            width="14"
            height="11"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M6.5 19.5H12.5M9.5 15.5V19.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <rect
            x="15.5"
            y="9"
            width="6"
            height="10.5"
            fill="#141414"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="8.5" r="1.4" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="12" cy="15.5" r="1.4" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="15.5" cy="12" r="1.4" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M12 9.9V14.1M13 9.5L14.6 11"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 9 21.02C9.47 21.1 9.65 20.81 9.65 20.56V18.85C7 19.43 6.44 17.73 6.44 17.73C6 16.63 5.38 16.34 5.38 16.34C4.52 15.75 5.45 15.76 5.45 15.76C6.4 15.83 6.91 16.74 6.91 16.74C7.75 18.18 9.12 17.77 9.68 17.53C9.76 16.92 10.01 16.5 10.28 16.27C8.16 16.03 5.94 15.21 5.94 11.57C5.94 10.53 6.31 9.68 6.92 9.01C6.82 8.77 6.5 7.8 7.01 6.49C7.01 6.49 7.81 6.23 9.63 7.46C10.39 7.25 11.2 7.14 12 7.14C12.8 7.14 13.61 7.25 14.37 7.46C16.19 6.23 16.99 6.49 16.99 6.49C17.5 7.8 17.18 8.77 17.08 9.01C17.69 9.68 18.06 10.53 18.06 11.57C18.06 15.22 15.83 16.03 13.71 16.26C14.05 16.55 14.35 17.12 14.35 18V20.56C14.35 20.82 14.53 21.11 15.01 21.02C18.78 19.76 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M8.5 3.5H12V9.5H8.5C6.84 9.5 5.5 8.16 5.5 6.5C5.5 4.84 6.84 3.5 8.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M12 3.5H15.5C17.16 3.5 18.5 4.84 18.5 6.5C18.5 8.16 17.16 9.5 15.5 9.5H12V3.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8.5 9.5H12V15.5H8.5C6.84 15.5 5.5 14.16 5.5 12.5C5.5 10.84 6.84 9.5 8.5 9.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8.5 15.5H12V18.5C12 20.16 10.66 21.5 9 21.5C7.34 21.5 6 20.16 6 18.5C6 16.84 7.12 15.5 8.5 15.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="15.25" cy="12.5" r="3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    default:
      // VS Code
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M16.5 3L20.5 5V19L16.5 21L7.5 14L4 16.5L2.5 15.2L6.2 12L2.5 8.8L4 7.5L7.5 10L16.5 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 7.8L11.2 12L16.5 16.2V7.8Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function Technologies() {
  return (
    <section
      aria-labelledby="technologies-heading"
      className="relative py-24 sm:py-28 bg-[#080808] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4">
              Core Toolset
            </p>
            <h2
              id="technologies-heading"
              className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F5F3EF] leading-[1.15]"
            >
              TOOLS THAT TURN IDEAS INTO REALITY.
            </h2>
          </div>
          <p className="text-sm text-[#92908C] max-w-sm leading-relaxed">
            Essential front-end technologies and design tools I work with daily
            to craft clean, maintainable websites.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {siteConfig.technologies.map((tech, idx) => (
            <motion.div
              key={tech.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{
                duration: 0.45,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#141414] border border-[#C9A96E]/15 hover:border-[#C9A96E]/65 transition-all duration-300 p-6 sm:p-7 flex flex-col items-start justify-between gap-5"
            >
              <div className="text-[#92908C] group-hover:text-[#C9A96E] transition-colors duration-300">
                <TechIcon id={tech.id} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-medium text-[#F5F3EF] group-hover:text-[#E8D2A3] transition-colors">
                  {tech.name}
                </h3>
                <p className="text-xs text-[#92908C] mt-1">{tech.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
