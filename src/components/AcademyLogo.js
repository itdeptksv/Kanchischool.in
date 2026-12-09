import React from 'react';

export default function AcademyLogo({ size = 60 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"
      width={size} height={size} style={{ flexShrink: 0, borderRadius: '50%', border: '2px solid #FDC629' }}>
      <defs>
        <path id="al-top" d="M 150,150 m -118,0 a 118,118 0 1,1 236,0"/>
        <path id="al-mid" d="M 150,150 m -85,0 a 85,85 0 1,1 170,0"/>
        <path id="al-bot" d="M 62,210 a 95,95 0 0,0 176,0"/>
        <path id="al-out" d="M 14,175 a 138,138 0 0,0 272,0"/>
      </defs>

      {/* white bg */}
      <circle cx="150" cy="150" r="150" fill="white"/>
      {/* outer red ring */}
      <circle cx="150" cy="150" r="142" fill="#CC0000"/>
      {/* yellow body */}
      <circle cx="150" cy="150" r="134" fill="#FFD700"/>
      {/* inner red ring */}
      <circle cx="150" cy="150" r="108" fill="#CC0000"/>
      {/* inner yellow */}
      <circle cx="150" cy="150" r="100" fill="#FFD700"/>

      {/* top curved text */}
      <text fontFamily="Arial,sans-serif" fontSize="13" fontWeight="900" fill="#CC0000">
        <textPath href="#al-top" startOffset="50%" textAnchor="middle">
          Kanchi Sri Sankara Academy Matric. Hr. Sec. School
        </textPath>
      </text>

      {/* Om sun gear */}
      <circle cx="150" cy="90" r="24" fill="none" stroke="#CC0000" strokeWidth="2" strokeDasharray="5 2.5"/>
      <circle cx="150" cy="90" r="19" fill="#FFD700" stroke="#CC0000" strokeWidth="1.5"/>
      <text x="150" y="100" textAnchor="middle" fontSize="24" fontWeight="900" fill="#CC0000" fontFamily="serif">ॐ</text>

      {/* Chinese characters */}
      <text x="150" y="162" textAnchor="middle" fontSize="54" fontWeight="900" fill="#CC0000" fontFamily="serif">學自</text>

      {/* West Tiruchendur */}
      <text fontFamily="Arial,sans-serif" fontSize="13" fontWeight="900" fill="#CC0000">
        <textPath href="#al-mid" startOffset="50%" textAnchor="middle">West Tiruchendur</textPath>
      </text>

      {/* stars */}
      <text x="68"  y="214" fontSize="15" fill="#CC0000" textAnchor="middle">★</text>
      <text x="232" y="214" fontSize="15" fill="#CC0000" textAnchor="middle">★</text>

      {/* outer bottom text */}
      <text fontFamily="Arial,sans-serif" fontSize="13" fontWeight="900" fill="#CC0000">
        <textPath href="#al-out" startOffset="50%" textAnchor="middle">
          Accumulate Knowledge &amp; Practise Constantly
        </textPath>
      </text>
    </svg>
  );
}
