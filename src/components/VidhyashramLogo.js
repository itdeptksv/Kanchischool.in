import React from 'react';
import AnimatedLogo from './AnimatedLogo';

export default function VidhyashramLogo({ size = 60 }) {
  const h = Math.round(size * 1.1);
  return (
    <AnimatedLogo
      className="vidhyashram-logo"
      style={{ width: size, height: h, objectFit: 'contain', flexShrink: 0 }}
    />
  );
}
