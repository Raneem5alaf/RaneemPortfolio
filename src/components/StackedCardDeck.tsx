import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { CardArtwork } from './CardArtwork';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const galleryItems = project.gallery || [];
  const hasGallery = galleryItems.length > 0;

  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasGallery && e.key === 'ArrowRight') {
        setGalleryIndex((prev) => (prev + 1) % galleryItems.length);
      }
      if (hasGallery && e.key === 'ArrowLeft') {
        setGalleryIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasGallery, galleryItems.length, onClose]);

  if (hasGallery) {
    const activeScreen = galleryItems[galleryIndex];
    const isArabic = /[\u0600-\u06FF]/.test(project.summary);

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-white rounded-3xl border-2 border-[#18181B] shadow-[0_24px_60px_rgba(15,23,42,0.35)] overflow-hidden max-h-[92vh] flex flex-col"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#18181B] text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto">
            {/* Left Side: App Summary & Details */}
            <div
              dir={isArabic ? 'rtl' : 'ltr'}
              className={`md:col-span-6 p-6 sm:p-8 flex flex-col justify-center gap-6 border-b md:border-b-0 md:border-r border-slate-200 ${
                isArabic ? 'text-right' : 'text-left'
              }`}
            >
              <div className="space-y-5">
                <div>
                  <div
                    dir="ltr"
                    className={`flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider ${
                      isArabic ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#18181B] tracking-tight">
                    {project.title}
                  </h3>
                </div>

                <p className="text-[15px] leading-relaxed text-slate-600">{project.summary}</p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    {isArabic ? 'نطاق التصميم' : 'Key Deliverables'}
                  </h4>
                  <ul className="space-y-2">
                    {project.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6B1A] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  dir="ltr"
                  className={`text-xs text-slate-500 font-medium pt-3 border-t border-slate-200 ${
                    isArabic ? 'text-right' : 'text-left'
                  }`}
                >
                  {project.stack.join(' · ')}
                </div>
              </div>
            </div>

            {/* Right Side: Interactive Multi-Image Mobile Screen Gallery */}
            <div className="md:col-span-6 bg-[#EAF2FE] p-5 sm:p-6 flex flex-col items-center justify-between gap-4">
              <div className="w-full flex items-center justify-between pr-10 text-xs text-[#18181B] font-semibold">
                <span>{activeScreen.caption}</span>
                <span className="tabular-nums text-slate-600">
                  {galleryIndex + 1} / {galleryItems.length}
                </span>
              </div>

              <div className="relative w-full flex items-center justify-center my-1">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
                  }
                  aria-label="Previous screen"
                  className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-[#18181B] flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="mx-3 w-[210px] sm:w-[240px] aspect-[9/19] rounded-[24px] overflow-hidden border-2 border-[#18181B]/20 bg-white shadow-[0_18px_38px_rgba(15,23,42,0.18)]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeScreen.src}
                      src={activeScreen.src}
                      alt={activeScreen.caption}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.16 }}
                      className="w-full h-full object-contain"
                    />
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => setGalleryIndex((prev) => (prev + 1) % galleryItems.length)}
                  aria-label="Next screen"
                  className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-[#18181B] flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Thumbnail strip for switching between all screens */}
              <div className="w-full flex items-center gap-2 overflow-x-auto pb-1 justify-start sm:justify-center">
                {galleryItems.map((item, idx) => {
                  const isActive = idx === galleryIndex;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      aria-label={`View ${item.caption}`}
                      className={`w-9 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer bg-white ${
                        isActive
                          ? 'border-[#FF6B1A] scale-105 opacity-100 shadow-sm'
                          : 'border-slate-300 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.caption}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white rounded-3xl border-2 border-[#18181B] shadow-[0_24px_60px_rgba(15,23,42,0.35)] overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div className="relative h-56 sm:h-72 w-full shrink-0 bg-slate-100 border-b border-slate-200">
          <CardArtwork
            theme={project.artworkTheme}
            imageUrl={project.imageUrl}
            gallery={project.gallery}
            showcaseIndices={project.showcaseIndices}
            glowColor={project.tabColor}
            title={project.title}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#18181B] text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#18181B] tracking-tight">
              {project.title}
            </h3>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-600">{project.summary}</p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Key Deliverables
            </h4>
            <ul className="space-y-2">
              {project.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF6B1A] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 border-t border-slate-200 text-xs text-slate-500 font-medium">
            {project.stack.join(' · ')}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

interface StackedCardDeckProps {
  projects: ProjectItem[];
}

export const StackedCardDeck: React.FC<StackedCardDeckProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastWheelRef = React.useRef(0);

  const total = projects.length;
  const activeProject = projects[activeIndex];

  const stepCard = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelRef.current < 320) return;
    if (Math.abs(e.deltaY) > 18) {
      lastWheelRef.current = now;
      stepCard(e.deltaY > 0 ? 1 : -1);
    }
  };

  return (
    <div
      className="relative flex flex-col items-center w-full select-none"
      onWheel={handleWheel}
    >
      {/* Category & Title Header matching video */}
      <div className="text-center mb-8 sm:mb-10 min-h-[60px] flex flex-col items-center justify-end">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#64748B]">
              {activeProject.category}
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B]">
              {activeProject.title}
            </h2>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Stacked Card Deck Container */}
      <div className="relative w-full max-w-[460px] h-[300px] sm:h-[330px] flex items-end justify-center mt-12">
        {projects.map((project, idx) => {
          const offset = (idx - activeIndex + total) % total;
          const isFront = offset === 0;
          const isVisibleInStack = offset <= 4;
          if (!isVisibleInStack) return null;

          const translateY = -offset * 22;
          const scale = 1 - offset * 0.045;
          const zIndex = total - offset;
          const brightness = 1 - offset * 0.06;

          return (
            <motion.div
              key={project.id}
              onClick={() => {
                if (isFront) {
                  setSelectedProject(project);
                } else {
                  setActiveIndex(idx);
                }
              }}
              animate={{
                y: translateY,
                scale,
                opacity: 1,
              }}
              whileHover={
                isFront
                  ? { y: translateY - 6, scale: 1.015 }
                  : { y: translateY - 8 }
              }
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 26,
              }}
              style={{
                zIndex,
                filter: `brightness(${brightness})`,
                transformOrigin: 'top center',
              }}
              className={`absolute bottom-0 w-full aspect-[16/10] rounded-[24px] overflow-hidden cursor-pointer border border-slate-900/10 ${
                isFront
                  ? 'shadow-[0_26px_48px_-14px_rgba(15,23,42,0.34)]'
                  : 'shadow-[0_10px_24px_-8px_rgba(15,23,42,0.2)]'
              }`}
              role="button"
              tabIndex={isFront ? 0 : -1}
              aria-label={
                isFront
                  ? `Open ${project.title} details`
                  : `Switch to ${project.title}`
              }
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isFront) setSelectedProject(project);
                  else setActiveIndex(idx);
                }
              }}
            >
              <CardArtwork
                theme={project.artworkTheme}
                imageUrl={project.imageUrl}
                gallery={project.gallery}
                showcaseIndices={project.showcaseIndices}
                glowColor={project.tabColor}
                title={project.title}
              />

              {isFront && (
                <div className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-xs text-white text-[11px] font-medium tracking-wide opacity-0 hover:opacity-100 sm:opacity-90 transition-opacity">
                  Click to view details
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Vertical dot pagination on right edge matching video */}
        <div
          className="hidden sm:flex flex-col items-center gap-2.5 absolute -right-10 top-1/2 -translate-y-1/2"
          aria-label="Portfolio project pagination"
        >
          {projects.map((p, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${p.title}`}
                className={`rounded-full transition-all cursor-pointer ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-[#18181B]'
                    : 'w-1.5 h-1.5 bg-[#94A3B8] hover:bg-[#475569]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Mobile horizontal dots + subtle cycle controls */}
      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => stepCard(-1)}
          className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-[#18181B] hover:bg-white/70 transition-colors cursor-pointer"
        >
          Prev
        </button>
        <div className="flex sm:hidden items-center gap-2">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${p.title}`}
              className={`rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-2.5 h-2.5 bg-[#18181B]' : 'w-1.5 h-1.5 bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
          className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-[#18181B] hover:bg-white/70 transition-colors cursor-pointer"
        >
          Next
        </button>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
