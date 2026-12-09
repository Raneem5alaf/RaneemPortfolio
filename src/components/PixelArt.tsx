import React from 'react';

interface PixelRobotProps {
  facing?: 'left' | 'right';
  isMoving?: boolean;
  className?: string;
  size?: number;
}

export const PixelRobot: React.FC<PixelRobotProps> = ({
  facing = 'right',
  isMoving = false,
  className = '',
  size = 84,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none`}
      style={{
        imageRendering: 'pixelated',
        transform: facing === 'left' ? 'scaleX(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      {/* Antenna orb */}
      <rect x="11" y="1" width="3" height="2" fill="#FF6B1A" />
      <rect x="10" y="2" width="1" height="1" fill="#18181B" />
      <rect x="14" y="2" width="1" height="1" fill="#18181B" />
      <rect x="11" y="0" width="3" height="1" fill="#18181B" />
      {/* Antenna stem */}
      <rect x="12" y="3" width="1" height="2" fill="#18181B" />

      {/* Head outline */}
      <rect x="7" y="5" width="10" height="1" fill="#18181B" />
      <rect x="6" y="6" width="1" height="6" fill="#18181B" />
      <rect x="17" y="6" width="1" height="6" fill="#18181B" />
      <rect x="7" y="12" width="10" height="1" fill="#18181B" />

      {/* Head body */}
      <rect x="7" y="6" width="10" height="6" fill="#FFFFFF" />
      <rect x="7" y="6" width="2" height="6" fill="#DCE8FA" />
      <rect x="15" y="11" width="2" height="1" fill="#DCE8FA" />

      {/* Ear pieces */}
      <rect x="5" y="8" width="1" height="3" fill="#18181B" />
      <rect x="18" y="8" width="1" height="3" fill="#18181B" />

      {/* Visor */}
      <rect x="9" y="7" width="7" height="4" fill="#0F172A" />
      {/* Glowing eyes */}
      <rect x="10" y="8" width="2" height="2" fill="#FFFFFF" />
      <rect x="14" y="8" width="2" height="2" fill="#FFFFFF" />

      {/* Neck */}
      <rect x="10" y="13" width="4" height="1" fill="#18181B" />

      {/* Torso */}
      <rect x="7" y="14" width="10" height="1" fill="#18181B" />
      <rect x="6" y="15" width="1" height="4" fill="#18181B" />
      <rect x="17" y="15" width="1" height="4" fill="#18181B" />
      <rect x="7" y="15" width="10" height="4" fill="#FFFFFF" />
      <rect x="7" y="15" width="2" height="4" fill="#DCE8FA" />

      {/* Blue chest plate */}
      <rect x="10" y="15" width="5" height="3" fill="#2563EB" />
      <rect x="11" y="16" width="3" height="1" fill="#60A5FA" />

      {/* Arms */}
      <rect x="4" y="15" width="2" height="3" fill="#18181B" />
      <rect x="5" y="16" width="1" height="1" fill="#94A3B8" />
      <rect x="18" y="15" width="2" height="3" fill="#18181B" />
      <rect x="18" y="16" width="1" height="1" fill="#94A3B8" />

      {/* Treads / Wheels */}
      <rect x="5" y="19" width="6" height="4" fill="#18181B" />
      <rect x="13" y="19" width="6" height="4" fill="#18181B" />
      <rect x="9" y="19" width="6" height="2" fill="#1E293B" />

      {/* Wheel hub pixels (animate shift when moving) */}
      <rect x={isMoving ? '6' : '7'} y="20" width="1" height="2" fill="#60A5FA" />
      <rect x={isMoving ? '9' : '8'} y="20" width="1" height="2" fill="#93C5FD" />
      <rect x={isMoving ? '14' : '15'} y="20" width="1" height="2" fill="#60A5FA" />
      <rect x={isMoving ? '17' : '16'} y="20" width="1" height="2" fill="#93C5FD" />
    </svg>
  );
};

interface PixelFolderProps {
  variant: 'blue' | 'orange' | 'amber';
  isActive?: boolean;
  size?: number;
}

const FOLDER_COLORS = {
  blue: {
    back: '#1E64D8',
    front: '#2488F5',
    highlight: '#68B2FF',
    shadow: '#164CA8',
  },
  orange: {
    back: '#D97448',
    front: '#F49D6E',
    highlight: '#FBC09D',
    shadow: '#C25E34',
  },
  amber: {
    back: '#D49718',
    front: '#F5B731',
    highlight: '#FCD56E',
    shadow: '#B87E0F',
  },
};

export const PixelFolder: React.FC<PixelFolderProps> = ({
  variant,
  isActive = false,
  size = 112,
}) => {
  const palette = FOLDER_COLORS[variant];

  return (
    <svg
      width={size}
      height={Math.round(size * 0.86)}
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated' }}
      className="select-none transition-transform duration-150"
      aria-hidden="true"
    >
      {/* Top tab outline */}
      <rect x="2" y="2" width="9" height="1" fill="#18181B" />
      <rect x="1" y="3" width="1" height="2" fill="#18181B" />
      <rect x="11" y="3" width="1" height="1" fill="#18181B" />
      <rect x="12" y="4" width="1" height="1" fill="#18181B" />
      <rect x="13" y="5" width="13" height="1" fill="#18181B" />

      {/* Folder back fill */}
      <rect x="2" y="3" width="9" height="2" fill={palette.back} />
      <rect x="2" y="5" width="11" height="3" fill={palette.back} />
      <rect x="13" y="6" width="13" height="2" fill={palette.back} />

      {/* Paper peek when active */}
      {isActive && (
        <>
          <rect x="4" y="5" width="19" height="3" fill="#FFFFFF" />
          <rect x="6" y="6" width="8" height="1" fill="#CBD5E1" />
        </>
      )}

      {/* Front flap outline */}
      <rect x="1" y="5" width="1" height="16" fill="#18181B" />
      <rect x="26" y="6" width="1" height="15" fill="#18181B" />
      <rect x="2" y="21" width="24" height="1" fill="#18181B" />
      <rect x="2" y="8" width="24" height="1" fill="#18181B" />

      {/* Front flap body */}
      <rect x="2" y="9" width="24" height="12" fill={palette.front} />
      {/* Top highlight pixel strip */}
      <rect x="2" y="9" width="24" height="1" fill={palette.highlight} />
      {/* Bottom shadow strip */}
      <rect x="2" y="20" width="24" height="1" fill={palette.shadow} />
    </svg>
  );
};
