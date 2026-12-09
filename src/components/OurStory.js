import React from 'react';

const PILLARS = [
  { icon: 'fa-book-open',      label: 'Quality Education',   desc: 'Curriculum designed to nurture critical thinking and academic excellence.' },
  { icon: 'fa-seedling',       label: 'Holistic Growth',     desc: 'Balanced development of mind, character, and physical well-being.' },
  { icon: 'fa-lightbulb',      label: 'Innovation',          desc: 'Encouraging curiosity, creativity, and a spirit of lifelong learning.' },
  { icon: 'fa-hands-holding',  label: 'Values & Discipline', desc: 'Rooted in Indian culture, ethics, and a strong sense of responsibility.' },
];

export default function OurStory() {
  return (
    <>
      <section id="about-story" className="os-sec">
        <div className="os-inner">

          {/* heading */}
          <div className="os-head">
            <span className="os-tag">Our Story</span>
            <h2 className="os-title">Nurturing Minds Since Inception</h2>
            <p className="os-sub">A legacy of excellence, values, and transformative education in West Tiruchendur.</p>
          </div>

          {/* story content */}
          <div className="os-body">
            <div className="os-text">
              <p>
                Kanchi Sankara Schools was established with a singular vision — to provide every child with an education that goes beyond textbooks. Rooted in the rich traditions of the Kanchi Kamakoti Peetam, our schools blend timeless Indian values with modern academic rigour to shape well-rounded individuals ready for tomorrow's world.
              </p>
              <p>
                Over the years, we have grown into a trusted institution serving thousands of students across our campuses. Our dedicated faculty, state-of-the-art infrastructure, and student-first approach have consistently produced outstanding results in academics, sports, arts, and community service.
              </p>
              <p>
                Today, through our <strong>Digital Hub</strong>, we extend that commitment into the digital realm — bringing examinations, skill development, and school management into a single, seamless platform accessible to students, parents, and staff alike.
              </p>

            </div>

            {/* pillars */}
            <div className="os-pillars">
              {PILLARS.map(p => (
                <div key={p.label} className="os-pillar">
                  <div className="os-p-icon"><i className={`fa-solid ${p.icon}`} /></div>
                  <h5>{p.label}</h5>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <style>{`
        .os-sec {
          background: #fff;
          padding: 52px 20px 44px;
        }
        .os-inner {
          max-width: 1200px;
          margin: 0 auto;
        }
        .os-head {
          text-align: center;
          margin-bottom: 36px;
        }
        .os-tag {
          display: inline-block;
          background: #eef4ff;
          color: #1565c0;
          font-size: 12px; font-weight: 700;
          letter-spacing: .8px; text-transform: uppercase;
          padding: 4px 14px; border-radius: 20px;
          margin-bottom: 10px;
        }
        .os-title {
          font-size: 28px; font-weight: 800;
          color: #062B69; margin-bottom: 10px; line-height: 1.25;
        }
        .os-sub {
          font-size: 15px; color: #555;
          max-width: 560px; margin: 0 auto; line-height: 1.6;
        }
        .os-body {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 40px;
          align-items: start;
        }
        .os-text p {
          font-size: 14.5px; color: #444;
          line-height: 1.75; margin-bottom: 16px;
        }
        .os-text strong { color: #062B69; }
        .os-vm {
          display: flex; flex-direction: column; gap: 14px;
          margin-top: 8px;
        }
        .os-vm-card {
          display: flex; gap: 14px; align-items: flex-start;
          background: #f4f7ff;
          border-left: 4px solid #FDC629;
          border-radius: 10px;
          padding: 14px 16px;
        }
        .os-vm-card > i {
          font-size: 20px; color: #062B69;
          margin-top: 2px; flex-shrink: 0;
        }
        .os-vm-card h4 {
          font-size: 14px; font-weight: 700;
          color: #062B69; margin-bottom: 4px;
        }
        .os-vm-card p {
          font-size: 13px !important;
          color: #555; line-height: 1.55; margin-bottom: 0 !important;
        }
        .os-pillars {
          display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
        }
        .os-pillar {
          background: #f8faff;
          border: 1.5px solid #dde6f5;
          border-radius: 14px;
          padding: 18px 14px;
          text-align: center;
          transition: transform .2s, box-shadow .2s;
        }
        .os-pillar:hover { transform: translateY(-4px); box-shadow: 0 8px 22px rgba(6,43,105,.1); }
        .os-p-icon {
          width: 48px; height: 48px; border-radius: 50%;
          background: linear-gradient(135deg, #062B69, #0755B8);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 10px;
          font-size: 18px; color: #FDC629;
        }
        .os-pillar h5 {
          font-size: 13.5px; font-weight: 700;
          color: #062B69; margin-bottom: 6px;
        }
        .os-pillar p {
          font-size: 12px; color: #666; line-height: 1.5;
        }
        @media (max-width: 900px) {
          .os-body { grid-template-columns: 1fr; }
          .os-pillars { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .os-title { font-size: 22px; }
          .os-pillars { grid-template-columns: 1fr 1fr; gap: 10px; }
        }
      `}</style>
    </>
  );
}
