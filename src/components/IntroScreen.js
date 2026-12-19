import React, { useRef, useEffect } from 'react';

export default function IntroScreen({ onFinish }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const finish = () => onFinish();

    video.playbackRate = 2.5;

    video.addEventListener('ended', finish);
    video.addEventListener('error', finish);

    // Fallback: if video hasn't ended within ~4s (10s / 2.5x), proceed anyway
    const fallback = setTimeout(finish, 4000);

    return () => {
      video.removeEventListener('ended', finish);
      video.removeEventListener('error', finish);
      clearTimeout(fallback);
    };
  }, [onFinish]);

  return (
    <div style={styles.overlay}>
      <video
        ref={videoRef}
        src={`${process.env.PUBLIC_URL}/Kanchi_Sankara_Logo_Intro.mp4`}
        autoPlay
        muted
        playsInline
        style={styles.video}
      />
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: '#062B69',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  video: {
    maxWidth: '90vw',
    maxHeight: '90vh',
    width: 'auto',
    height: 'auto',
    objectFit: 'contain',
  },
};
