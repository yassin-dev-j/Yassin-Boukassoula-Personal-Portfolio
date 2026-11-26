import {ArrowUp} from 'lucide-react';
import {siteConfig} from '../config/siteConfig';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const footerNav = [
  {label: 'HOME', id: 'home'},
  {label: 'ABOUT', id: 'about'},
  {label: 'SERVICES', id: 'services'},
  {label: 'WORK', id: 'work'},
  {label: 'CONTACT', id: 'contact'},
];

export function Footer({onNavigate}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#080808] border-t border-[#C9A96E]/20 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#C9A96E]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-serif text-2xl tracking-wider text-[#F5F3EF] hover:text-[#E8D2A3] transition-colors"
            >
              YB<span className="text-[#C9A96E]">.</span> DIGITAL
            </a>
            <p className="text-sm text-[#92908C] max-w-sm leading-relaxed">
              {siteConfig.brand.footerTagline}
            </p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E]">
              {siteConfig.brand.location}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A96E]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-xs tracking-[0.18em] uppercase text-[#92908C] hover:text-[#E8D2A3] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Direct Contact Links */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#C9A96E]">
                Connect
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="text-xs tracking-[0.18em] uppercase text-[#92908C] hover:text-[#E8D2A3] transition-colors"
                  >
                    EMAIL — {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.18em] uppercase text-[#92908C] hover:text-[#E8D2A3] transition-colors"
                  >
                    FACEBOOK
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs tracking-[0.18em] uppercase text-[#92908C] hover:text-[#E8D2A3] transition-colors"
                  >
                    WHATSAPP — {siteConfig.contact.whatsappDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#C9A96E]/30 hover:border-[#E8D2A3] text-xs tracking-[0.18em] uppercase text-[#E8D2A3] transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] tracking-[0.18em] uppercase text-[#92908C]">
          <p>
            &copy; {currentYear} YASSIN BOUKASSOULA. ALL RIGHTS RESERVED.
          </p>
          <p>TUNISIA · INDEPENDENT WEB DEVELOPER</p>
        </div>
      </div>
    </footer>
  );
}
