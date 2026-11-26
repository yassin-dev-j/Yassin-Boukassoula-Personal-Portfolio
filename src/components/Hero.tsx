import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {YBMonogram} from './YBMonogram';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({onNavigate}: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    interface Particle {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      alpha: number;
    }

    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      const count = Math.min(34, Math.max(14, Math.floor(width / 48)));
      particles = Array.from({length: count}, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.5,
        vx: (Math.random() - 0.5) * 0.16,
        vy: -Math.random() * 0.22 - 0.05,
        alpha: Math.random() * 0.45 + 0.15,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 169, 110, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pt-32 sm:pb-12 overflow-hidden bg-[#080808]"
    >
      {/* Ambient Radial Illumination & Subtle Gold Particles */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#C9A96E]/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#E8D2A3]/[0.04] blur-[120px]" />
        <canvas ref={canvasRef} className="w-full h-full opacity-80" />
      </div>

      {/* Subtle Thin Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 max-w-7xl mx-auto px-6 md:px-10 pointer-events-none"
      >
        <div className="h-full border-x border-[#C9A96E]/[0.06]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:py-6">
            <motion.p
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="text-xs tracking-[0.26em] uppercase text-[#C9A96E] mb-6"
            >
              {siteConfig.brand.heroLabel}
            </motion.p>

            <motion.h1
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="font-serif text-[2.2rem] sm:text-[3rem] lg:text-[3.55rem] xl:text-[3.85rem] leading-[1.08] font-medium tracking-tight text-[#F5F3EF] max-w-3xl mb-7"
            >
              I CREATE{' '}
              <span className="text-[#E8D2A3] italic font-normal">
                DIGITAL EXPERIENCES
              </span>{' '}
              THAT MAKE BRANDS STAND OUT.
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="text-base sm:text-lg leading-relaxed text-[#92908C] max-w-xl mb-10"
            >
              I&apos;m Yassin Boukassoula, an independent web developer passionate
              about building elegant, modern and high-performing websites. I help
              businesses transform their ideas into powerful digital experiences.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('work');
                }}
                className="inline-flex items-center gap-3 px-7 py-4 text-xs tracking-[0.2em] uppercase font-medium bg-[#C9A96E] text-[#080808] hover:bg-[#E8D2A3] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-3 px-7 py-4 text-xs tracking-[0.2em] uppercase font-medium text-[#F5F3EF] border border-[#C9A96E]/35 hover:border-[#E8D2A3] hover:text-[#E8D2A3] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>LET&apos;S BUILD SOMETHING</span>
              </a>
            </motion.div>

            {/* Quiet Tagline Row */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              transition={{duration: 0.7, delay: 0.34}}
              className="mt-12 pt-6 border-t border-[#C9A96E]/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#92908C] tracking-[0.14em] uppercase"
            >
              <span>{siteConfig.brand.wordmark}</span>
              <span aria-hidden="true" className="text-[#C9A96E]/50">
                ·
              </span>
              <span>{siteConfig.brand.secondaryTagline}</span>
            </motion.div>
          </div>

          {/* Right Column: Visual Architectural Composition */}
          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 relative flex items-stretch"
          >
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:h-full bg-[#101010] border border-[#C9A96E]/20 overflow-hidden group">
              {/* Decorative Corner Hairlines */}
              <div
                aria-hidden="true"
                className="absolute inset-4 border border-[#C9A96E]/15 pointer-events-none z-20"
              />

              {!imgError ? (
                <img
                  src={siteConfig.heroImage}
                  alt="Minimalist matte black basalt and brushed champagne gold rings architectural composition for YB. Digital"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#1A1610] p-8">
                  <YBMonogram size="xl" animated />
                </div>
              )}

              {/* Scrim for guaranteed legibility */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent z-10"
              />

              {/* Animated YB Monogram & Wordmark Caption */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A96E] mb-1">
                    Yassin Boukassoula
                  </p>
                  <p className="font-serif text-lg text-[#F5F3EF] tracking-wide">
                    Digital Craft &amp; Web Architecture
                  </p>
                </div>
                <YBMonogram size="sm" animated className="shrink-0" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pt-10 flex items-center justify-between">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('about');
          }}
          className="inline-flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#92908C] hover:text-[#E8D2A3] transition-colors group"
        >
          <span className="w-7 h-7 flex items-center justify-center border border-[#C9A96E]/30 group-hover:border-[#E8D2A3] transition-colors">
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <span className="hidden sm:inline-block text-[11px] tracking-[0.2em] uppercase text-[#92908C]">
          {siteConfig.brand.primaryTagline}
        </span>
      </div>
    </section>
  );
}
