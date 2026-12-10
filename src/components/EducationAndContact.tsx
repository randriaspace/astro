import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Send } from 'lucide-react';
import { ResumeData, UiCopy } from '../data/resumeData';
import { ThinRoundedPaperPlane } from './ThinRoundedIcons';

interface EducationAndContactProps {
  data: ResumeData;
  copy: UiCopy;
}

export function EducationAndContact({ data, copy }: EducationAndContactProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const c = copy.contactSection;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError(c.formError);
      return;
    }
    setError('');
    setSubmitted(true);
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

              <div className="mt-8 pt-6 border-t border-[#E3DFEC] dark:border-[#282438] space-y-4">
                <div>
                  <span className="block text-xs text-[#716B82] dark:text-[#A6A0BA] mb-1">
                    {c.emailLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${data.email}`}
                      className="text-base font-medium text-[#12101B] dark:text-[#F6F4FA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors"
                    >
                      {data.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#534E63] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA] bg-[#F7F6FA] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF]" />
                          <span className="text-[#5B2C8E] dark:text-[#C09BFF]">{c.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{c.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {data.phone && (
                  <div>
                    <span className="block text-xs text-[#716B82] dark:text-[#A6A0BA] mb-1">
                      {c.phoneLabel}
                    </span>
                    <a
                      href={`tel:${data.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-mono tabular-nums font-medium text-[#12101B] dark:text-[#F6F4FA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors"
                    >
                      {data.phone}
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-medium text-[#534E63] dark:text-[#A6A0BA]">
                  <a
                    href={data.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href={data.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors"
                  >
                    LinkedIn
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
                    <div className="w-10 h-10 mx-auto rounded-full bg-[#5B2C8E]/10 dark:bg-[#C09BFF]/15 text-[#5B2C8E] dark:text-[#C09BFF] flex items-center justify-center">
                      <Check className="w-5 h-5" />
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
                      className="mt-4 inline-flex items-center px-4 py-2 text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-lg hover:bg-[#EFEDF5] dark:hover:bg-[#262136] transition-colors"
                    >
                      {c.sendAnother}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] mb-2"
                        >
                          {c.formName}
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
                          className="block text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] mb-2"
                        >
                          {c.formEmail}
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
                        className="block text-xs font-medium text-[#12101B] dark:text-[#F6F4FA] mb-2"
                      >
                        {c.formMessage}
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

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-[#716B82] dark:text-[#A6A0BA]">
                        {c.responseSla}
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
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#716B82] dark:text-[#A6A0BA]">
          <div>
            <span>© {new Date().getFullYear()} {data.name}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{data.location}</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={data.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors font-medium"
            >
              GitHub
            </a>
            <a
              href={data.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors font-medium"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
