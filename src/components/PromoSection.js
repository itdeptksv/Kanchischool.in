import React from 'react';

export default function PromoSection() {
  return (
    <>
      <div className="ps">
        {/* subtle building watermark */}
        <div className="ps-wm" aria-hidden="true">🏛</div>

        <div className="ps-trophy">🏆</div>

        <div className="ps-body">
          <h3 className="ps-h">
            Empowering Students<br />
            for a <span className="ps-gold">Digital Tomorrow</span>
          </h3>
          <div className="ps-pills">
            {['Learn','Practice','Excel','Grow'].map(t => (
              <span key={t} className="ps-pill">
                <i className="fa-solid fa-circle-check" /> {t}
              </span>
            ))}
          </div>
        </div>

        <div className="ps-cta">
          <a href="#!" className="ps-btn">Know More <i className="fa-solid fa-arrow-right" /></a>
        </div>
      </div>

      <style>{`
        .ps {
          background: linear-gradient(130deg, #041d5a 0%, #062B69 40%, #0a3d8f 70%, #0755B8 100%);
          border-radius: 14px;
          padding: 26px 22px;
          display: flex; align-items: center; gap: 18px;
          box-shadow: 0 4px 24px rgba(6,43,105,.28);
          position: relative; overflow: hidden; height: 100%;
        }
        /* ring decorations */
        .ps::before {
          content: ''; position: absolute; top: -40px; right: -40px;
          width: 180px; height: 180px; border-radius: 50%;
          border: 2px solid rgba(253,198,41,.12); pointer-events: none;
        }
        .ps::after {
          content: ''; position: absolute; bottom: -35px; left: 28%;
          width: 150px; height: 150px; border-radius: 50%;
          border: 1.5px solid rgba(253,198,41,.08); pointer-events: none;
        }
        /* building watermark */
        .ps-wm {
          position: absolute; right: 130px; top: 50%; transform: translateY(-50%);
          font-size: 120px; opacity: .04; pointer-events: none; user-select: none;
        }
        .ps-trophy {
          font-size: 78px; line-height: 1; flex-shrink: 0; z-index: 1;
          filter: drop-shadow(0 4px 14px rgba(253,198,41,.6));
        }
        .ps-body { flex: 1; z-index: 1; }
        .ps-h { color: #fff; font-size: 19px; font-weight: 700; line-height: 1.38; margin-bottom: 14px; }
        .ps-gold { color: #FDC629; }
        .ps-pills { display: flex; flex-wrap: wrap; gap: 12px; }
        .ps-pill { color: #fff; font-size: 13px; font-weight: 500; display: flex; align-items: center; gap: 5px; }
        .ps-pill i { color: #FDC629; }
        .ps-cta { flex-shrink: 0; z-index: 1; }
        .ps-btn {
          display: inline-flex; align-items: center; gap: 7px;
          background: #FDC629; color: #062B69;
          padding: 12px 20px; border-radius: 30px;
          font-weight: 700; font-size: 14px;
          box-shadow: 0 4px 14px rgba(253,198,41,.42);
          transition: all .22s; white-space: nowrap;
        }
        .ps-btn:hover { background: #f5a623; transform: translateY(-2px); }
        @media (max-width: 640px) {
          .ps { flex-direction: column; text-align: center; }
          .ps-pills { justify-content: center; }
          .ps-cta { width: 100%; text-align: center; }
        }
      `}</style>
    </>
  );
}
