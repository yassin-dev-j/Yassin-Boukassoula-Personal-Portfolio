import {useEffect, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

interface ContactProps {
  preselectedProjectType: string;
}

interface FormValues {
  fullName: string;
  email: string;
  businessName: string;
  projectType: string;
  budgetRange: string;
  description: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  description?: string;
}

const projectTypeOptions = [
  'Business / Corporate Website',
  'Landing Page Design',
  'E-Commerce Storefront',
  'Personal / Portfolio Website',
  'Website Redesign Concept',
];

const budgetOptions = [
  'Prefer to discuss directly',
  'Starter Website Scope',
  'Standard Business Scope',
  'Custom / E-Commerce Scope',
];

export function Contact({preselectedProjectType}: ContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    businessName: '',
    projectType: preselectedProjectType || projectTypeOptions[0],
    budgetRange: budgetOptions[0],
    description: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (preselectedProjectType) {
      setValues((prev) => ({...prev, projectType: preselectedProjectType}));
    }
  }, [preselectedProjectType]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback via temporary textarea if clipboard permission is blocked
      const input = document.createElement('input');
      input.value = siteConfig.contact.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.projectType.trim()) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!values.description.trim() || values.description.trim().length < 15) {
      nextErrors.description =
        'Please share a short project description (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const subject = `Project Inquiry: ${values.projectType} — ${values.fullName.trim()}`;
    const bodyLines = [
      `Hello Yassin,`,
      ``,
      `I would like to discuss a new website project with you.`,
      ``,
      `--- PROJECT INQUIRY DETAILS ---`,
      `Full Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Business Name: ${values.businessName.trim() || 'Not specified'}`,
      `Project Type: ${values.projectType}`,
      `Budget Scope: ${values.budgetRange || 'Not specified'}`,
      ``,
      `Project Description:`,
      values.description.trim(),
    ];

    const bodyText = bodyLines.join('\n');
    const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedSummary(bodyText);
    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopiedInquiry(true);
      window.setTimeout(() => setCopiedInquiry(false), 2400);
    } catch {
      // ignore if clipboard fails
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#101010] border-t border-[#C9A96E]/15"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl mb-16"
        >
          <p className="text-xs tracking-[0.24em] uppercase text-[#C9A96E] mb-4">
            Get In Touch
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#F5F3EF] leading-[1.1] mb-4">
            HAVE A PROJECT IN MIND?
          </h2>
          <p className="font-serif italic text-xl sm:text-2xl text-[#E8D2A3] mb-5">
            Let&apos;s create something extraordinary together.
          </p>
          <p className="text-sm sm:text-base text-[#92908C] leading-relaxed max-w-2xl">
            Whether you&apos;re launching a new business, improving your online
            presence or looking for a modern website, I&apos;d love to hear
            about your project.
          </p>
        </motion.div>

        {/* Three Interactive Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {/* WhatsApp Card (Especially Prominent) */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-50px'}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="bg-[#141414] border border-[#C9A96E]/60 p-7 sm:p-8 flex flex-col justify-between gap-7 shadow-[0_0_40px_rgba(201,169,110,0.06)]"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 flex items-center justify-center bg-[#C9A96E]/15 border border-[#C9A96E]/45 text-[#E8D2A3]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#E8D2A3]">
                  Fastest Direct Reply
                </span>
              </div>

              <h3 className="text-xs tracking-[0.22em] uppercase text-[#92908C] mb-2">
                WhatsApp
              </h3>
              <p className="font-serif text-2xl text-[#F5F3EF] tracking-wide tabular-nums">
                {siteConfig.contact.whatsappDisplay}
              </p>
              <p className="text-xs text-[#92908C] mt-2 leading-relaxed">
                Start a direct conversation on WhatsApp with a pre-filled
                project introduction.
              </p>
            </div>

            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 bg-[#C9A96E] text-[#080808] hover:bg-[#E8D2A3] transition-colors flex items-center justify-center gap-2.5 text-xs tracking-[0.18em] uppercase font-medium whitespace-nowrap"
            >
              <span>Message on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Email Card */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-50px'}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/50 transition-colors p-7 sm:p-8 flex flex-col justify-between gap-7"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 flex items-center justify-center border border-[#C9A96E]/30 text-[#E8D2A3]">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#92908C]">
                  Direct Email
                </span>
              </div>

              <h3 className="text-xs tracking-[0.22em] uppercase text-[#92908C] mb-2">
                Email Address
              </h3>
              <p className="font-serif text-xl sm:text-2xl text-[#F5F3EF] break-all">
                {siteConfig.contact.email}
              </p>
              <p className="text-xs text-[#92908C] mt-2 leading-relaxed">
                Send detailed project briefs, references, or general inquiries.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="py-3 px-4 border border-[#C9A96E]/35 hover:border-[#E8D2A3] text-xs tracking-[0.15em] uppercase text-[#F5F3EF] hover:text-[#E8D2A3] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#E8D2A3]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={siteConfig.contact.emailHref}
                className="py-3 px-4 border border-[#C9A96E]/35 bg-[#C9A96E]/10 hover:bg-[#C9A96E] hover:text-[#080808] text-xs tracking-[0.15em] uppercase text-[#E8D2A3] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          </motion.div>

          {/* Facebook Card */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-50px'}}
            transition={{duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
            className="bg-[#141414] border border-[#C9A96E]/20 hover:border-[#C9A96E]/50 transition-colors p-7 sm:p-8 flex flex-col justify-between gap-7"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 flex items-center justify-center border border-[#C9A96E]/30 text-[#E8D2A3]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <path
                      d="M15 3H12C9.79 3 8 4.79 8 7V10H5V14H8V21H12V14H15L16 10H12V7C12 6.45 12.45 6 13 6H16V3H15Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#92908C]">
                  Social Profile
                </span>
              </div>

              <h3 className="text-xs tracking-[0.22em] uppercase text-[#92908C] mb-2">
                Facebook
              </h3>
              <p className="font-serif text-2xl text-[#F5F3EF]">
                Yassin Boukassoula
              </p>
              <p className="text-xs text-[#92908C] mt-2 leading-relaxed">
                Connect or send a direct message via Facebook Messenger.
              </p>
            </div>

            <a
              href={siteConfig.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 border border-[#C9A96E]/35 hover:border-[#E8D2A3] hover:bg-[#C9A96E] hover:text-[#080808] text-xs tracking-[0.18em] uppercase text-[#E8D2A3] transition-colors flex items-center justify-center gap-2.5 whitespace-nowrap"
            >
              <span>Open Facebook Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Project Inquiry Form */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-50px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="bg-[#141414] border border-[#C9A96E]/20 p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#C9A96E]">
                Project Inquiry Brief
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EF] leading-snug">
                Tell Me About Your Website Vision.
              </h3>
              <p className="text-sm text-[#92908C] leading-relaxed">
                Complete this short brief to prepare an organized email draft
                addressed directly to{' '}
                <span className="text-[#E8D2A3]">
                  {siteConfig.contact.email}
                </span>
                .
              </p>

              <div className="pt-4 border-t border-[#C9A96E]/15 space-y-2 text-xs text-[#92908C]">
                <p>Based in Tunisia · Available for local &amp; international projects</p>
                <p>
                  Prefer instant messaging?{' '}
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E8D2A3] underline underline-offset-4 hover:text-[#F5F3EF]"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs tracking-[0.16em] uppercase text-[#E8D2A3] mb-2"
                    >
                      Full Name <span className="text-[#C9A96E]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({...values, fullName: e.target.value});
                        if (errors.fullName)
                          setErrors({...errors, fullName: undefined});
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'error-fullName' : undefined
                      }
                      placeholder="Your full name"
                      className="w-full px-4 py-3.5 bg-[#0B0B0B] border border-[#C9A96E]/25 focus:border-[#C9A96E] text-sm text-[#F5F3EF] placeholder:text-[#92908C]/60 outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p
                        id="error-fullName"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-[#E8A598]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs tracking-[0.16em] uppercase text-[#E8D2A3] mb-2"
                    >
                      Email Address <span className="text-[#C9A96E]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => {
                        setValues({...values, email: e.target.value});
                        if (errors.email)
                          setErrors({...errors, email: undefined});
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'error-email' : undefined
                      }
                      placeholder="you@company.com"
                      className="w-full px-4 py-3.5 bg-[#0B0B0B] border border-[#C9A96E]/25 focus:border-[#C9A96E] text-sm text-[#F5F3EF] placeholder:text-[#92908C]/60 outline-none transition-colors"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs text-[#E8A598]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Business Name (Optional) */}
                  <div>
                    <label
                      htmlFor="inquiry-business"
                      className="block text-xs tracking-[0.16em] uppercase text-[#E8D2A3] mb-2"
                    >
                      Business Name{' '}
                      <span className="text-[#92908C] lowercase">(optional)</span>
                    </label>
                    <input
                      id="inquiry-business"
                      type="text"
                      value={values.businessName}
                      onChange={(e) =>
                        setValues({...values, businessName: e.target.value})
                      }
                      placeholder="Brand or company"
                      className="w-full px-4 py-3.5 bg-[#0B0B0B] border border-[#C9A96E]/25 focus:border-[#C9A96E] text-sm text-[#F5F3EF] placeholder:text-[#92908C]/60 outline-none transition-colors"
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-xs tracking-[0.16em] uppercase text-[#E8D2A3] mb-2"
                    >
                      Project Type <span className="text-[#C9A96E]">*</span>
                    </label>
                    <select
                      id="inquiry-type"
                      value={values.projectType}
                      onChange={(e) =>
                        setValues({...values, projectType: e.target.value})
                      }
                      className="w-full px-4 py-3.5 bg-[#0B0B0B] border border-[#C9A96E]/25 focus:border-[#C9A96E] text-sm text-[#F5F3EF] outline-none transition-colors cursor-pointer"
                    >
                      {projectTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget Range (Optional) */}
                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="block text-xs tracking-[0.16em] uppercase text-[#E8D2A3] mb-2"
                    >
                      Budget Range{' '}
                      <span className="text-[#92908C] lowercase">(optional)</span>
                    </label>
                    <select
                      id="inquiry-budget"
                      value={values.budgetRange}
                      onChange={(e) =>
                        setValues({...values, budgetRange: e.target.value})
                      }
                      className="w-full px-4 py-3.5 bg-[#0B0B0B] border border-[#C9A96E]/25 focus:border-[#C9A96E] text-sm text-[#F5F3EF] outline-none transition-colors cursor-pointer"
                    >
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label
                    htmlFor="inquiry-description"
                    className="block text-xs tracking-[0.16em] uppercase text-[#E8D2A3] mb-2"
                  >
                    Project Description <span className="text-[#C9A96E]">*</span>
                  </label>
                  <textarea
                    id="inquiry-description"
                    rows={4}
                    required
                    value={values.description}
                    onChange={(e) => {
                      setValues({...values, description: e.target.value});
                      if (errors.description)
                        setErrors({...errors, description: undefined});
                    }}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'error-description' : undefined
                    }
                    placeholder="Share your goals, key pages or features needed, and any websites you admire..."
                    className="w-full px-4 py-3.5 bg-[#0B0B0B] border border-[#C9A96E]/25 focus:border-[#C9A96E] text-sm text-[#F5F3EF] placeholder:text-[#92908C]/60 outline-none transition-colors resize-y"
                  />
                  {errors.description && (
                    <p
                      id="error-description"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-[#E8A598]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C9A96E] text-[#080808] hover:bg-[#E8D2A3] transition-colors text-xs tracking-[0.2em] uppercase font-medium cursor-pointer whitespace-nowrap"
                  >
                    <span>Prepare Email Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-[#92908C]">
                    Opens your email app addressed to {siteConfig.contact.email}.
                  </p>
                </div>

                {/* Prepared Mailto Confirmation & Copy Fallback */}
                {preparedMailto && (
                  <div
                    role="status"
                    className="mt-6 p-5 bg-[#0B0B0B] border border-[#C9A96E]/45 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs tracking-[0.18em] uppercase text-[#E8D2A3] font-medium">
                          Email Draft Prepared
                        </p>
                        <p className="text-xs sm:text-sm text-[#92908C] mt-1">
                          Your default email application has been prompted with
                          your project brief for{' '}
                          <span className="text-[#F5F3EF]">
                            {siteConfig.contact.email}
                          </span>
                          . If it did not open automatically, use the actions
                          below.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={preparedMailto}
                        className="px-4 py-2.5 bg-[#C9A96E] text-[#080808] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#E8D2A3] transition-colors whitespace-nowrap"
                      >
                        Open Email Client
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="px-4 py-2.5 border border-[#C9A96E]/35 text-[#F5F3EF] hover:border-[#E8D2A3] text-xs tracking-[0.16em] uppercase transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                      >
                        {copiedInquiry ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#E8D2A3]" />
                            <span>Brief Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Brief Text</span>
                          </>
                        )}
                      </button>
                      <a
                        href={`https://wa.me/${
                          siteConfig.contact.whatsappNumber
                        }?text=${encodeURIComponent(preparedSummary)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 border border-[#C9A96E]/35 text-[#E8D2A3] hover:bg-[#C9A96E]/10 text-xs tracking-[0.16em] uppercase transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp Instead</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
