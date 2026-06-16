import React, { useState, useRef } from 'react';
import { Mail, Send, ShieldCheck, HelpCircle, Download, ExternalLink } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Sub-component for individual animated glassmorphic contact cards with cursor spotlight brand glow
const ContactPortalCard = ({ icon, label, val, link, colorClass, brandColor, isDownload }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  const handleClick = (e) => {
    if (isDownload) {
      e.preventDefault();
      window.print();
    }
  };

  return (
    <a
      href={isDownload ? '#' : link}
      target={isDownload ? '_self' : '_blank'}
      rel="noopener noreferrer"
      ref={cardRef}
      className={`contact-portal-card ${colorClass} ${isHovered ? 'hovered' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{
        textDecoration: 'none',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        padding: '1.25rem 1.5rem',
        borderRadius: '14px',
        background: 'rgba(10, 10, 18, 0.65)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        overflow: 'hidden'
      }}
    >
      {/* Brand Color Spotlight Overlay */}
      <div
        className="card-glow-spotlight"
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, ${brandColor}, transparent 80%)`,
          opacity: isHovered ? 0.25 : 0,
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      <div className={`portal-icon-wrap ${colorClass}`} style={{ zIndex: 2 }}>
        {icon}
      </div>

      <div style={{ textAlign: 'left', zIndex: 2, flexGrow: 1 }}>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '2px' }}>
          {label}
        </span>
        <span style={{ color: '#ffffff', fontWeight: 600, fontSize: '0.92rem', wordBreak: 'break-all' }}>
          {val}
        </span>
      </div>

      <div className="portal-arrow" style={{ zIndex: 2, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        {isDownload ? '⎙' : '↗'}
      </div>
    </a>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'success', 'error'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');
    const timestamp = new Date().toLocaleString();

    try {
      // Send to Web3Forms API to route message to email
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'YOUR_ACCESS_KEY_HERE', // Users can replace this with their Web3Forms key
          name: form.name,
          email: form.email,
          subject: form.subject || 'Portfolio Inquiry',
          message: `Timestamp: ${timestamp}\n\n${form.message}`
        })
      });

      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const contactLinks = [
    {
      label: 'Email Dispatch',
      val: 'guptashital204@gmail.com',
      link: 'mailto:guptashital204@gmail.com',
      colorClass: 'email-red',
      brandColor: 'rgba(239, 68, 68, 0.4)',
      icon: <Mail size={20} />
    },
    {
      label: 'GitHub Portal',
      val: 'github.com/Shital147',
      link: 'https://github.com/Shital1471',
      colorClass: 'github-indigo',
      brandColor: 'rgba(99, 102, 241, 0.4)',
      icon: (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      )
    },
    {
      label: 'LinkedIn Node',
      val: 'linkedin.com/in/shital-gupta-a96b36251',
      link: 'https://linkedin.com/in/shital-gupta-a96b36251',
      colorClass: 'linkedin-blue',
      brandColor: 'rgba(59, 130, 246, 0.4)',
      icon: (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
    },
    {
      label: 'WhatsApp Relay',
      val: 'Chat on WhatsApp',
      link: 'https://wa.me/919453230672',
      colorClass: 'whatsapp-green',
      brandColor: 'rgba(16, 185, 129, 0.4)',
      icon: (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.455L0 24zm6.59-4.846c1.66.988 3.311 1.485 5.359 1.486 5.45.001 9.886-4.432 9.889-9.886.002-2.642-1.018-5.127-2.87-6.983-1.854-1.854-4.338-2.877-6.985-2.878-5.455 0-9.89 4.432-9.893 9.888-.001 2.083.542 4.114 1.574 5.903l-1.002 3.664 3.728-.977zm11.387-7.464c-.3-.15-1.774-.875-2.05-1.077-.275-.203-.475-.303-.675.002-.2.302-.774.877-.95 1.077-.175.203-.35.228-.65.077-.3-.15-1.264-.467-2.408-1.488-.89-.793-1.49-1.77-1.665-2.07-.175-.302-.018-.466.13-.614.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.244-.589-.493-.51-.675-.52-.172-.007-.37-.01-.568-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.224 5.116 4.525.715.31 1.273.495 1.71.635.717.228 1.37.195 1.885.118.574-.086 1.774-.725 2.025-1.425.25-.7 2.5-3.05 2.5-3.3s-.1-.375-.4-.525z" />
        </svg>
      )
    },
    {
      label: 'Resume Document',
      val: 'View Resume PDF',
      link: '/Shital_Gupta_Full_Stack_Developer.pdf',
      colorClass: 'resume-amber',
      brandColor: 'rgba(245, 158, 11, 0.4)',
      isDownload: false,
      icon: <Download size={20} />
    },
    {
      label: 'LeetCode Profile',
      val: 'leetcode.com/u/Shital_1471',
      link: 'https://leetcode.com/u/Shital_1471/',
      colorClass: 'leetcode-orange',
      brandColor: 'rgba(249, 115, 22, 0.4)',
      icon: (
        <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor">
          <path d="M22 14.355c0-.742-.601-1.346-1.343-1.346H11.53c-.347 0-.672.139-.91.385l-6.326 6.4a1.332 1.332 0 0 0-.388.948c0 .742.602 1.346 1.343 1.346h9.125c.348 0 .672-.14.91-.385l-6.326-6.4a1.33 1.33 0 0 0-.388-.948zm-8.835-9.664c0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L3.482 10.13c-.247.249-.387.587-.387.948 0 .742.602 1.346 1.343 1.346h1.07c.348 0 .673-.14.91-.385l6.327-6.4a1.33 1.33 0 0 0 .388-.948zm1.096 1.984c.348 0 .672-.14.91-.385l1.666-1.686c.247-.249.387-.587.387-.948 0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L12.55 4.382c-.246.249-.386.587-.386.948 0 .742.602 1.346 1.343 1.346h1.07z" />
        </svg>
      )
    }
  ];

  return (
    <section id="contact" className="no-print">
      {/* Background decoration elements */}
      <div className="contact-decor-glow red"></div>
      <div className="contact-decor-glow green"></div>

      <div className="container">
        <ScrollReveal duration={800}>
          <h2 className="section-title gradient-text-cyan-purple">Establish Connection</h2>
        </ScrollReveal>

        <div className="contact-sections-layout">
          {/* Left Panel: Grid of Animated Contact Cards */}
          <div className="contact-left-coords">
            <ScrollReveal delay={100} duration={800} direction="left">
              <h3 className="panel-subheader">
                Contact Coordinates
              </h3>
              <p className="panel-desc">
                Have an exciting project, full-time vacancy, or want to test custom background services? Launch a secure transmission or reach out via social portals.
              </p>
            </ScrollReveal>

            {/* Grid of Portals */}
            <div className="contact-portals-grid">
              {contactLinks.map((portal, idx) => (
                <ScrollReveal
                  key={portal.label}
                  delay={150 + idx * 80}
                  duration={700}
                  direction="scale"
                >
                  <ContactPortalCard {...portal} />
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="contact-right-form-wrap">
            <ScrollReveal delay={200} duration={850} direction="right">
              <div className="form-card-glass">
                <h3 className="panel-subheader">
                  Transmit Message
                </h3>
                <p className="panel-desc-small">
                  <HelpCircle size={14} style={{ color: 'var(--neon-cyan)' }} /> Your packets will be dispatched directly to my email address securely.
                </p>

                {status === 'sending' && (
                  <div className="transmission-status-indicator sending">
                    <div className="transmission-ring"></div>
                    <span>SECURELY TRANSMITTING PACKETS...</span>
                  </div>
                )}

                {status === 'success' && (
                  <div className="transmission-status-indicator success">
                    <div className="shield-icon-glow">
                      <ShieldCheck size={56} />
                    </div>
                    <div className="status-matrix-text">
                      <span className="success-matrix-header">TRANSMISSION COMPLETED</span>
                      <p>
                        Message has been dispatched to email successfully. I will compile a response shortly!
                      </p>
                    </div>
                  </div>
                )}

                {status === 'error' && (
                  <div className="transmission-status-indicator error">
                    <div className="shield-icon-glow error">
                      <HelpCircle size={56} />
                    </div>
                    <div className="status-matrix-text">
                      <span className="error-matrix-header">TRANSMISSION FAILED</span>
                      <p>
                        Failed to send message via Web3Forms. Please try emailing directly to guptashital204@gmail.com.
                      </p>
                    </div>
                  </div>
                )}

                {status === 'idle' && (
                  <form onSubmit={handleSubmit} className="transmission-form">
                    <div className="form-row">
                      <div className="input-group">
                        <label>Identity Name</label>
                        <input 
                          type="text" 
                          name="name" 
                          value={form.name} 
                          onChange={handleChange} 
                          required 
                          placeholder="e.g. John Doe"
                        />
                      </div>
                      <div className="input-group">
                        <label>Email Address</label>
                        <input 
                          type="email" 
                          name="email" 
                          value={form.email} 
                          onChange={handleChange} 
                          required 
                          placeholder="e.g. recruit@company.com"
                        />
                      </div>
                    </div>

                    <div className="input-group">
                      <label>Subject Topic</label>
                      <input 
                        type="text" 
                        name="subject" 
                        value={form.subject} 
                        onChange={handleChange} 
                        placeholder="e.g. Hiring Proposal"
                      />
                    </div>

                    <div className="input-group">
                      <label>Payload Message</label>
                      <textarea 
                        name="message" 
                        value={form.message} 
                        onChange={handleChange} 
                        required 
                        rows="4" 
                        placeholder="Enter project specifications or job requirements..."
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="cyber-button submit-btn"
                      style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                    >
                      Transmit Message <Send size={16} />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <style>{`
        #contact {
          position: relative;
          overflow: hidden;
          background-color: #05050a;
        }

        /* Ambient Glow Blobs */
        .contact-decor-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          opacity: 0.05;
          z-index: 1;
        }
        .contact-decor-glow.red {
          top: 10%;
          left: -100px;
          background: var(--neon-cyan);
        }
        .contact-decor-glow.green {
          bottom: 10%;
          right: -100px;
          background: var(--neon-purple);
        }

        .contact-sections-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          margin-top: 2rem;
          align-items: start;
          position: relative;
          z-index: 2;
        }

        @media (min-width: 1024px) {
          .contact-sections-layout {
            grid-template-columns: 2fr 3fr;
          }
        }

        .panel-subheader {
          font-size: 1.35rem;
          color: #ffffff;
          font-family: var(--font-heading);
          margin-bottom: 0.75rem;
          text-align: left;
        }

        .panel-desc {
          color: var(--text-secondary);
          margin-bottom: 2rem;
          font-size: 0.95rem;
          line-height: 1.6;
          text-align: left;
        }

        .panel-desc-small {
          color: var(--text-muted);
          font-size: 0.8rem;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          text-align: left;
        }

        .contact-portals-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        @media (min-width: 600px) and (max-width: 1023px) {
          .contact-portals-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Contact Portal Cards Brand colors and interactions */
        .contact-portal-card {
          box-shadow: 0 4px 15px rgba(0,0,0,0.15);
        }
        
        .contact-portal-card:hover {
          background: rgba(16, 16, 28, 0.9) !important;
          transform: translateY(-3px) scale(1.01);
        }

        .contact-portal-card.email-red:hover { border-color: rgba(239, 68, 68, 0.4); box-shadow: 0 10px 25px rgba(239, 68, 68, 0.15); }
        .contact-portal-card.github-indigo:hover { border-color: rgba(99, 102, 241, 0.4); box-shadow: 0 10px 25px rgba(99, 102, 241, 0.15); }
        .contact-portal-card.linkedin-blue:hover { border-color: rgba(59, 130, 246, 0.4); box-shadow: 0 10px 25px rgba(59, 130, 246, 0.15); }
        .contact-portal-card.whatsapp-green:hover { border-color: rgba(16, 185, 129, 0.4); box-shadow: 0 10px 25px rgba(16, 185, 129, 0.15); }
        .contact-portal-card.resume-amber:hover { border-color: rgba(245, 158, 11, 0.4); box-shadow: 0 10px 25px rgba(245, 158, 11, 0.15); }
        .contact-portal-card.leetcode-orange:hover { border-color: rgba(249, 115, 22, 0.4); box-shadow: 0 10px 25px rgba(249, 115, 22, 0.15); }

        .portal-icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .contact-portal-card:hover .portal-icon-wrap {
          transform: scale(1.08);
        }

        .portal-icon-wrap.email-red { color: #ef4444; border-color: rgba(239, 68, 68, 0.15); }
        .portal-icon-wrap.github-indigo { color: #6366f1; border-color: rgba(99, 102, 241, 0.15); }
        .portal-icon-wrap.linkedin-blue { color: #3b82f6; border-color: rgba(59, 130, 246, 0.15); }
        .portal-icon-wrap.whatsapp-green { color: #10b981; border-color: rgba(16, 185, 129, 0.15); }
        .portal-icon-wrap.resume-amber { color: #f59e0b; border-color: rgba(245, 158, 11, 0.15); }
        .portal-icon-wrap.leetcode-orange { color: #f97316; border-color: rgba(249, 115, 22, 0.15); }

        .contact-portal-card.email-red:hover .portal-icon-wrap { background: rgba(239, 68, 68, 0.08); border-color: rgba(239, 68, 68, 0.4); filter: drop-shadow(0 0 5px rgba(239,68,68,0.4)); }
        .contact-portal-card.github-indigo:hover .portal-icon-wrap { background: rgba(99, 102, 241, 0.08); border-color: rgba(99, 102, 241, 0.4); filter: drop-shadow(0 0 5px rgba(99,102,241,0.4)); }
        .contact-portal-card.linkedin-blue:hover .portal-icon-wrap { background: rgba(59, 130, 246, 0.08); border-color: rgba(59, 130, 246, 0.4); filter: drop-shadow(0 0 5px rgba(59,130,246,0.4)); }
        .contact-portal-card.whatsapp-green:hover .portal-icon-wrap { background: rgba(16, 185, 129, 0.08); border-color: rgba(16, 185, 129, 0.4); filter: drop-shadow(0 0 5px rgba(16,185,129,0.4)); }
        .contact-portal-card.resume-amber:hover .portal-icon-wrap { background: rgba(245, 158, 11, 0.08); border-color: rgba(245, 158, 11, 0.4); filter: drop-shadow(0 0 5px rgba(245,158,11,0.4)); }
        .contact-portal-card.leetcode-orange:hover .portal-icon-wrap { background: rgba(249, 115, 22, 0.08); border-color: rgba(249, 115, 22, 0.4); filter: drop-shadow(0 0 5px rgba(249,115,22,0.4)); }

        .portal-arrow {
          transition: transform 0.3s ease;
        }
        .contact-portal-card:hover .portal-arrow {
          transform: translate(2px, -2px) scale(1.1);
          color: #ffffff !important;
        }

        /* Form Card */
        .form-card-glass {
          background: rgba(12, 12, 22, 0.55);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 2.5rem;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        }

        .transmission-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 600px) {
          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .input-group label {
          font-size: 0.75rem;
          font-family: var(--font-heading);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-secondary);
          text-align: left;
          font-weight: 600;
        }

        .input-group input, 
        .input-group textarea {
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 8px;
          padding: 0.8rem 1rem;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.92rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          outline: none;
          text-align: left;
        }

        .input-group input::placeholder, 
        .input-group textarea::placeholder {
          color: var(--text-muted);
        }

        .input-group input:focus, 
        .input-group textarea:focus {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.15);
          background: rgba(0, 240, 255, 0.01);
        }

        .submit-btn {
          height: 46px;
          border-radius: 8px !important;
        }

        /* Transmission Loading & Status matrix */
        .transmission-status-indicator {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-height: 280px;
          gap: 1.5rem;
          text-align: center;
        }

        .transmission-status-indicator.sending {
          color: var(--neon-cyan);
          font-family: var(--font-mono);
          font-size: 0.85rem;
          letter-spacing: 0.05em;
        }

        .transmission-ring {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid rgba(0, 240, 255, 0.08);
          border-top-color: var(--neon-cyan);
          animation: rotate-ring 1s infinite linear;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
        }

        .shield-icon-glow {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(57, 255, 20, 0.06);
          border: 1px solid rgba(57, 255, 20, 0.25);
          color: var(--neon-green);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 25px rgba(57, 255, 20, 0.15);
        }

        .shield-icon-glow.error {
          background: rgba(239, 68, 68, 0.06);
          border-color: rgba(239, 68, 68, 0.25);
          color: #ef4444;
          box-shadow: 0 0 25px rgba(239, 68, 68, 0.15);
        }

        .status-matrix-text {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          max-width: 320px;
        }

        .success-matrix-header {
          color: var(--neon-green);
          font-weight: 700;
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
        }

        .error-matrix-header {
          color: #ef4444;
          font-weight: 700;
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
          letter-spacing: 0.05em;
        }

        .status-matrix-text p {
          color: var(--text-secondary);
          font-family: var(--font-body);
          line-height: 1.5;
          font-size: 0.9rem;
        }
      `}</style>
    </section>
  );
};

export default Contact;
