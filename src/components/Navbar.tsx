import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({activeSection, onNavigate}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080808]/92 backdrop-blur-md border-b border-[#C9A96E]/20 py-3.5'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#F5F3EF] hover:text-[#E8D2A3] transition-colors whitespace-nowrap shrink-0"
          >
            YB<span className="text-[#C9A96E]">.</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative text-xs tracking-[0.18em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 py-1 ${
                    isActive
                      ? 'text-[#E8D2A3]'
                      : 'text-[#92908C] hover:text-[#F5F3EF]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#C9A96E] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium text-[#E8D2A3] border border-[#C9A96E]/55 hover:bg-[#C9A96E] hover:text-[#080808] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              LET&apos;S TALK
            </a>

            {/* Animated Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-1.5 border border-[#C9A96E]/30 bg-[#101010]/70 hover:border-[#C9A96E] transition-colors cursor-pointer"
            >
              <span
                className={`block w-5 h-px bg-[#F5F3EF] transition-transform duration-200 ${
                  mobileOpen ? 'translate-y-[3.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-5 h-px bg-[#C9A96E] transition-opacity duration-200 ${
                  mobileOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block w-5 h-px bg-[#F5F3EF] transition-transform duration-200 ${
                  mobileOpen ? '-translate-y-[3.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            className="fixed inset-0 z-30 lg:hidden bg-[#080808]/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-10 px-8"
          >
            <nav className="flex flex-col gap-5">
              {siteConfig.navigation.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={{opacity: 0, x: -16}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.25, delay: idx * 0.04}}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-baseline justify-between py-2 border-b border-[#C9A96E]/15 font-serif text-2xl tracking-wide transition-colors ${
                      isActive ? 'text-[#E8D2A3]' : 'text-[#F5F3EF] hover:text-[#C9A96E]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-[#92908C] tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex flex-col gap-4 pt-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contact');
                }}
                className="w-full py-3.5 text-center text-xs tracking-[0.2em] uppercase font-medium bg-[#C9A96E] text-[#080808] hover:bg-[#E8D2A3] transition-colors"
              >
                LET&apos;S TALK
              </a>
              <div className="flex items-center justify-between text-xs text-[#92908C] tracking-wider">
                <span>{siteConfig.brand.fullName}</span>
                <span>{siteConfig.brand.location}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
