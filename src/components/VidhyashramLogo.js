import React from 'react';

export default function VidhyashramLogo({ size = 60 }) {
  const h = Math.round(size * 1.1);
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 330"
      width={size} height={h} style={{ flexShrink: 0, border: '2px solid #FDC629', borderRadius: '4px', background: '#fff' }}>
      <defs>
        <clipPath id="vl-clip">
          <path d="M150,315 C150,315 18,255 18,128 L18,26 Q18,12 32,12 L268,12 Q282,12 282,26 L282,128 C282,255 150,315 150,315Z"/>
        </clipPath>
        <radialGradient id="vl-sun" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#FFD700"/>
          <stop offset="100%" stopColor="#f5a623"/>
        </radialGradient>
      </defs>

      <rect width="300" height="330" fill="white"/>

      {/* shield outer navy */}
      <path d="M150,315 C150,315 18,255 18,128 L18,26 Q18,12 32,12 L268,12 Q282,12 282,26 L282,128 C282,255 150,315 150,315Z"
        fill="#1a3a8f" stroke="#0d2266" strokeWidth="5"/>

      {/* shield inner white */}
      <path d="M150,298 C150,298 32,244 32,126 L32,26 Q32,20 38,20 L262,20 Q268,20 268,26 L268,126 C268,244 150,298 150,298Z"
        fill="white"/>

      {/* blue rays */}
      <g clipPath="url(#vl-clip)" opacity="0.4">
        {[22,45,68,91,114,137,160,183,206,229,252,275].map((x,i) => (
          <line key={i} x1="150" y1="168" x2={x} y2="20" stroke="#5bc8f5" strokeWidth="3.5"/>
        ))}
        <line x1="150" y1="168" x2="32"  y2="90"  stroke="#5bc8f5" strokeWidth="3"/>
        <line x1="150" y1="168" x2="268" y2="90"  stroke="#5bc8f5" strokeWidth="3"/>
        <line x1="150" y1="168" x2="32"  y2="150" stroke="#5bc8f5" strokeWidth="2.5"/>
        <line x1="150" y1="168" x2="268" y2="150" stroke="#5bc8f5" strokeWidth="2.5"/>
      </g>

      {/* open book */}
      <g clipPath="url(#vl-clip)">
        <path d="M50,182 Q150,165 250,182 L250,220 Q150,202 50,220Z" fill="#e8f4ff" stroke="#1a3a8f" strokeWidth="2"/>
        <line x1="150" y1="165" x2="150" y2="220" stroke="#1a3a8f" strokeWidth="2.5"/>
        <path d="M48,180 Q150,163 252,180" fill="none" stroke="#1a7abf" strokeWidth="5"/>
        <path d="M48,222 Q150,205 252,222" fill="none" stroke="#1a7abf" strokeWidth="5"/>
        <path d="M50,220 Q150,202 250,220 L250,232 Q150,214 50,232Z" fill="#111" opacity="0.65"/>

        {/* golden sun */}
        <path d="M94,165 A56,56 0 0,1 206,165" fill="url(#vl-sun)"/>
        <path d="M102,165 A48,48 0 0,1 198,165" fill="#FFD700"/>

        {/* pen nib */}
        <polygon points="150,105 142,165 150,157 158,165" fill="#5c2d00"/>
        <polygon points="142,165 150,157 158,165" fill="#3a1a00"/>
        <circle cx="150" cy="165" r="4.5" fill="#2a0e00"/>

        {/* trunk */}
        <path d="M150,165 L150,55" stroke="#7a3d00" strokeWidth="10" strokeLinecap="round"/>
        <path d="M150,98 Q128,76 112,60" stroke="#7a3d00" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <path d="M150,98 Q172,76 188,60" stroke="#7a3d00" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <path d="M150,118 Q120,96 102,78" stroke="#8B4513" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
        <path d="M150,118 Q180,96 198,78" stroke="#8B4513" strokeWidth="5.5" strokeLinecap="round" fill="none"/>

        {/* aerial roots */}
        <path d="M114,88 Q106,118 104,150" stroke="#8B4513" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M186,88 Q194,118 196,150" stroke="#8B4513" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <path d="M104,98 Q95,130 93,162" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M196,98 Q205,130 207,162" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M122,78 Q114,110 112,142" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M178,78 Q186,110 188,142" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>

        {/* leaves */}
        <ellipse cx="106" cy="55" rx="24" ry="15" fill="#2d8a2d" transform="rotate(-28,106,55)"/>
        <ellipse cx="126" cy="38" rx="22" ry="14" fill="#3aaa3a" transform="rotate(-14,126,38)"/>
        <ellipse cx="150" cy="32" rx="22" ry="14" fill="#2d8a2d"/>
        <ellipse cx="174" cy="38" rx="22" ry="14" fill="#3aaa3a" transform="rotate(14,174,38)"/>
        <ellipse cx="194" cy="55" rx="24" ry="15" fill="#2d8a2d" transform="rotate(28,194,55)"/>
        <ellipse cx="92"  cy="72" rx="20" ry="13" fill="#4cbb4c" transform="rotate(-38,92,72)"/>
        <ellipse cx="208" cy="72" rx="20" ry="13" fill="#4cbb4c" transform="rotate(38,208,72)"/>
        <ellipse cx="114" cy="44" rx="17" ry="11" fill="#5cd65c" transform="rotate(-20,114,44)"/>
        <ellipse cx="186" cy="44" rx="17" ry="11" fill="#5cd65c" transform="rotate(20,186,44)"/>
        <ellipse cx="138" cy="34" rx="15" ry="10" fill="#4cbb4c" transform="rotate(-8,138,34)"/>
        <ellipse cx="162" cy="34" rx="15" ry="10" fill="#4cbb4c" transform="rotate(8,162,34)"/>
      </g>

      {/* banner */}
      <path d="M20,232 L280,232 L280,260 Q150,274 20,260Z" fill="#1a3a8f"/>
      <path d="M20,232 L33,246 L20,260" fill="#0d2266"/>
      <path d="M280,232 L267,246 L280,260" fill="#0d2266"/>
      <text x="150" y="252" textAnchor="middle" fontSize="15" fontWeight="900" fill="white" fontFamily="Arial,sans-serif">
        Kanchi Sankara Vidhyashram
      </text>

      {/* sub */}
      <text x="150" y="278" textAnchor="middle" fontSize="11" fontWeight="800" fill="#1a3a8f" fontFamily="Arial,sans-serif" letterSpacing="1">
        BUILDING COMPETENCIES
      </text>
    </svg>
  );
}
