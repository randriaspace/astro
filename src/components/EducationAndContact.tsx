import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { ResumeData, UiCopy } from '../data/resumeData';
import {
  FlaticonBrandsGithub,
  FlaticonBrandsLinkedinCircle,
  ThinRoundedPaperPlane,
} from './ThinRoundedIcons';

interface EducationAndContactProps {
  data: ResumeData;
  copy: UiCopy;
}

export function EducationAndContact({ data, copy }: EducationAndContactProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const c = copy.contactSection;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError(c.formError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Contact & Collaboration */}
      <section
        id="contact"
        className="py-20 md:py-28 bg-[#FFFFFF] dark:bg-[#13111C] border-b border-[#E3DFEC] dark:border-[#282438] scroll-mt-16"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2 inline-flex items-center gap-2">
                <ThinRoundedPaperPlane className="w-5 h-5 shrink-0" />
                <span>{c.kicker}</span>
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
                style={{ textWrap: 'balance' }}
              >
                {c.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#534E63] dark:text-[#A6A0BA]">
                {c.lead}
              </p>

              {/* Contact Channels with Centered Circular Box Backgrounds */}
              <div className="mt-8 pt-6 border-t border-[#E3DFEC] dark:border-[#282438] space-y-4">
                {/* Direct Email */}
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] text-[#5B2C8E] dark:text-[#C09BFF] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-xs text-[#716B82] dark:text-[#A6A0BA] mb-0.5">
                      {c.emailLabel}
                    </span>
                    <a
                      href={`mailto:${data.email}`}
                      className="text-base font-medium text-[#12101B] dark:text-[#F6F4FA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors break-all"
                    >
                      {data.email}
                    </a>
                  </div>
                </div>

                {/* Direct Phone */}
                {data.phone && (
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] text-[#5B2C8E] dark:text-[#C09BFF] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" strokeWidth={1.8} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#716B82] dark:text-[#A6A0BA] mb-0.5">
                        {c.phoneLabel}
                      </span>
                      <a
                        href={`tel:${data.phone.replace(/\s+/g, '')}`}
                        className="text-sm font-mono tabular-nums font-medium text-[#12101B] dark:text-[#F6F4FA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors"
                      >
                        {data.phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] text-[#5B2C8E] dark:text-[#C09BFF] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <span className="block text-xs text-[#716B82] dark:text-[#A6A0BA] mb-0.5">
                      Location
                    </span>
                    <span className="text-sm font-medium text-[#12101B] dark:text-[#F6F4FA]">
                      {data.location}
                    </span>
                  </div>
                </div>

                {/* Social Profiles without redundant circle background, using filled circular Flaticon brand marks */}
                <div className="pt-4 border-t border-[#E3DFEC] dark:border-[#282438] flex flex-wrap items-center gap-5 text-sm font-medium">
                  <a
                    href={data.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2.5 text-[#534E63] dark:text-[#A6A0BA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FlaticonBrandsGithub className="w-5 h-5 text-[#5B2C8E] dark:text-[#C09BFF] group-hover:scale-110 transition-transform duration-150 shrink-0" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>

                  <a
                    href={data.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2.5 text-[#534E63] dark:text-[#A6A0BA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FlaticonBrandsLinkedinCircle className="w-5 h-5 text-[#5B2C8E] dark:text-[#C09BFF] group-hover:scale-110 transition-transform duration-150 shrink-0" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F7F6FA] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl p-6 sm:p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-10 text-center space-y-3"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#5B2C8E]/10 dark:bg-[#C09BFF]/15 text-[#5B2C8E] dark:text-[#C09BFF] flex items-center justify-center">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#12101B] dark:text-[#F6F4FA]">
                      {c.sentTitle} {data.name}
                    </h3>
                    <p className="text-sm text-[#534E63] dark:text-[#A6A0BA] max-w-md mx-auto">
                      {c.sentLead} {senderName}.{' '}
                      <a
                        href={`mailto:${data.email}`}
                        className="text-[#5B2C8E] dark:text-[#C09BFF] underline"
                      >
                        {data.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-lg hover:bg-[#EFEDF5] dark:hover:bg-[#262136] transition-colors"
                    >
                      <Send className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF]" />
                      <span>{c.sendAnother}</span>
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] mb-2"
                        >
                          <User className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF]" strokeWidth={1.6} />
                          <span>{c.formName}</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder={c.formNamePlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-lg text-[#12101B] dark:text-[#F6F4FA] placeholder:text-[#A6A0BA] dark:placeholder:text-[#534E63] focus:outline-none focus:border-[#5B2C8E] dark:focus:border-[#9D6BFF] focus:ring-2 focus:ring-[#5B2C8E]/15 transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] mb-2"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF]" strokeWidth={1.6} />
                          <span>{c.formEmail}</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder={c.formEmailPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-lg text-[#12101B] dark:text-[#F6F4FA] placeholder:text-[#A6A0BA] dark:placeholder:text-[#534E63] focus:outline-none focus:border-[#5B2C8E] dark:focus:border-[#9D6BFF] focus:ring-2 focus:ring-[#5B2C8E]/15 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] mb-2"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF]" strokeWidth={1.6} />
                        <span>{c.formMessage}</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={c.formMessagePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-lg text-[#12101B] dark:text-[#F6F4FA] placeholder:text-[#A6A0BA] dark:placeholder:text-[#534E63] focus:outline-none focus:border-[#5B2C8E] dark:focus:border-[#9D6BFF] focus:ring-2 focus:ring-[#5B2C8E]/15 transition-colors resize-none"
                      />
                    </div>

                    {error && <p className="text-xs text-red-600 dark:text-red-400 font-medium">{error}</p>}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#716B82] dark:text-[#A6A0BA]">
                        <Clock className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF] shrink-0" strokeWidth={1.6} />
                        <span>{c.responseSla}</span>
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
                      >
                        <span>{c.send}</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="py-10 bg-[#F7F6FA] dark:bg-[#0B0A10] no-print">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-[#716B82] dark:text-[#A6A0BA]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1.5">
            <span className="font-medium text-[#12101B] dark:text-[#F6F4FA]">
              © {new Date().getFullYear()} {data.name}
            </span>
            <span aria-hidden="true" className="text-[#CFC8DF] dark:text-[#3E3854]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF] shrink-0" strokeWidth={1.6} />
              <span>{data.location}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${data.email}`}
              aria-label={data.email}
              className="inline-flex items-center gap-1.5 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors font-medium whitespace-nowrap shrink-0"
            >
              <div className="w-6 h-6 rounded-full bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] flex items-center justify-center shrink-0">
                <Mail className="w-3 h-3 text-[#5B2C8E] dark:text-[#C09BFF]" strokeWidth={1.6} />
              </div>
              <span>Email</span>
            </a>

            {data.phone && (
              <a
                href={`tel:${data.phone.replace(/\s+/g, '')}`}
                aria-label={data.phone}
                className="inline-flex items-center gap-1.5 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors font-mono tabular-nums font-medium whitespace-nowrap shrink-0"
              >
                <div className="w-6 h-6 rounded-full bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] flex items-center justify-center shrink-0">
                  <Phone className="w-3 h-3 text-[#5B2C8E] dark:text-[#C09BFF]" strokeWidth={1.6} />
                </div>
                <span className="hidden md:inline">{data.phone}</span>
              </a>
            )}

            <a
              href={data.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors font-medium whitespace-nowrap shrink-0"
            >
              <FlaticonBrandsGithub className="w-4 h-4 text-[#5B2C8E] dark:text-[#C09BFF] shrink-0" />
              <span>GitHub</span>
            </a>

            <a
              href={data.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors font-medium whitespace-nowrap shrink-0"
            >
              <FlaticonBrandsLinkedinCircle className="w-4 h-4 text-[#5B2C8E] dark:text-[#C09BFF] shrink-0" />
              <span>LinkedIn</span>
            </a>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll to top"
              title="Scroll to top"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] text-[#534E63] dark:text-[#A6A0BA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] hover:border-[#5B2C8E]/40 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
            >
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
