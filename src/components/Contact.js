import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = 'service_b7gfnx4';
const TEMPLATE_ID = 'template_w8xaj5m';
const PUBLIC_KEY = 'BGAz544kBxHnsxkNO';

const INFO = [
  {
    icon: 'fa-location-dot',
    label: 'Address',
    lines: ['Kanchi Sankara Schools', 'West Tiruchendur, Tamil Nadu 628 216'],
  },
  {
    icon: 'fa-phone',
    label: 'Phone',
    lines: ['+91 XXXXX XXXXX', '+91 XXXXX XXXXX'],
  },
  {
    icon: 'fa-envelope',
    label: 'Email',
    lines: ['info@kanchischool.in', 'principal@kanchischool.in'],
  },
  {
    icon: 'fa-clock',
    label: 'Office Hours',
    lines: ['Monday to Saturday: 8:00 AM to 4:00 PM', 'Sunday: Closed'],
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();

    if (loading) return;

    console.log('[Contact] Form submission started');
    setLoading(true);
    setError('');

    try {
      const templateParams = {
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      };

      console.log('[Contact] EmailJS request started');

      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        { publicKey: PUBLIC_KEY }
      );

      console.log('[Contact] EmailJS success response:', {
        status: response && response.status,
        text: response && response.text,
      });

      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('[Contact] EmailJS failure response:', {
        status: err && err.status,
        text: err && err.text,
        message: err && err.message,
      });
      const detail = err && (err.text || err.message);
      if (detail) {
        setError('Unable to send your message: ' + detail);
      } else {
        setError('Unable to send your message right now. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section id="contact" className="ct-sec">
        <div className="ct-inner">

          <div className="ct-head">
            <span className="ct-tag">Contact Us</span>
            <h2 className="ct-title">Get in Touch</h2>
            <p className="ct-sub">We'd love to hear from you. Reach out to us for admissions, enquiries, or any assistance.</p>
          </div>

          <div className="ct-body">

            {/* info cards */}
            <div className="ct-info">
              {INFO.map(item => (
                <div key={item.label} className="ct-info-card">
                  <div className="ct-info-icon"><i className={`fa-solid ${item.icon}`} /></div>
                  <div>
                    <h5>{item.label}</h5>
                    {item.lines.map((l, i) => <p key={i}>{l}</p>)}
                  </div>
                </div>
              ))}
            </div>

            {/* form */}
            <div className="ct-form-wrap">
              {sent ? (
                <div className="ct-success">
                  <i className="fa-solid fa-circle-check" />
                  <h4>Message Sent!</h4>
                  <p>Thank you for reaching out. We will get back to you shortly.</p>
                  <button
                    className="ct-again"
                    onClick={() => {
                      setSent(false);
                      setError('');
                    }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="ct-form" onSubmit={submit}>
                  <div className="ct-row">
                    <div className="ct-field">
                      <label>Your Name</label>
                      <input name="name" value={form.name} onChange={handle} placeholder="Enter your full name" required />
                    </div>
                    <div className="ct-field">
                      <label>Email Address</label>
                      <input name="email" type="email" value={form.email} onChange={handle} placeholder="Enter your email" required />
                    </div>
                  </div>
                  <div className="ct-field">
                    <label>Subject</label>
                    <input name="subject" value={form.subject} onChange={handle} placeholder="What is this regarding?" required />
                  </div>
                  <div className="ct-field">
                    <label>Message</label>
                    <textarea name="message" value={form.message} onChange={handle} rows={5} placeholder="Write your message here..." required />
                  </div>
                  {error && (
                    <p
                      role="alert"
                      style={{
                        color: '#c62828',
                        fontSize: '13px',
                        margin: 0,
                      }}
                    >
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="ct-submit"
                    disabled={loading}
                    style={{
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? 'not-allowed' : 'pointer',
                    }}
                  >
                    {loading ? 'Sending...' : 'Send Message'} &nbsp;<i className="fa-solid fa-paper-plane" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      <style>{`
        .ct-sec {
          background: #f4f7ff;
          padding: 52px 20px 48px;
          border-top: 1px solid #dde6f5;
        }
        .ct-inner { max-width: 1200px; margin: 0 auto; }
        .ct-head { text-align: center; margin-bottom: 36px; }
        .ct-tag {
          display: inline-block; background: #eef4ff; color: #1565c0;
          font-size: 12px; font-weight: 700; letter-spacing: .8px;
          text-transform: uppercase; padding: 4px 14px; border-radius: 20px; margin-bottom: 10px;
        }
        .ct-title { font-size: 28px; font-weight: 800; color: #062B69; margin-bottom: 10px; }
        .ct-sub { font-size: 15px; color: #555; max-width: 520px; margin: 0 auto; line-height: 1.6; }

        .ct-body {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 28px;
          align-items: start;
        }

        /* info cards */
        .ct-info { display: flex; flex-direction: column; gap: 14px; }
        .ct-info-card {
          display: flex; gap: 14px; align-items: flex-start;
          background: #fff; border: 1.5px solid #dde6f5;
          border-radius: 14px; padding: 16px;
          transition: box-shadow .2s;
        }
        .ct-info-card:hover { box-shadow: 0 6px 20px rgba(6,43,105,.09); }
        .ct-info-icon {
          width: 42px; height: 42px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg, #062B69, #0755B8);
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; color: #FDC629;
        }
        .ct-info-card h5 { font-size: 13px; font-weight: 700; color: #062B69; margin-bottom: 4px; }
        .ct-info-card p { font-size: 12.5px; color: #555; line-height: 1.55; margin: 0; }

        /* form */
        .ct-form-wrap {
          background: #fff; border: 1.5px solid #dde6f5;
          border-radius: 18px; padding: 28px 26px;
          box-shadow: 0 3px 16px rgba(6,43,105,.06);
        }
        .ct-form { display: flex; flex-direction: column; gap: 16px; }
        .ct-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .ct-field { display: flex; flex-direction: column; gap: 6px; }
        .ct-field label { font-size: 13px; font-weight: 600; color: #062B69; }
        .ct-field input, .ct-field textarea {
          border: 1.5px solid #dde6f5; border-radius: 10px;
          padding: 10px 14px; font-size: 14px; font-family: inherit;
          color: #1a1a2e; background: #f8faff;
          transition: border-color .18s, box-shadow .18s;
          outline: none; resize: none;
        }
        .ct-field input:focus, .ct-field textarea:focus {
          border-color: #0755B8;
          box-shadow: 0 0 0 3px rgba(7,85,184,.1);
          background: #fff;
        }
        .ct-submit {
          display: inline-flex; align-items: center; justify-content: center;
          background: #062B69; color: #fff;
          padding: 13px 28px; border-radius: 32px;
          font-weight: 700; font-size: 15px; border: none;
          box-shadow: 0 4px 18px rgba(6,43,105,.3);
          cursor: pointer; transition: all .22s; align-self: flex-start;
        }
        .ct-submit:hover { background: #0755B8; transform: translateY(-2px); }
        .ct-submit:disabled { transform: none; }

        /* success */
        .ct-success {
          text-align: center; padding: 32px 20px;
          display: flex; flex-direction: column; align-items: center; gap: 10px;
        }
        .ct-success i { font-size: 48px; color: #2e7d32; }
        .ct-success h4 { font-size: 20px; font-weight: 800; color: #062B69; }
        .ct-success p { font-size: 14px; color: #555; }
        .ct-again {
          margin-top: 8px; background: #eef4ff; color: #062B69;
          border: 1.5px solid #c5d9f8; border-radius: 24px;
          padding: 9px 22px; font-size: 13px; font-weight: 600;
          cursor: pointer; transition: background .18s;
        }
        .ct-again:hover { background: #dde6f5; }

        @media (max-width: 900px) {
          .ct-body { grid-template-columns: 1fr; }
          .ct-info { display: grid; grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .ct-title { font-size: 22px; }
          .ct-info { grid-template-columns: 1fr; }
          .ct-row { grid-template-columns: 1fr; }
          .ct-form-wrap { padding: 20px 16px; }
          .ct-submit { width: 100%; }
        }
      `}</style>
    </>
  );
}
