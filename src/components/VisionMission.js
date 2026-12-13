import React from 'react';

const VISION_MISSION = [
  {
    icon: 'fa-eye',
    title: 'Our Objective',
    desc: 'To provide holistic and quality education that develops knowledge, skills, values, creativity, and confidence in every student, preparing them to become responsible individuals and future leaders.',
  },
  {
    icon: 'fa-bullseye',
    title: 'Our Mission',
    desc: 'To deliver quality education through innovative teaching, strong values, and a nurturing environment that inspires students to achieve their highest potential.',
  },
];

export default function VisionMission() {
  return (
    <>
      <section id="about-vision" className="vm-sec">
        <div className="vm-inner">
          <div className="vm-head">
            <span className="vm-tag">Vision & Mission</span>
            <h2 className="vm-title">Guiding Principles</h2>
            <p className="vm-sub">Our foundation is built on a clear vision and steadfast mission that guide every decision and action.</p>
          </div>
          <div className="vm-cards">
            {VISION_MISSION.map((item, i) => (
              <div key={i} className="vm-card">
                <div className="vm-icon"><i className={`fa-solid ${item.icon}`} /></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .vm-sec {
          background: #f8faff;
          padding: 52px 20px 44px;
          border-top: 1px solid #e8edf5;
        }
        .vm-inner {
          max-width: 1000px;
          margin: 0 auto;
        }
        .vm-head {
          text-align: center;
          margin-bottom: 40px;
        }
        .vm-tag {
          display: inline-block;
          background: #edf7ee;
          color: #2e7d32;
          font-size: 12px; font-weight: 700;
          letter-spacing: .8px; text-transform: uppercase;
          padding: 4px 14px; border-radius: 20px;
          margin-bottom: 10px;
        }
        .vm-title {
          font-size: 28px; font-weight: 800;
          color: #062B69; margin-bottom: 10px; line-height: 1.25;
        }
        .vm-sub {
          font-size: 15px; color: #555;
          max-width: 560px; margin: 0 auto; line-height: 1.6;
        }
        .vm-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }
        .vm-card {
          background: #fff;
          border: 1.5px solid #dde6f5;
          border-radius: 16px;
          padding: 32px 28px;
          text-align: center;
          transition: transform .22s, box-shadow .22s;
        }
        .vm-card:hover { transform: translateY(-6px); box-shadow: 0 14px 36px rgba(6,43,105,.12); }
        .vm-icon {
          width: 64px; height: 64px; border-radius: 50%;
          background: linear-gradient(135deg, #2e7d32, #1565c0);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 18px;
          font-size: 24px; color: #fff;
        }
        .vm-card h3 {
          font-size: 18px; font-weight: 700;
          color: #062B69; margin-bottom: 10px;
        }
        .vm-card p {
          font-size: 14px; color: #555; line-height: 1.65;
        }
        @media (max-width: 700px) {
          .vm-cards { grid-template-columns: 1fr; }
          .vm-title { font-size: 22px; }
        }
      `}</style>
    </>
  );
}