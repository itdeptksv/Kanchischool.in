import React from 'react';

const LOGO_VIDEO = `${process.env.PUBLIC_URL}/Kanchi_Sankara_Logo_Intro.mp4`;

export default function AnimatedLogo({ className = '', style }) {
  return (
    <video
      className={className}
      style={style}
      src={LOGO_VIDEO}
      aria-label="Kanchi Sankara Schools"
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
    />
  );
}
