import {motion} from 'motion/react';

interface YBMonogramProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
}

const sizeMap = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-28 h-28',
  xl: 'w-44 h-44 sm:w-52 sm:h-52',
};

export function YBMonogram({
  className = '',
  size = 'md',
  animated = false,
}: YBMonogramProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${sizeMap[size]} ${className}`}
      aria-label="YB Monogram"
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Outer octagonal architectural frame */}
        <motion.rect
          x="6"
          y="6"
          width="108"
          height="108"
          stroke="#C9A96E"
          strokeOpacity="0.35"
          strokeWidth="1"
          initial={animated ? {pathLength: 0, opacity: 0} : undefined}
          animate={animated ? {pathLength: 1, opacity: 1} : undefined}
          transition={{duration: 1.1, ease: [0.16, 1, 0.3, 1]}}
        />

        {/* Inner rotated diamond hairline */}
        <motion.path
          d="M60 12 L108 60 L60 108 L12 60 Z"
          stroke="#C9A96E"
          strokeOpacity="0.22"
          strokeWidth="0.85"
          initial={animated ? {pathLength: 0, opacity: 0} : undefined}
          animate={animated ? {pathLength: 1, opacity: 1} : undefined}
          transition={{duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
        />

        {/* Corner ticks */}
        <path
          d="M6 20 V6 H20 M100 6 H114 V20 M114 100 V114 H100 M20 114 H6 V100"
          stroke="#E8D2A3"
          strokeWidth="1.2"
          strokeOpacity="0.8"
        />

        {/* Custom Monogram Letterforms */}
        <text
          x="50%"
          y="54%"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#F5F3EF"
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: '40px',
            fontWeight: 500,
            letterSpacing: '0.04em',
          }}
        >
          YB
          <tspan fill="#C9A96E">.</tspan>
        </text>
      </svg>
    </div>
  );
}
