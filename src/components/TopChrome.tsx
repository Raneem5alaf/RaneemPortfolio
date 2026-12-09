import React from 'react';
import { ArrowLeft, Heart } from 'lucide-react';

export type PageView = 'portfolio' | 'about' | 'contact' | 'hub';

interface TopChromeProps {
  currentView: PageView;
  isLoading: boolean;
  likes: number;
  hasLiked: boolean;
  onToggleLike: () => void;
  onBack: () => void;
  onOpenNavigate: () => void;
}

export const TopChrome: React.FC<TopChromeProps> = ({
  currentView,
  isLoading,
  likes,
  hasLiked,
  onToggleLike,
  onBack,
  onOpenNavigate,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-7 py-4 flex items-start justify-between pointer-events-none">
      {/* Left control cluster matching video */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-full bg-[#242426] text-white flex items-center justify-center hover:bg-black transition-transform active:scale-95 shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.25]" />
        </button>

        {!isLoading && currentView !== 'hub' && (
          <button
            type="button"
            onClick={onOpenNavigate}
            className="px-4 py-1.5 rounded-full bg-[#FF6B1A] text-[#18181B] font-bold text-sm border-2 border-[#18181B] shadow-[0_3px_0_#18181B] hover:bg-[#ff7b33] active:translate-y-[2px] active:shadow-none transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Navigate
          </button>
        )}
      </div>

      {/* Right Like Counter matching video */}
      <div className="pointer-events-auto">
        <button
          type="button"
          onClick={onToggleLike}
          aria-label={hasLiked ? 'Remove appreciation' : 'Appreciate portfolio'}
          className="h-10 px-3.5 rounded-full bg-[#242426] text-white flex items-center gap-2 text-sm font-semibold tabular-nums hover:bg-black transition-transform active:scale-95 shadow-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{likes}</span>
          <Heart
            className={`w-4 h-4 transition-colors ${
              hasLiked ? 'fill-[#FF6B1A] text-[#FF6B1A]' : 'text-white'
            }`}
          />
        </button>
      </div>
    </header>
  );
};
