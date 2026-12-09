import React from 'react';
import { motion } from 'motion/react';
import { Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PixelFolder } from './PixelArt';

export const AboutCvView: React.FC = () => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen w-full flex items-center justify-center pt-24 pb-20 px-5 sm:px-10 lg:px-16"
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Editorial Profile Hero */}
        <section className="bg-white/85 backdrop-blur-xs rounded-3xl border-2 border-[#18181B] shadow-[0_12px_36px_-12px_rgba(15,23,42,0.14)] p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-3">
                <PixelFolder variant="blue" size={44} />
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2488F5]">
                  About Me &amp; Curriculum Vitae
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#18181B]">
                {PROFILE.name}
              </h1>

              <p className="text-base sm:text-lg font-medium text-[#18181B]">
                {PROFILE.title}
                <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                <span className="text-slate-600">{PROFILE.location}</span>
              </p>

              <p className="text-[15px] leading-relaxed text-slate-600 max-w-xl">
                {PROFILE.summary}
              </p>
            </div>

            {/* Single Download CV Button */}
            <div className="shrink-0">
              <a
                href={PROFILE.cvPdfUrl}
                download="Raneem_Alkhaldi_CV.pdf"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FF6B1A] text-[#18181B] font-bold text-sm border-2 border-[#18181B] shadow-[0_3px_0_#18181B] hover:bg-[#ff7b33] active:translate-y-[2px] active:shadow-none transition-all whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Quick unboxed metadata strip */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <span>
              <strong className="text-[#18181B] font-semibold">Education:</strong>{' '}
              {PROFILE.education.institution} — {PROFILE.education.degree} ({PROFILE.education.period})
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>
            <span>
              <strong className="text-[#18181B] font-semibold">Email:</strong> {PROFILE.email}
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>
            <span className="tabular-nums">
              <strong className="text-[#18181B] font-semibold">Phone:</strong> {PROFILE.phone}
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>
            <span>
              <strong className="text-[#18181B] font-semibold">GitHub:</strong>{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1E64D8] hover:underline"
              >
                github.com/Raneem5alaf
              </a>
            </span>
          </div>
        </section>
      </div>
    </motion.main>
  );
};
