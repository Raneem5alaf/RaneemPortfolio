import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_PROJECTS, PROFILE } from './data/portfolioData';
import { TopChrome, PageView } from './components/TopChrome';
import { HalftoneNameCanvas } from './components/HalftoneNameCanvas';
import { StackedCardDeck } from './components/StackedCardDeck';
import { NavigateHub } from './components/NavigateHub';
import { LoadingTransition } from './components/LoadingTransition';
import { AboutCvView } from './components/AboutCvView';
import { ContactView } from './components/ContactView';
import { RobotCursor } from './components/RobotCursor';

const STORAGE_LIKES_KEY = 'raneem_portfolio_likes';
const STORAGE_LIKED_KEY = 'raneem_portfolio_has_liked';
const STORAGE_GITHUB_KEY = 'raneem_portfolio_github_url';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('portfolio');
  const [pendingView, setPendingView] = useState<PageView | null>(null);
  const [loadingAccent, setLoadingAccent] = useState<'orange' | 'navy'>('orange');
  const [historyStack, setHistoryStack] = useState<PageView[]>(['portfolio']);

  const [likes, setLikes] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LIKES_KEY);
      return saved ? parseInt(saved, 10) : 76;
    } catch {
      return 76;
    }
  });

  const [hasLiked, setHasLiked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_LIKED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [githubProfileUrl, setGithubProfileUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_GITHUB_KEY) || PROFILE.githubUrl;
    } catch {
      return PROFILE.githubUrl;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LIKES_KEY, String(likes));
      localStorage.setItem(STORAGE_LIKED_KEY, String(hasLiked));
    } catch {
      // Ignore storage errors
    }
  }, [likes, hasLiked]);

  const handleToggleLike = () => {
    if (hasLiked) {
      setLikes((prev) => Math.max(0, prev - 1));
      setHasLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  const navigateWithLoading = useCallback(
    (target: PageView, accent: 'orange' | 'navy') => {
      if (pendingView) return;
      setLoadingAccent(accent);
      setPendingView(target);
    },
    [pendingView]
  );

  const handleLoadingComplete = useCallback(() => {
    if (!pendingView) return;
    setCurrentView(pendingView);
    setHistoryStack((prev) => [...prev, pendingView]);
    setPendingView(null);
  }, [pendingView]);

  const handleBack = () => {
    if (pendingView) return;
    if (currentView === 'hub') {
      navigateWithLoading('portfolio', 'navy');
      return;
    }
    if (historyStack.length > 1) {
      const nextStack = historyStack.slice(0, -1);
      const prevView = nextStack[nextStack.length - 1];
      setHistoryStack(nextStack);
      setCurrentView(prevView);
    } else {
      navigateWithLoading('hub', 'orange');
    }
  };

  const handleUpdateGithubProfileUrl = (url: string) => {
    setGithubProfileUrl(url);
    try {
      localStorage.setItem(STORAGE_GITHUB_KEY, url);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen w-full bg-ice-grid text-[#18181B] relative overflow-x-hidden">
      <RobotCursor />
      <TopChrome
        currentView={currentView}
        isLoading={Boolean(pendingView)}
        likes={likes}
        hasLiked={hasLiked}
        onToggleLike={handleToggleLike}
        onBack={handleBack}
        onOpenNavigate={() => navigateWithLoading('hub', 'orange')}
      />

      <AnimatePresence mode="wait">
        {pendingView ? (
          <LoadingTransition
            key="loading"
            accentVariant={loadingAccent}
            onComplete={handleLoadingComplete}
          />
        ) : currentView === 'hub' ? (
          <NavigateHub
            key="hub"
            onSelectDestination={(dest) => navigateWithLoading(dest, 'navy')}
          />
        ) : currentView === 'about' ? (
          <AboutCvView key="about" />
        ) : currentView === 'contact' ? (
          <ContactView
            key="contact"
            githubProfileUrl={githubProfileUrl}
            onUpdateGithubProfileUrl={handleUpdateGithubProfileUrl}
          />
        ) : (
          <motion.main
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="min-h-screen w-full flex items-center justify-center px-6 sm:px-12 lg:px-16 py-24"
          >
            <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
              {/* Left Column: Giant interactive halftone name matching video */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <HalftoneNameCanvas lines={PROFILE.displayLines} />
              </div>

              {/* Right Column: Stacked 3D card deck showcase */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center">
                <StackedCardDeck projects={PORTFOLIO_PROJECTS} />
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
