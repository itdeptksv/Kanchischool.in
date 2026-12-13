import React from 'react';

const ITEMS = [
  { date: '08 Dec 2026', text: 'Kanchi School Portal is now more powerful and user friendly.' },
  { date: '06 Dec 2026', text: 'New features have been added to the Student Skills Portal.' },
  { date: '05 Dec 2026', text: 'ATL Innovation Lab activities have been announced.' },
  { date: '04 Dec 2026', text: 'The exam schedule for JEE and NEET has been released.' },
];

export default function LatestUpdates() {
  return (
    <>
      <div className="lu">
        <div className="lu-hd">
          <div className="lu-ht">
            <i className="fa-solid fa-bullhorn" />
            <span>Latest Updates</span>
          </div>
          <a href="#!" className="lu-va">View All <i className="fa-solid fa-arrow-right" /></a>
        </div>
        <div className="lu-body">
          {ITEMS.map((u, i) => (
            <div key={i} className="lu-row">
              <span className="lu-dot" />
              <span className="lu-date"><i className="fa-regular fa-calendar" /> {u.date}</span>
              <span className="lu-sep">|</span>
              <span className="lu-txt">{u.text}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .lu {
          background: #fff; border-radius: 14px; overflow: hidden;
          box-shadow: 0 2px 16px rgba(6,43,105,.1);
          border: 1px solid #dde6f5; height: 100%;
        }
        .lu-hd {
          background: linear-gradient(90deg, #062B69, #0755B8);
          padding: 14px 20px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .lu-ht { display: flex; align-items: center; gap: 10px; color: #fff; font-size: 16px; font-weight: 700; }
        .lu-ht i { color: #FDC629; font-size: 19px; }
        .lu-va { color: #FDC629; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 5px; transition: color .15s; }
        .lu-va:hover { color: #fff; }
        .lu-body { padding: 2px 0; }
        .lu-row {
          display: flex; align-items: center; gap: 9px;
          padding: 12px 20px; border-bottom: 1px solid #f0f4f8;
          transition: background .14s;
        }
        .lu-row:last-child { border-bottom: none; }
        .lu-row:hover { background: #f8faff; }
        .lu-dot { width: 8px; height: 8px; border-radius: 50%; background: #FDC629; flex-shrink: 0; }
        .lu-date { color: #0755B8; font-size: 12px; font-weight: 600; white-space: nowrap; display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
        .lu-sep { color: #ccc; font-size: 14px; flex-shrink: 0; }
        .lu-txt { color: #333; font-size: 13px; line-height: 1.4; }
      `}</style>
    </>
  );
}
