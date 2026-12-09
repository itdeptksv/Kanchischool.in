import React from 'react';

const P = process.env.PUBLIC_URL;
const KSV_LOGO    = `${P}/ksv%20logo.jpeg`;
const MATRIC_LOGO = `${P}/matric%20logo.jpeg`;

export default function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="ft-in">
          <div className="ft-brand">
            <img src={MATRIC_LOGO} alt="Kanchi Sri Sankara Academy" className="ft-logo ft-logo-circle" />
            <img src={KSV_LOGO}    alt="Kanchi Sankara Vidhyashram" className="ft-logo ft-logo-shield" />
            <div>
              <div className="ft-name">KANCHI SANKARA SCHOOLS</div>
              <div className="ft-loc">West Tiruchendur</div>
            </div>
          </div>

          <div className="ft-div" />

          <div className="ft-vals">
            <span>Knowledge</span><span className="ft-p">|</span>
            <span>Discipline</span><span className="ft-p">|</span>
            <span>Excellence</span>
          </div>

          <div className="ft-div" />

          <div className="ft-right">
            <div className="ft-links">
              <a href="#!">Privacy Policy</a>
              <a href="#!">Terms of Use</a>
              <a href="#!">Help</a>
            </div>
            <div className="ft-social">
              <span>Follow Us :</span>
              <a href="#!" className="ft-si"><i className="fa-brands fa-youtube" /></a>
              <a href="#!" className="ft-si"><i className="fa-brands fa-facebook-f" /></a>
              <a href="#!" className="ft-si"><i className="fa-solid fa-globe" /></a>
            </div>
          </div>
        </div>
        <div className="ft-copy">
          © {new Date().getFullYear()} Kanchi Sankara Schools, West Tiruchendur. All Rights Reserved.
          <div className="ft-dev">Developed by Sathish M.</div>
        </div>
      </footer>

      <style>{`
        .ft {
          background: linear-gradient(90deg, #041e52, #062B69);
          border-top: 3px solid #FDC629;
          border-radius: 18px 18px 0 0;
          margin-top: 8px;
        }
        .ft-in {
          max-width: 1440px; margin: 0 auto;
          display: flex; align-items: center; flex-wrap: wrap;
          gap: 18px; padding: 18px 30px;
        }
        .ft-brand { display: flex; align-items: center; gap: 11px; }
        .ft-logo { width: 50px; height: 50px; object-fit: contain; border: 2px solid #FDC629; background: #fff; flex-shrink: 0; }
        .ft-logo-circle { border-radius: 50%; }
        .ft-logo-shield  { border-radius: 6px; }
        .ft-name { color: #fff; font-size: 14px; font-weight: 700; }
        .ft-loc  { color: #FDC629; font-size: 12px; }
        .ft-div  { width: 1px; height: 42px; background: rgba(255,255,255,.2); }
        .ft-vals { display: flex; align-items: center; gap: 12px; color: rgba(255,255,255,.82); font-size: 14px; font-weight: 500; }
        .ft-p    { color: rgba(255,255,255,.3); }
        .ft-right { display: flex; flex-direction: column; gap: 7px; margin-left: auto; }
        .ft-links { display: flex; gap: 16px; }
        .ft-links a { color: rgba(255,255,255,.65); font-size: 12px; transition: color .15s; }
        .ft-links a:hover { color: #FDC629; }
        .ft-social { display: flex; align-items: center; gap: 9px; color: rgba(255,255,255,.65); font-size: 13px; }
        .ft-si {
          width: 32px; height: 32px; border-radius: 50%;
          background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.2);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 13px; transition: all .2s;
        }
        .ft-si:hover { background: #FDC629; color: #062B69; border-color: #FDC629; }
        .ft-copy {
          text-align: center; color: rgba(255,255,255,.42);
          font-size: 12px; padding: 10px 20px;
          border-top: 1px solid rgba(255,255,255,.1);
        }
        .ft-dev {
          margin-top: 4px; font-size: 11px;
          color: rgba(255,255,255,.28); letter-spacing: .3px;
        }
        @media (max-width: 768px) {
          .ft-in { flex-direction: column; align-items: flex-start; padding: 18px; }
          .ft-div { display: none; }
          .ft-right { margin-left: 0; }
        }
      `}</style>
    </>
  );
}
