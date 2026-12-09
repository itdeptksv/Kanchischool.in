import React from 'react';

const P = process.env.PUBLIC_URL;

export default function Hero() {
  return (
    <>
      <section className="hero-banner">

        {/* slider arrows */}
        <button className="h-arr h-arr-l"><i className="fa-solid fa-chevron-left" /></button>
        <button className="h-arr h-arr-r"><i className="fa-solid fa-chevron-right" /></button>

        <div className="hero-image-viewer">
          <img src="/background.webp" alt="Kanchi Sankara Schools Digital Hub" className="h-ann-img" />
        </div>

        {/* text overlay on left */}
        <div className="h-overlay">
          <div className="h-left">
            <p className="h-welcome">Welcome to</p>
            <h1 className="h-title">Kanchi Sankara<br />Schools</h1>
            <h2 className="h-hub">Digital Hub</h2>
            <p className="h-tag">Nurturing Minds... Inspiring Futures...</p>
            <a href="#portals" className="h-btn">
              Explore Our Portals &nbsp;<i className="fa-solid fa-arrow-right" />
            </a>
          </div>
        </div>

        <div className="h-wave" />
      </section>

      <style>{`
        .hero-banner {
          width: 100vw;
          min-height: clamp(180px, 30vw, 350px);
          margin: 0 auto;
          padding: 0;
          position: relative;
          background-color: #062B69;
          overflow-x: clip;
        }
        .hero-image-viewer {
          width: min(63vw, 860px);
          margin-left: auto;
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          pointer-events: none;
        }
        .hero-image-viewer::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url('/background.webp') center / 100% 100% no-repeat;
          filter: blur(25px);
          opacity: .35;
          transform: scale(1.08);
        }
        .h-ann-img {
          display: block;
          width: 100%;
          height: auto;
          max-width: 100%;
          position: relative;
          z-index: 1;
          object-fit: contain;
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .35) 7%, #000 20%, #000 80%, rgba(0, 0, 0, .35) 93%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .35) 7%, #000 20%, #000 80%, rgba(0, 0, 0, .35) 93%, transparent 100%);
        }

        /* dark gradient overlay on left for text readability */
        .h-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(4,29,90,0.82) 0%,
            rgba(6,43,105,0.68) 26%,
            rgba(6,43,105,0.08) 50%,
            transparent 100%
          );
          display: flex;
          align-items: center;
          padding: 0 72px;
          z-index: 2;
        }
        .h-left { max-width: 340px; line-height: 1.2; }

        .h-welcome {
          font-family: 'Dancing Script', cursive;
          font-size: 36px; font-weight: 700;
          color: #FDC629; line-height: 1.1; margin-bottom: 0;
          text-shadow: 0 2px 8px rgba(0,0,0,0.6);
        }
        .h-title {
          font-size: 38px; font-weight: 800; color: #fff;
          line-height: 1.15; margin-bottom: 0;
          text-shadow: 0 2px 10px rgba(0,0,0,0.7);
        }
        .h-hub {
          font-size: 46px; font-weight: 800; color: #FDC629;
          line-height: 1.1; margin-bottom: 12px;
          text-shadow: 0 2px 10px rgba(0,0,0,0.6);
        }
        .h-tag {
          color: rgba(255,255,255,.92); font-size: 15px;
          font-style: italic; margin-bottom: 28px; letter-spacing: .3px;
          text-shadow: 0 1px 6px rgba(0,0,0,0.6);
        }
        .h-btn {
          display: inline-flex; align-items: center;
          background: #FDC629; color: #062B69;
          padding: 13px 28px; border-radius: 32px;
          font-weight: 700; font-size: 15px;
          box-shadow: 0 4px 18px rgba(253,198,41,.5);
          transition: all .22s;
        }
        .h-btn:hover { background: #f5a623; transform: translateY(-2px); }

        /* slider arrows */
        .h-arr {
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 42px; height: 42px; border-radius: 50%;
          background: rgba(255,255,255,0.18);
          border: 2px solid rgba(255,255,255,0.4);
          color: #fff; font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          z-index: 10; transition: background .2s; cursor: pointer;
        }
        .h-arr:hover { background: rgba(255,255,255,0.32); }
        .h-arr-l { left: 16px; }
        .h-arr-r { right: 16px; }

        /* wave */
        .h-wave {
          position: absolute; bottom: -1px; left: 0; right: 0;
          height: 48px; background: #e8edf5;
          clip-path: ellipse(55% 100% at 50% 100%);
          z-index: 0;
        }

        @media (max-width: 1100px) {
          .h-overlay { padding: 0 40px; }
          .h-left { max-width: 280px; }
          .h-title { font-size: 28px; }
          .h-hub   { font-size: 34px; }
          .h-welcome { font-size: 28px; }
        }
        @media (max-width: 768px) {
          .h-overlay { padding: 0 20px; align-items: flex-start; padding-top: 20px; }
          .h-left { max-width: 100%; }
          .h-title { font-size: 22px; }
          .h-hub   { font-size: 26px; }
          .h-welcome { font-size: 22px; }
          .h-tag { font-size: 13px; margin-bottom: 16px; }
          .h-btn { padding: 10px 20px; font-size: 13px; }
          .h-arr { display: none; }
          .h-wave { height: 30px; }
        }
      `}</style>
    </>
  );
}
