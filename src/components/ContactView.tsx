import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Mail, Phone, MapPin, Link2, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PixelFolder } from './PixelArt';

interface ContactViewProps {
  githubProfileUrl: string;
  onUpdateGithubProfileUrl: (url: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  githubProfileUrl,
  onUpdateGithubProfileUrl,
}) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [editingGithub, setEditingGithub] = useState(false);
  const [githubDraft, setGithubDraft] = useState(githubProfileUrl);

  const copyValue = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback not needed
    }
  };

  const handleSaveGithub = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGithubProfileUrl(githubDraft.trim());
    setEditingGithub(false);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen w-full flex items-center justify-center pt-24 pb-20 px-5 sm:px-10 lg:px-16"
    >
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <PixelFolder variant="amber" size={44} />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D49718]">
            Contact Me
          </p>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#18181B]">
          Let&apos;s build something reliable.
        </h1>
        <p className="mt-3 text-[15px] sm:text-base text-slate-600 max-w-xl leading-relaxed">
          Reach out directly for systems analysis, UI/UX design, ASP.NET Core web development, or
          software quality assurance collaborations.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div className="bg-white/85 rounded-2xl border-2 border-[#18181B] p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Mail className="w-3.5 h-3.5 text-[#FF6B1A]" />
                <span>Email</span>
              </div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1 block text-sm sm:text-base font-bold text-[#18181B] hover:text-[#2488F5] truncate"
              >
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copyValue(PROFILE.email, 'email')}
              aria-label="Copy email address"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#18181B] hover:text-[#18181B] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="bg-white/85 rounded-2xl border-2 border-[#18181B] p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Phone className="w-3.5 h-3.5 text-[#2488F5]" />
                <span>Phone</span>
              </div>
              <a
                href={`tel:${PROFILE.phone}`}
                className="mt-1 block text-sm sm:text-base font-bold text-[#18181B] hover:text-[#2488F5] tabular-nums"
              >
                {PROFILE.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copyValue(PROFILE.phone, 'phone')}
              aria-label="Copy phone number"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#18181B] hover:text-[#18181B] transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Location */}
          <div className="bg-white/85 rounded-2xl border border-slate-300/90 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-[#D49718]" />
              <span>Location</span>
            </div>
            <p className="mt-1 text-base font-bold text-[#18181B]">{PROFILE.location}</p>
          </div>

          {/* GitHub Profile Link */}
          <div className="bg-white/85 rounded-2xl border border-slate-300/90 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Link2 className="w-3.5 h-3.5 text-[#18181B]" />
                <span>GitHub</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setGithubDraft(githubProfileUrl);
                  setEditingGithub((prev) => !prev);
                }}
                className="text-xs font-semibold text-[#2488F5] hover:underline cursor-pointer"
              >
                {editingGithub ? 'Cancel' : githubProfileUrl ? 'Edit link' : 'Connect GitHub'}
              </button>
            </div>

            {editingGithub ? (
              <form onSubmit={handleSaveGithub} className="flex gap-2">
                <input
                  type="url"
                  value={githubDraft}
                  onChange={(e) => setGithubDraft(e.target.value)}
                  placeholder="https://github.com/username"
                  className="flex-1 min-w-0 px-3 py-2 text-sm rounded-xl bg-white border border-slate-300 focus:outline-none focus:border-[#18181B]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#18181B] text-white text-xs font-semibold hover:bg-black cursor-pointer shrink-0"
                >
                  Save
                </button>
              </form>
            ) : githubProfileUrl ? (
              <a
                href={githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#18181B] hover:text-[#FF6B1A] break-all"
              >
                <span>{githubProfileUrl}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            ) : (
              <p className="text-sm text-slate-500">
                No GitHub URL linked yet. Click &ldquo;Connect GitHub&rdquo; to attach your profile.
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.main>
  );
};
