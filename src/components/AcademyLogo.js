import React from 'react';
import AnimatedLogo from './AnimatedLogo';

export default function AcademyLogo({ size = 60 }) {
  return (
    <AnimatedLogo
      className="academy-logo"
      style={{ width: size, height: size, objectFit: 'contain', flexShrink: 0 }}
    />
  );
}
