import React from 'react';

const P = process.env.PUBLIC_URL;
const KSV_LOGO = `${P}/ksv%20logo.jpeg`;
const KANCHI_ANIMATION = `${P}/kanchi-logo-animation.mp4`;

const APPS = [
  {
    short: 'KTA',
    title: 'Kanchi Testing Agency',
    org: 'Kanchi Sankara Vidhyashram',
    release: 'October',
    desc: 'Online Examination and Assessment Management System.',
    icon: 'fa-file-pen',
    logo: KSV_LOGO,
    color: '#1565c0', bg: '#eef4ff', bd: '#c5d9f8',
    url: 'https://ktaedu.in/',
  },
  {
    short: 'KSE',
    title: 'Kanchi Skill Education',
    org: null,
    release: 'December',
    desc: 'Student Skills Development and Competency Management Platform.',
    icon: 'fa-brain',
    video: KANCHI_ANIMATION,
    color: '#2e7d32', bg: '#edf7ee', bd: '#b8deba',
    url: 'https://kanchiskillseducation.cloud.run/',
  },
  {
    short: null,
    title: 'Kanchi Transport',
    org: null,
    release: null,
    desc: 'School Transportation and Bus Management System.',
    icon: 'fa-bus-simple',
    color: '#e65100', bg: '#fff8f0', bd: '#ffcc80',
    url: '#transport',
  },
];

export default function PortalCards() {
  return (
    <>
      <section id="portals" className="pc-sec">
        <h2 className="pc-heading">Our Applications</h2>
        <div className="pc-grid">
          {APPS.map(app => (
            <div key={app.title} className="pc-card" style={{ '--c': app.color, '--bg': app.bg, '--bd': app.bd }}>
               <div className="pc-icon-wrap" style={{ background: `radial-gradient(circle,${app.color}28 0%,${app.color}10 100%)`, border: `2px solid ${app.color}40` }}>
                 {app.video ? (
                   <video src={app.video} className="pc-video" autoPlay loop muted playsInline />
                 ) : app.logo ? (
                   <img src={app.logo} alt={app.title} className="pc-logo" />
                 ) : (
                   <i className={`fa-solid ${app.icon}`} style={{ color: app.color }} />
                 )}
               </div>
              {app.short && <span className="pc-short" style={{ background: app.color }}>{app.short}</span>}
              <h3 className="pc-title">{app.title}</h3>
              {app.org && <p className="pc-org">{app.org}</p>}
              <p className="pc-desc">{app.desc}</p>
              {app.release && <p className="pc-release"><i className="fa-regular fa-calendar" /> Release: {app.release}</p>}
              <a href={app.url} className="pc-btn" style={{ background: app.color }} target="_blank" rel="noopener noreferrer">
                Open Application &nbsp;<i className="fa-solid fa-arrow-up-right-from-square" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .pc-sec {
          max-width: 1200px; margin: 0 auto;
          padding: 32px 20px 28px;
        }
        .pc-heading {
          text-align: center; font-size: 22px; font-weight: 800;
          color: #062B69; margin-bottom: 24px; letter-spacing: .3px;
        }
        .pc-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }
        .pc-card {
          background: var(--bg);
          border: 1.5px solid var(--bd);
          border-radius: 18px;
          padding: 28px 22px 22px;
          display: flex; flex-direction: column; align-items: center;
          text-align: center;
          box-shadow: 0 3px 16px rgba(0,0,0,.07);
          transition: transform .22s, box-shadow .22s;
          position: relative;
        }
        .pc-card:hover { transform: translateY(-6px); box-shadow: 0 12px 32px rgba(0,0,0,.13); }
        .pc-icon-wrap {
          width: 76px; height: 76px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 32px; margin-bottom: 14px; flex-shrink: 0;
        }
        .pc-logo {
          width: 100%; height: 100%; object-fit: contain;
          border-radius: 50%;
        }
        .pc-video {
          width: 100%; height: 100%; object-fit: cover;
          border-radius: 50%;
        }
        .pc-short {
          color: #fff; font-size: 11px; font-weight: 700;
          padding: 3px 10px; border-radius: 20px;
          margin-bottom: 10px; letter-spacing: .5px;
        }
        .pc-title {
          font-size: 17px; font-weight: 800; color: var(--c);
          margin-bottom: 5px; line-height: 1.3;
        }
        .pc-org {
          font-size: 11.5px; color: #666; margin-bottom: 6px; font-style: italic;
        }
        .pc-desc {
          font-size: 13px; color: #444; line-height: 1.55;
          flex: 1; margin-bottom: 10px;
        }
        .pc-release {
          font-size: 12px; color: #777; margin-bottom: 16px;
          display: flex; align-items: center; gap: 5px;
        }
        .pc-btn {
          display: inline-flex; align-items: center; gap: 7px;
          color: #fff; padding: 11px 22px; border-radius: 30px;
          font-weight: 700; font-size: 13.5px;
          box-shadow: 0 4px 14px rgba(0,0,0,.18);
          transition: opacity .2s, transform .2s;
          margin-top: auto;
        }
        .pc-btn:hover { opacity: .88; transform: translateY(-2px); }
        @media (max-width: 900px) { .pc-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .pc-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
