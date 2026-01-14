interface LogoProps {
  className?: string;
  onClick?: () => void;
  scrolled?: boolean;
}

const Logo = ({ className = '', onClick, scrolled = false }: LogoProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center ${onClick ? 'cursor-pointer hover:opacity-80 transition-opacity' : ''} ${className}`}
    >
      <svg 
        width="280" 
        height="48" 
        viewBox="0 0 280 48" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={`h-12 w-auto transition-all duration-300`}
      >
        <defs>
          <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA"/>
            <stop offset="50%" stopColor="#A855F7"/>
            <stop offset="100%" stopColor="#7E22CE"/>
          </linearGradient>
          <filter id="iconShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.5"/>
            <feOffset dx="0" dy="3" result="offsetblur"/>
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.4"/>
            </feComponentTransfer>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="badgeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5FF"/>
            <stop offset="100%" stopColor="#DDD6FE"/>
          </linearGradient>
        </defs>
        
        {/* Unique irregular shape - Modern asymmetric badge with cut corner */}
        <path 
          d="M6 8 C6 6, 7 4, 9 4 L26 4 C28 4, 30 5, 31 7 L34 12 C35 14, 35 16, 34 18 L31 23 C30 25, 28 26, 26 26 L24 28 L26 30 C28 30, 30 31, 31 33 L34 38 C35 40, 34 42, 32 43 L15 43 C13 43, 11 42, 10 40 L7 35 C6 33, 5 31, 5 29 L5 19 C5 17, 4 15, 3 13 L2 10 C1 8, 2 6, 4 6 Z" 
          fill="url(#iconGradient)" 
          filter="url(#iconShadow)"
        />
        
        {/* Letter C - positioned in the unique shape */}
        <text 
          x="18" 
          y="30" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="22" 
          fontWeight="800" 
          fill="white" 
          textAnchor="middle" 
          letterSpacing="-0.8"
        >
          C
        </text>
        
        {/* Decorative accent elements */}
        <circle cx="28" cy="12" r="1.5" fill="white" opacity="0.8"/>
        <circle cx="30" cy="15" r="1" fill="white" opacity="0.6"/>
        
        {/* constatator text - positioned right after C to form "Constatator" */}
        <text 
          x="36" 
          y="32" 
          fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" 
          fontSize="23" 
          fontWeight="500" 
          fill={scrolled ? "#FFFFFF" : "#374151"} 
          textAnchor="start" 
          letterSpacing="0"
          className="transition-colors duration-300"
        >
          onstatator
        </text>
        
        {/* online badge with organic rounded pill shape - different style from logo, aligned with text, very close to constatator */}
        <path 
          d="M138 24 C138 22, 139.5 21, 141.5 21 C143 21, 144.5 21.5, 145.5 22.5 C146.5 21.5, 148 21, 149.5 21 C151.5 21, 153 22, 154 23 C155 22, 156.5 21, 158.5 21 C160.5 21, 162 22, 163 23 C164 22, 165.5 21, 167.5 21 C169.5 21, 171 22, 171.5 23.5 C172 22, 173 21, 174.5 21 C176.5 21, 178 22, 178 24 L178 32 C178 34, 176.5 35, 174.5 35 C173 35, 172 34, 171.5 33 C171 34, 169.5 35, 167.5 35 C165.5 35, 164 34, 163 33 C162 34, 160.5 35, 158.5 35 C156.5 35, 155 34, 154 33 C153 34, 151.5 35, 149.5 35 C148 35, 146.5 34.5, 145.5 33.5 C144.5 34.5, 143 35, 141.5 35 C139.5 35, 138 34, 138 32 Z" 
          fill={scrolled ? "rgba(255, 255, 255, 0.2)" : "url(#badgeGradient)"} 
          stroke={scrolled ? "rgba(255, 255, 255, 0.3)" : "#C084FC"} 
          strokeWidth="0.5"
          className="transition-all duration-300"
        />
        <text 
          x="158" 
          y="32" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontSize="12" 
          fontWeight="600" 
          fill={scrolled ? "#FFFFFF" : "#9333EA"} 
          textAnchor="middle" 
          letterSpacing="0.2"
          className="transition-colors duration-300"
        >
          online
        </text>
      </svg>
    </button>
  );
};

export default Logo;

