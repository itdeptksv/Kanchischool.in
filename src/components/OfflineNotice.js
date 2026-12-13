import React, { useEffect, useState } from 'react';

export default function OfflineNotice() {
  const [isOffline, setIsOffline] = useState(() => !navigator.onLine);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline) {
    return null;
  }

  return (
    <>
      <div className="offline-notice" role="status" aria-live="polite">
        You are offline. Previously loaded content is available.
      </div>
      <style>{`
        .offline-notice {
          position: fixed;
          right: 16px;
          bottom: 16px;
          z-index: 1200;
          max-width: calc(100vw - 32px);
          padding: 12px 18px;
          border: 1px solid rgba(253, 198, 41, .7);
          border-radius: 12px;
          background: #062B69;
          box-shadow: 0 4px 18px rgba(6, 43, 105, .25);
          color: #fff;
          font-size: 13px;
          line-height: 1.5;
        }
        @media (max-width: 560px) {
          .offline-notice {
            right: 12px;
            bottom: 12px;
            left: 12px;
            max-width: none;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}
