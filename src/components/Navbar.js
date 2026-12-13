import React, { useState, useRef, useEffect } from 'react';
import AnimatedLogo from './AnimatedLogo';

const LINKS = [
  { label: 'Home',         icon: 'fa-house',       active: true, href: '#home' },
  { label: 'About Us',     icon: 'fa-circle-info', drop: ['Our Story','Vision & Mission'] },
  { label: 'Applications', icon: 'fa-th-large',    drop: ['Kanchi Testing Agency','Kanchi Skill Education','Kanchi Transport'] },
  { label: 'Contact',      icon: 'fa-envelope',    href: '#contact' },
];

const DROPDOWN_HREF_MAP = {
  'Our Story':        '#about-story',
  'Vision & Mission': '#about-vision',
  'Kanchi Testing Agency': '#portals',
  'Kanchi Skill Education': '#portals',
  'Kanchi Transport': '#transport',
};

export default function Navbar() {
  const [open, setOpen]   = useState(null);
  const [mOpen, setMOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [isInstalled, setIsInstalled] = useState(() => (
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  ));
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpen(null);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpen(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };
    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowInstallHelp(false);
      setIsInstalled(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      setShowInstallHelp(true);
      return;
    }

    const installPrompt = deferredPrompt;
    setDeferredPrompt(null);

    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
    } catch (error) {
      console.error('Unable to show the app installation prompt:', error);
      setShowInstallHelp(true);
    }
  };

  const closeDropdown = () => setOpen(null);

  const handleDropdownClick = (label) => {
    if (open === label) {
      setOpen(null);
    } else {
      setOpen(label);
    }
  };

  const handleDropdownItemClick = (itemLabel, e) => {
    const href = DROPDOWN_HREF_MAP[itemLabel];
    if (href && href !== '#!') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = document.querySelector('.nb')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    }
    setOpen(null);
    if (mOpen) setMOpen(false);
  };

  const handleNavClick = (link) => {
    if (link.drop) {
      return;
    }
    if (link.href && link.href !== '#!') {
      const target = document.querySelector(link.href);
      if (target) {
        const headerHeight = document.querySelector('.nb')?.offsetHeight || 80;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    }
    setOpen(null);
    if (mOpen) setMOpen(false);
  };

  return (
    <>
      <nav className="nb" ref={navRef}>
        <div className="nb-in">

          <div className="nb-brand">
            <AnimatedLogo className="nb-logo" />
            <div className="nb-txt">
              <span className="nb-name">KANCHI SANKARA<br />SCHOOLS</span>
              <span className="nb-sub"><em>Digital Hub</em></span>
            </div>
          </div>

          <button className="nb-hbg" onClick={() => { setMOpen(v => !v); setOpen(null); }}>
            <i className={`fa-solid ${mOpen ? 'fa-xmark' : 'fa-bars'}`} />
          </button>

          <div className={`nb-links${mOpen ? ' open' : ''}`}>
            {LINKS.map(l => (
              <div key={l.label} className={`ni${l.active ? ' act' : ''}`}>
                {l.drop ? (
                  <>
                    <button
                      className="nl"
                      onClick={() => handleDropdownClick(l.label)}
                      aria-haspopup="true"
                      aria-expanded={open === l.label}
                      aria-controls={`dropdown-${l.label.replace(/\s+/g, '-')}`}
                    >
                      <i className={`fa-solid ${l.icon}`} />
                      {l.label}
                      {l.badge && <b className="bdg">{l.badge}</b>}
                      <i className={`fa-solid fa-chevron-down cv${open === l.label ? ' rotated' : ''}`} />
                    </button>
                    {open === l.label && (
                      <div
                        className="drop"
                        id={`dropdown-${l.label.replace(/\s+/g, '-')}`}
                        role="menu"
                      >
                        {l.drop.map(d => (
                          <a
                            key={d}
                            href="#!"
                            role="menuitem"
                            onClick={(e) => handleDropdownItemClick(d, e)}
                          >
                            {d}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={l.href || '#!'}
                    className="nl"
                    onClick={(e) => handleNavClick(l, e)}
                  >
                    <i className={`fa-solid ${l.icon}`} />
                    {l.label}
                    {l.badge && <b className="bdg">{l.badge}</b>}
                  </a>
                )}
              </div>
            ))}

            {!isInstalled && (
              <>
                <button
                  type="button"
                  className="nb-install"
                  onClick={handleInstallClick}
                  aria-expanded={showInstallHelp}
                  aria-controls="nb-install-help"
                >
                  <i className="fa-solid fa-download" aria-hidden="true" />
                  <span>Install App</span>
                </button>
                {showInstallHelp && (
                  <div className="nb-install-help" id="nb-install-help" role="note">
                    <p>Use your browser menu and choose Install app or Add to Home Screen. In Safari, tap Share, then Add to Home Screen.</p>
                    <button type="button" onClick={() => setShowInstallHelp(false)}>Got it</button>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      </nav>

      <style>{`
        .nb {
          background: #fff;
          border-bottom: 3px solid #FDC629;
          border-radius: 0 0 22px 22px;
          box-shadow: 0 3px 18px rgba(6,43,105,.13);
          position: sticky; top: 0; z-index: 1000;
        }
        .nb-in {
          max-width: 1440px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          padding: 8px 24px; gap: 12px; min-height: 80px;
        }
        .nb-brand { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .nb-logo {
          width: 132px; height: 62px; object-fit: contain;
          border-radius: 0; border: 0; background: transparent; flex-shrink: 0;
        }
        .nb-txt { display: flex; flex-direction: column; line-height: 1.2; padding: 0 4px; }
        .nb-name { font-size: 15px; font-weight: 800; color: #062B69; }
        .nb-sub  { font-size: 13px; font-weight: 600; color: #0755B8; }

        .nb-links { display: flex; align-items: center; gap: 2px; }
        .ni { position: relative; }
        .nb-install {
          display: flex; align-items: center; justify-content: center; gap: 7px;
          padding: 9px 14px; border: 0; border-radius: 24px;
          background: #062B69; color: #FDC629;
          font-family: inherit; font-size: 13px; font-weight: 700;
          white-space: nowrap; cursor: pointer;
          transition: background .18s, transform .18s;
        }
        .nb-install:hover { background: #0755B8; transform: translateY(-1px); }
        .nb-install-help {
          position: absolute; top: calc(100% + 8px); right: 0; z-index: 1001;
          width: min(340px, calc(100vw - 32px)); padding: 14px;
          border: 1px solid #dde6f5; border-radius: 12px;
          background: #fff; box-shadow: 0 8px 24px rgba(6,43,105,.16);
          color: #1a1a2e; font-size: 13px; line-height: 1.5;
          white-space: normal;
        }
        .nb-install-help p { margin-bottom: 10px; }
        .nb-install-help button {
          display: block; margin-left: auto; padding: 6px 12px;
          border: 0; border-radius: 18px; background: #eef4ff;
          color: #062B69; font: inherit; font-weight: 600; cursor: pointer;
        }
        .nb-install-help button:hover { background: #dde6f5; }
        .nl {
          display: flex; align-items: center; gap: 5px;
          padding: 8px 13px; border-radius: 26px;
          color: #062B69; font-size: 14px; font-weight: 500;
          white-space: nowrap; transition: background .18s, color .18s;
          background: none; border: none; cursor: pointer;
          font-family: inherit;
        }
        .nl:hover { background: #f0f4ff; color: #0755B8; }
        .ni.act .nl { background: #062B69; color: #fff; }
        .bdg {
          background: #e53e3e; color: #fff; border-radius: 50%;
          width: 18px; height: 18px; font-size: 10px; font-weight: 700;
          font-style: normal; display: flex; align-items: center; justify-content: center;
        }
        .cv { font-size: 10px; transition: transform .2s; }
        .cv.rotated { transform: rotate(180deg); }
        .drop {
          position: absolute; top: calc(100% + 5px); left: 0;
          background: #fff; border-radius: 12px; min-width: 185px;
          box-shadow: 0 8px 30px rgba(6,43,105,.15);
          border: 1px solid #e8edf5; overflow: hidden; z-index: 999;
          animation: fd .14s ease;
        }
        .drop-r { left: auto; right: 0; }
        .drop a { display: block; padding: 10px 16px; color: #062B69; font-size: 13px; transition: background .13s; }
        .drop a:hover { background: #f0f4ff; color: #0755B8; }
        .login-nl { background: #062B69; color: #fff !important; padding: 9px 18px; }
        .login-nl:hover { background: #0755B8 !important; }
        .nb-hbg { display: none; background: none; border: none; font-size: 22px; color: #062B69; padding: 4px; cursor: pointer; }
        @keyframes fd { from { opacity:0; transform:translateY(-5px); } to { opacity:1; transform:translateY(0); } }
        @media (max-width: 1150px) and (min-width: 961px) {
          .nb-install { padding: 9px; }
          .nb-install span { display: none; }
        }
        @media (max-width: 960px) {
          .nb-hbg { display: block; }
          .nb-links {
            display: none; flex-direction: column; align-items: flex-start;
            position: absolute; top: 100%; left: 0; right: 0;
            background: #fff; padding: 10px 14px; gap: 3px;
            box-shadow: 0 8px 22px rgba(0,0,0,.1); border-radius: 0 0 14px 14px;
            z-index: 998;
          }
          .nb-links.open { display: flex; }
          .drop { position: static; box-shadow: none; border: none; background: #f8f9ff; border-radius: 8px; margin-top: 3px; width: 100%; }
          .drop-r { right: auto; }
          .login-ni, .login-nl { width: 100%; justify-content: center; }
          .ni { width: 100%; }
          .nl { width: 100%; justify-content: space-between; }
          .nb-install { width: 100%; }
          .nb-install span { display: inline; }
          .nb-install-help { position: static; width: 100%; }
        }
        @media (max-width: 600px) {
          .nb-name { font-size: 13px; }
        }
      `}</style>
    </>
  );
}