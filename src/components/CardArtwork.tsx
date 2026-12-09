import React from 'react';

interface CardArtworkProps {
  theme: 'ocean' | 'desert' | 'lunar' | 'architecture' | 'commerce';
  imageUrl?: string;
  gallery?: { src: string; caption: string }[];
  showcaseIndices?: [number, number, number];
  glowColor?: string;
  title: string;
}

export const CardArtwork: React.FC<CardArtworkProps> = ({
  theme,
  imageUrl,
  gallery,
  showcaseIndices,
  glowColor = '#DC2626',
  title,
}) => {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    );
  }

  if (gallery && gallery.length > 0) {
    const [li, ci, ri] = showcaseIndices || [3, 0, 5];
    const leftScreen = gallery[li] || gallery[0];
    const centerScreen = gallery[ci] || gallery[0];
    const rightScreen = gallery[ri] || gallery[gallery.length - 1] || gallery[0];

    return (
      <div className="relative w-full h-full bg-gradient-to-b from-[#DCEAFE] via-[#EDF4FF] to-[#FFFFFF] overflow-hidden flex items-center justify-center">
        {/* Soft pastel brand tint matching the light portfolio canvas */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 60%, ${glowColor}20, transparent 68%)`,
          }}
        />

        {/* 3-Screen Mobile App Showcase */}
        <div className="relative flex items-center justify-center w-full h-full pt-3">
          {/* Left screen */}
          <div className="w-[27%] aspect-[9/19] rounded-[14px] overflow-hidden border border-[#18181B]/15 shadow-[0_10px_24px_rgba(15,23,42,0.16)] -rotate-6 -mr-3 translate-y-2 opacity-95 bg-white">
            <img
              src={leftScreen.src}
              alt={leftScreen.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Center hero splash screen */}
          <div className="relative z-10 w-[31%] aspect-[9/19] rounded-[16px] overflow-hidden border-2 border-[#18181B]/20 shadow-[0_16px_34px_rgba(15,23,42,0.22)] bg-white">
            <img
              src={centerScreen.src}
              alt={centerScreen.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right screen */}
          <div className="w-[27%] aspect-[9/19] rounded-[14px] overflow-hidden border border-[#18181B]/15 shadow-[0_10px_24px_rgba(15,23,42,0.16)] rotate-6 -ml-3 translate-y-2 opacity-95 bg-white">
            <img
              src={rightScreen.src}
              alt={rightScreen.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  switch (theme) {
    case 'ocean':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="640" height="400" fill="#CFE2FF" />
          {/* Soft clouds */}
          <path d="M0 90 Q110 60 220 95 T450 85 T640 100 L640 220 L0 220 Z" fill="#DBEAFE" />
          {/* Vibrant orange sun */}
          <circle cx="515" cy="118" r="52" fill="#FF6B1A" />
          {/* Layered geometric waves matching video */}
          <path d="M0 195 Q160 155 320 198 T640 190 L640 400 L0 400 Z" fill="#1E40AF" />
          <path d="M0 235 Q140 270 300 225 T640 240 L640 400 L0 400 Z" fill="#2563EB" />
          {/* Sailboat */}
          <path d="M180 235 L258 235 L245 256 L192 256 Z" fill="#0F172A" />
          <path d="M219 135 L219 232 L176 226 Z" fill="#FFF7ED" />
          <path d="M223 148 L266 225 L223 229 Z" fill="#FDBA74" />
          {/* Foreground dark wave */}
          <path d="M0 280 Q150 245 310 292 T640 278 L640 400 L0 400 Z" fill="#1D4ED8" />
          <path d="M0 326 Q180 355 350 315 T640 335 L640 400 L0 400 Z" fill="#0F2C7A" />
          {/* Crisp foam highlights */}
          <path d="M70 298 Q130 285 180 298" stroke="#93C5FD" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M405 312 Q475 294 545 312" stroke="#93C5FD" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'desert':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="640" height="400" fill="#1D4ED8" />
          {/* Starfield dots */}
          <circle cx="90" cy="70" r="2.5" fill="#DBEAFE" />
          <circle cx="195" cy="110" r="2" fill="#DBEAFE" />
          <circle cx="330" cy="52" r="3" fill="#DBEAFE" />
          <circle cx="570" cy="60" r="2.5" fill="#DBEAFE" />
          {/* Glowing sun */}
          <circle cx="495" cy="115" r="56" fill="#FF6B1A" />
          {/* Flowing golden dunes */}
          <path d="M0 250 Q160 190 340 235 T640 215 L640 400 L0 400 Z" fill="#F59E0B" />
          <path d="M0 305 Q200 240 420 295 T640 280 L640 400 L0 400 Z" fill="#FBBF24" />
          {/* Architectural prism shapes */}
          <polygon points="145,275 215,155 275,275" fill="#FFFBEB" />
          <polygon points="215,155 275,275 310,255" fill="#FDE68A" />
          {/* Brush strokes matching frame 00:06 */}
          <path d="M295 280 L385 170" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
          <path d="M318 288 L408 178" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M340 296 L430 186" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'lunar':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="640" height="400" fill="#0B132B" />
          {/* Stars */}
          <circle cx="65" cy="55" r="2" fill="#FFFFFF" />
          <circle cx="145" cy="95" r="2.5" fill="#93C5FD" />
          <circle cx="240" cy="45" r="2" fill="#FFFFFF" />
          <circle cx="315" cy="115" r="2" fill="#FDE68A" />
          <circle cx="420" cy="65" r="2.5" fill="#FFFFFF" />
          <circle cx="110" cy="180" r="2" fill="#FFFFFF" />
          {/* Earth / Blue Planet */}
          <circle cx="520" cy="128" r="54" fill="#2563EB" />
          <path d="M485 104 Q515 94 540 118 Q515 142 490 132 Z" fill="#93C5FD" />
          <path d="M518 148 Q544 138 560 156 Q540 176 518 168 Z" fill="#FBBF24" opacity="0.85" />
          {/* Lunar ridge */}
          <path d="M0 295 Q160 260 330 290 T640 275 L640 400 L0 400 Z" fill="#1E3A8A" />
          <path d="M0 325 Q220 300 440 328 T640 315 L640 400 L0 400 Z" fill="#3B82F6" />
          {/* Craters */}
          <ellipse cx="140" cy="348" rx="44" ry="12" fill="#1D4ED8" />
          <ellipse cx="470" cy="356" rx="52" ry="14" fill="#1D4ED8" />
          {/* Rover silhouette */}
          <rect x="330" y="255" width="76" height="32" rx="6" fill="#F8FAFC" />
          <rect x="342" y="264" width="22" height="14" rx="2" fill="#0F172A" />
          <rect x="372" y="264" width="22" height="14" rx="2" fill="#FF6B1A" />
          <rect x="362" y="226" width="6" height="29" fill="#E2E8F0" />
          <rect x="352" y="216" width="28" height="14" rx="3" fill="#FFFFFF" />
          <circle cx="366" cy="223" r="4" fill="#2563EB" />
          <circle cx="342" cy="296" r="12" fill="#0F172A" stroke="#F8FAFC" strokeWidth="3" />
          <circle cx="368" cy="296" r="12" fill="#0F172A" stroke="#F8FAFC" strokeWidth="3" />
          <circle cx="394" cy="296" r="12" fill="#0F172A" stroke="#F8FAFC" strokeWidth="3" />
        </svg>
      );

    case 'commerce':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="640" height="400" fill="#FFF7ED" />
          {/* Warm architectural arches */}
          <circle cx="485" cy="110" r="64" fill="#FF6B1A" />
          <path d="M60 400 L60 190 A100 100 0 0 1 260 190 L260 400 Z" fill="#1E40AF" />
          <path d="M220 400 L220 220 A95 95 0 0 1 410 220 L410 400 Z" fill="#2563EB" />
          <path d="M370 400 L370 250 A85 85 0 0 1 540 250 L540 400 Z" fill="#F59E0B" />
          {/* Floating storefront UI card */}
          <rect x="145" y="135" width="220" height="145" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <rect x="165" y="158" width="90" height="14" rx="4" fill="#0F172A" />
          <rect x="165" y="186" width="180" height="10" rx="4" fill="#CBD5E1" />
          <rect x="165" y="206" width="140" height="10" rx="4" fill="#CBD5E1" />
          <rect x="165" y="234" width="84" height="28" rx="8" fill="#FF6B1A" />
        </svg>
      );

    case 'architecture':
    default:
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="640" height="400" fill="#1E3A8A" />
          {/* Blueprint grid */}
          <g stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1">
            <line x1="0" y1="80" x2="640" y2="80" />
            <line x1="0" y1="160" x2="640" y2="160" />
            <line x1="0" y1="240" x2="640" y2="240" />
            <line x1="0" y1="320" x2="640" y2="320" />
            <line x1="128" y1="0" x2="128" y2="400" />
            <line x1="256" y1="0" x2="256" y2="400" />
            <line x1="384" y1="0" x2="384" y2="400" />
            <line x1="512" y1="0" x2="512" y2="400" />
          </g>
          {/* Modular MVC layers */}
          <rect x="120" y="95" width="400" height="62" rx="14" fill="#60A5FA" />
          <rect x="145" y="172" width="350" height="62" rx="14" fill="#FBBF24" />
          <rect x="170" y="249" width="300" height="62" rx="14" fill="#FF6B1A" />
          <circle cx="515" cy="95" r="32" fill="#FFFFFF" />
        </svg>
      );
  }
};
