import React from 'react';

export const HomeIllustration = () => {
  return (
    <div className="w-full max-w-[450px] mx-auto animate-float">
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto filter drop-shadow-[0_0_15px_rgba(112,240,229,0.3)]"
      >
        {/* Background glow */}
        <circle cx="250" cy="250" r="180" fill="url(#bgGlow)" opacity="0.15" />
        
        {/* Orbit circles */}
        <circle cx="250" cy="250" r="190" stroke="#70f0e5" strokeWidth="1" strokeDasharray="5 10" opacity="0.3" />
        <circle cx="250" cy="250" r="140" stroke="#70f0e5" strokeWidth="1.5" strokeDasharray="20 40" opacity="0.4" />
        
        {/* Code elements */}
        <path d="M70 200 L100 230 L70 260" stroke="#70f0e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M430 200 L400 230 L430 260" stroke="#70f0e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M220 70 L280 70" stroke="#70f0e5" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
        <path d="M200 430 L300 430" stroke="#70f0e5" strokeWidth="4" strokeLinecap="round" opacity="0.5" />

        {/* Monitor */}
        <rect x="130" y="150" width="240" height="160" rx="10" fill="#0f1f23" stroke="#70f0e5" strokeWidth="4" />
        <rect x="145" y="165" width="210" height="120" rx="4" fill="#091316" />
        
        {/* Monitor stand */}
        <path d="M220 310 L200 370 H300 L280 310 Z" fill="#0f1f23" stroke="#70f0e5" strokeWidth="4" strokeLinejoin="round" />
        
        {/* Code mock on screen */}
        <rect x="160" y="180" width="80" height="8" rx="2" fill="#70f0e5" opacity="0.8" />
        <rect x="160" y="195" width="120" height="8" rx="2" fill="#50f4e4" opacity="0.6" />
        <rect x="160" y="210" width="50" height="8" rx="2" fill="#0c8086" />
        <rect x="160" y="225" width="140" height="8" rx="2" fill="#70f0e5" opacity="0.7" />
        <rect x="160" y="240" width="90" height="8" rx="2" fill="#50f4e4" opacity="0.5" />

        {/* Small floating circles / stars */}
        <circle cx="90" cy="120" r="6" fill="#70f0e5" />
        <circle cx="390" cy="130" r="4" fill="#50f4e4" />
        <circle cx="120" cy="380" r="5" fill="#0c8086" />
        <circle cx="370" cy="360" r="7" fill="#70f0e5" />
        
        {/* Programmer head silhouette glowing */}
        <circle cx="250" cy="225" r="30" fill="#70f0e5" opacity="0.1" />
        <path d="M220 275 C220 255, 280 255, 280 275 Z" fill="#70f0e5" opacity="0.1" />

        <defs>
          <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#70f0e5" />
            <stop offset="100%" stopColor="#091316" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};

export const AboutIllustration = () => {
  return (
    <div className="w-full max-w-[400px] mx-auto animate-float" style={{ animationDelay: '1s' }}>
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto filter drop-shadow-[0_0_15px_rgba(112,240,229,0.2)]"
      >
        {/* Background Radial Glow */}
        <circle cx="250" cy="250" r="180" fill="url(#aboutGlow)" opacity="0.15" />

        {/* Neural Network Nodes representing AI/ML */}
        {/* Connections */}
        <line x1="150" y1="150" x2="250" y2="100" stroke="#70f0e5" strokeWidth="2" opacity="0.6" />
        <line x1="250" y1="100" x2="350" y2="150" stroke="#70f0e5" strokeWidth="2" opacity="0.6" />
        <line x1="150" y1="150" x2="150" y2="280" stroke="#70f0e5" strokeWidth="2" opacity="0.4" />
        <line x1="350" y1="150" x2="350" y2="280" stroke="#70f0e5" strokeWidth="2" opacity="0.4" />
        <line x1="150" y1="280" x2="250" y2="350" stroke="#70f0e5" strokeWidth="2" opacity="0.6" />
        <line x1="350" y1="280" x2="250" y2="350" stroke="#70f0e5" strokeWidth="2" opacity="0.6" />
        <line x1="250" y1="100" x2="250" y2="220" stroke="#70f0e5" strokeWidth="1.5" opacity="0.5" />
        <line x1="150" y1="150" x2="250" y2="220" stroke="#70f0e5" strokeWidth="1.5" opacity="0.5" />
        <line x1="350" y1="150" x2="250" y2="220" stroke="#70f0e5" strokeWidth="1.5" opacity="0.5" />
        <line x1="150" y1="280" x2="250" y2="220" stroke="#70f0e5" strokeWidth="1.5" opacity="0.5" />
        <line x1="350" y1="280" x2="250" y2="220" stroke="#70f0e5" strokeWidth="1.5" opacity="0.5" />
        <line x1="250" y1="350" x2="250" y2="220" stroke="#70f0e5" strokeWidth="1.5" opacity="0.5" />

        {/* Nodes */}
        <circle cx="250" cy="100" r="16" fill="#0f1f23" stroke="#70f0e5" strokeWidth="3" />
        <circle cx="150" cy="150" r="16" fill="#0f1f23" stroke="#70f0e5" strokeWidth="3" />
        <circle cx="350" cy="150" r="16" fill="#0f1f23" stroke="#70f0e5" strokeWidth="3" />
        <circle cx="250" cy="220" r="22" fill="#0f1f23" stroke="#50f4e4" strokeWidth="4" />
        <circle cx="150" cy="280" r="16" fill="#0f1f23" stroke="#70f0e5" strokeWidth="3" />
        <circle cx="350" cy="280" r="16" fill="#0f1f23" stroke="#70f0e5" strokeWidth="3" />
        <circle cx="250" cy="350" r="16" fill="#0f1f23" stroke="#70f0e5" strokeWidth="3" />

        {/* Icons in Nodes */}
        {/* Brain/AI inside center node */}
        <path d="M242 215 C242 210, 246 208, 250 208 C254 208, 258 210, 258 215 C258 220, 250 220, 250 226" stroke="#70f0e5" strokeWidth="2" strokeLinecap="round" />
        <circle cx="250" cy="231" r="1.5" fill="#70f0e5" />
        
        {/* ML details inside other nodes */}
        <circle cx="250" cy="100" r="4" fill="#70f0e5" />
        <line x1="145" y1="145" x2="155" y2="155" stroke="#70f0e5" strokeWidth="2" />
        <line x1="155" y1="145" x2="145" y2="155" stroke="#70f0e5" strokeWidth="2" />
        <rect x="345" y="145" width="10" height="10" fill="#70f0e5" />
        <path d="M145 280 H155" stroke="#70f0e5" strokeWidth="2" />
        <path d="M346 276 L354 284" stroke="#70f0e5" strokeWidth="2" />
        
        {/* Gears on sides */}
        <circle cx="80" cy="350" r="30" stroke="#70f0e5" strokeWidth="2" strokeDasharray="6 4" opacity="0.5" />
        <circle cx="80" cy="350" r="15" stroke="#70f0e5" strokeWidth="2" opacity="0.5" />

        <circle cx="420" cy="100" r="24" stroke="#70f0e5" strokeWidth="2" strokeDasharray="6 4" opacity="0.4" />
        <circle cx="420" cy="100" r="10" stroke="#70f0e5" strokeWidth="2" opacity="0.4" />

        <defs>
          <radialGradient id="aboutGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#70f0e5" />
            <stop offset="100%" stopColor="#091316" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};
