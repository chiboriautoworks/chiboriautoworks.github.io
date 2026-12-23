import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MessageSquareText,
  Star,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BUSINESS,
  FAQS,
  GOOGLE_REVIEW_URL,
  RECENT_COMPLETED_JOBS,
} from '../data/services';
import { MotorsportRule } from './MotorsportRule';

export function FAQ() {
  // Start collapsed so page height stays tight and scannable
  const [openId, setOpenId] = useState<string>('');
  const [reviewPendingNote, setReviewPendingNote] = useState(false);

  const hasGoogleReviewLink = Boolean(GOOGLE_REVIEW_URL.trim());

  return (
    <section
      id="reviews-faq"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-8 text-slate-900 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Honest Early-Launch Recent Completed Jobs + Leave a Google Review CTA */}
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <MotorsportRule />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
                  Recent Completed Jobs
                </span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl">
                Real Driveway Work Across NW Chicagoland.
              </h2>
            </div>

            {hasGoogleReviewLink ? (
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="google-reviews-cta"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50"
              >
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>Leave a Google Review</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
              </a>
            ) : (
              <button
                type="button"
                id="google-reviews-cta"
                onClick={() => setReviewPendingNote((v) => !v)}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50"
              >
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>Leave a Google Review</span>
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {RECENT_COMPLETED_JOBS.map((job) => (
              <article
                key={job.id}
                className="apple-light-card flex flex-col justify-between rounded-3xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C69D4]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#1C69D4]">
                      <Wrench className="h-3 w-3" />
                      {job.tag}
                    </span>
                    <span className="text-[11px] font-semibold text-[#059669]">
                      Torque-Verified
                    </span>
                  </div>

                  <h3 className="font-display mt-2.5 text-lg font-bold text-slate-950">
                    {job.vehicle}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">
                    {job.engineSpec}
                  </p>

                  <ul className="mt-3 space-y-1.5">
                    {job.workPerformed.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-3.5 border-t border-slate-100 pt-2.5 text-xs font-medium text-slate-500">
                  {job.highlight}
                </p>
              </article>
            ))}

            {/* Clean Leave a Google Review Card */}
            <article className="flex flex-col justify-between rounded-3xl bg-[#070B14] p-5 text-white">
              <div>
                <div className="flex items-center gap-1 text-amber-400" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <h3 className="font-display mt-2.5 text-lg font-bold text-white">
                  Serviced Your Car Recently?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  We&apos;re proud to earn every early review honestly—no fake
                  testimonials. Your review helps neighbors in Algonquin,
                  Barrington, Crystal Lake &amp; Elgin find transparent
                  flat-rate mobile care.
                </p>
              </div>

              <div className="mt-4 space-y-2">
                {hasGoogleReviewLink ? (
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="google-review-card-cta"
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                  >
                    <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                    <span>Leave a Google Review</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <>
                    <a
                      href={`sms:${BUSINESS.phoneRaw}?&body=${encodeURIComponent(
                        'Hi Christopher! Here is my feedback on my recent Chibori Auto Works service:'
                      )}`}
                      id="google-review-card-cta"
                      className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                    >
                      <MessageSquareText className="h-4 w-4" />
                      <span>Share Feedback / Request Review Link</span>
                    </a>
                    {reviewPendingNote && (
                      <p className="text-xs leading-relaxed text-slate-300">
                        Our verified Google Business Profile review link is
                        being finalized—text Christopher at{' '}
                        <span className="font-semibold text-white tabular-nums">
                          {BUSINESS.phoneDisplay}
                        </span>{' '}
                        and he&apos;ll send the direct link once live!
                      </p>
                    )}
                  </>
                )}
              </div>
            </article>
          </div>
        </div>

        {/* Smart Objection-Crushing FAQ Accordion */}
        <div id="faq" className="mt-10 scroll-mt-20 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <MotorsportRule />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
                Straight Answers
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-3xl">
              Frequently Asked Questions.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Tap any question for straight answers—no vague shop jargon. Still
              have a question? Text or call Christopher at{' '}
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="font-semibold text-[#1C69D4] hover:underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div className="space-y-2.5 lg:col-span-8">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="apple-light-card overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    id={`faq-trigger-${faq.id}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left sm:px-6"
                  >
                    <span className="font-display text-sm font-bold text-slate-950 sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1C69D4]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600 sm:px-6">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
