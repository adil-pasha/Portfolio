import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { FadeIn } from './FadeIn';
import { InteractiveCard } from './InteractiveCard';

interface ContactSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function ContactSection({ copied, onCopyEmail }: ContactSectionProps) {
  const { contact, hero } = portfolioData;

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-16 sm:py-24 border-t border-[#D9CEB8] dark:border-[#1B263B]"
      >
        <FadeIn>
          <SectionHeader index="05" title="Contact" id="contact-heading" />

          <InteractiveCard className="max-w-2xl px-5 sm:px-7">
            <div className="divide-y divide-[#E4DAC7] dark:divide-[#1B263B]">
              {contact.links.map((item) => {
                const isEmail = item.label === 'Email';
                return (
                  <div
                    key={item.label}
                    className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6"
                  >
                    <span className="font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6] sm:w-24 shrink-0">
                      {item.label}
                    </span>

                    <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 flex-1 min-w-0">
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="group/link inline-flex items-center gap-1.5 min-h-[40px] font-mono text-sm text-[#152036] dark:text-[#EDF2F7] hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] transition-colors duration-150 break-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] rounded-xs"
                      >
                        <span>{item.displayValue}</span>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 text-[#5C6B84] dark:text-[#7B8DA6] group-hover/link:text-[#0F6E6E] dark:group-hover/link:text-[#2DD4BF] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>

                      {isEmail && (
                        <button
                          type="button"
                          onClick={onCopyEmail}
                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-[#D9CEB8] dark:border-[#1E2C45] bg-[#F4EEE1] dark:bg-[#080D1A] font-mono text-xs font-medium text-[#3D4C66] dark:text-[#A3B3C9] hover:border-[#9A7428] dark:hover:border-[#2DD4BF] hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check
                                className="w-3.5 h-3.5 text-[#0F6E6E] dark:text-[#2DD4BF]"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </InteractiveCard>

          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard.' : ''}
          </span>
        </FadeIn>
      </section>

      <footer className="py-8 border-t border-[#D9CEB8] dark:border-[#1B263B]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6]">
          <p>{hero.name}</p>
          <a
            href="#top"
            className="hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] transition-colors duration-150 w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] rounded-xs"
          >
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
