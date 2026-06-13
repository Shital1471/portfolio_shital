import React, { useState } from 'react';
import { Mail, Phone, Send, ShieldCheck, HelpCircle } from 'lucide-react';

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
      // Defaulting to a public testing key. You can swap 'YOUR_ACCESS_KEY' in production.
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY_HERE', // Users can replace this with their Web3Forms key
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

  return (
    <section id="contact" className="no-print">
      <div className="container">
        <h2 className="section-title gradient-text-cyan-purple">Establish Connection</h2>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            marginTop: '2rem',
            alignItems: 'start'
          }}
          className="contact-layout-grid"
        >
          {/* Left Panel: Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div 
              className="glass"
              style={{
                padding: '2rem',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                textAlign: 'left'
              }}
            >
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontFamily: 'var(--font-heading)', marginBottom: '1.25rem' }}>
                Contact Coordinates
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.98rem', lineHeight: '1.6' }}>
                Have an exciting project, full-time vacancy, or want to test custom background services? Drop me a transmission or reach out via social portals.
              </p>

              {/* Coordinates List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <a 
                  href="mailto:guptashital204@gmail.com" 
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-secondary)' }}
                  className="contact-link"
                >
                  <div className="glass-icon cyan">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Email Address</span>
                    <span style={{ color: '#ffffff', fontWeight: 500 }}>guptashital204@gmail.com</span>
                  </div>
                </a>

                <a 
                  href="tel:+919453230672" 
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-secondary)' }}
                  className="contact-link"
                >
                  <div className="glass-icon cyan">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Direct Phone</span>
                    <span style={{ color: '#ffffff', fontWeight: 500 }}>+91 9453230672</span>
                  </div>
                </a>

                <a 
                  href="https://linkedin.com/in/shital-gupta-a96b36251" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-secondary)' }}
                  className="contact-link"
                >
                  <div className="glass-icon purple">
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>LinkedIn Profile</span>
                    <span style={{ color: '#ffffff', fontWeight: 500 }}>linkedin.com/in/shital-gupta</span>
                  </div>
                </a>

                <a 
                  href="https://github.com/Shital147" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-secondary)' }}
                  className="contact-link"
                >
                  <div className="glass-icon purple">
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>GitHub Portal</span>
                    <span style={{ color: '#ffffff', fontWeight: 500 }}>github.com/Shital147</span>
                  </div>
                </a>

                <a 
                  href="https://leetcode.com/problemset/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', color: 'var(--text-secondary)' }}
                  className="contact-link"
                >
                  <div className="glass-icon purple">
                    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.073-1.894l-2.73-2.73a1.377 1.377 0 0 0-1.948 0l-2.613 2.613a1.377 1.377 0 0 1-1.948 0l-1.656-1.656a1.377 1.377 0 0 1 0-1.948l5.226-5.226a1.377 1.377 0 0 0 0-1.948L14.444 4.34a1.377 1.377 0 0 0-1.948 0l-2.613 2.613a1.377 1.377 0 0 1-1.948 0l-1.656-1.656a1.377 1.377 0 0 1 0-1.948l2.73-2.73c.433-.433.858-.694 1.282-.876.425-.181.933-.27 1.484-.27z"/></svg>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>LeetCode Profile</span>
                    <span style={{ color: '#ffffff', fontWeight: 500 }}>leetcode.com/problemset</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div 
            className="glass"
            style={{
              padding: '2.5rem',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              textAlign: 'left'
            }}
          >
            <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontFamily: 'var(--font-heading)', marginBottom: '0.5rem' }}>
              Transmit Message
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <HelpCircle size={14} /> Your message will be securely transmitted directly to my email address.
            </p>

            {status === 'sending' && (
              <div 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  minHeight: '260px',
                  gap: '1.5rem',
                  color: 'var(--neon-cyan)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                <div className="transmission-ring"></div>
                <span>SECURELY TRANSMITTING PACKETS...</span>
              </div>
            )}

            {status === 'success' && (
              <div 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  minHeight: '260px',
                  gap: '1.5rem',
                  textAlign: 'center'
                }}
              >
                <div style={{ color: 'var(--neon-green)', filter: 'drop-shadow(0 0 8px rgba(57, 255, 20, 0.4))' }}>
                  <ShieldCheck size={64} />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--neon-green)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                    TRANSMISSION COMPLETED
                  </span>
                  <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                    Message has been dispatched to email successfully. I will get back to you shortly!
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  minHeight: '260px',
                  gap: '1.5rem',
                  textAlign: 'center'
                }}
              >
                <div style={{ color: 'var(--neon-orange)', filter: 'drop-shadow(0 0 8px rgba(255, 107, 0, 0.4))' }}>
                  <HelpCircle size={64} style={{ color: 'var(--neon-orange)' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem' }}>
                  <span style={{ color: 'var(--neon-orange)', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                    TRANSMISSION FAILED
                  </span>
                  <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                    Failed to send message via Web3Forms. Please try emailing directly to guptashital204@gmail.com.
                  </p>
                </div>
              </div>
            )}

            {status === 'idle' && (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="form-row">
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
                  className="cyber-button"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                >
                  Transmit Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .glass-icon {
          width: 42px;
          height: 42px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justifyContent: center;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          flex-shrink: 0;
          transition: var(--transition-fast);
        }
        .glass-icon.cyan { color: var(--neon-cyan); border-color: rgba(0, 240, 255, 0.15); }
        .glass-icon.purple { color: var(--neon-purple); border-color: rgba(189, 0, 255, 0.15); }
        
        .contact-link {
          transition: var(--transition-fast);
        }
        .contact-link:hover {
          transform: translateX(4px);
        }
        .contact-link:hover .glass-icon.cyan {
          box-shadow: var(--glow-cyan);
          background: rgba(0, 240, 255, 0.05);
          border-color: rgba(0, 240, 255, 0.4);
        }
        .contact-link:hover .glass-icon.purple {
          box-shadow: var(--glow-purple);
          background: rgba(189, 0, 255, 0.05);
          border-color: rgba(189, 0, 255, 0.4);
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .input-group label {
          font-size: 0.78rem;
          font-family: var(--font-heading);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }
        .input-group input, 
        .input-group textarea {
          background: rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 6px;
          padding: 0.8rem 1rem;
          color: #ffffff;
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: var(--transition-fast);
          outline: none;
        }
        .input-group input::placeholder, 
        .input-group textarea::placeholder {
          color: var(--text-muted);
        }
        .input-group input:focus, 
        .input-group textarea:focus {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.1);
          background: rgba(0, 240, 255, 0.02);
        }

        @keyframes rotate-ring {
          to { transform: rotate(360deg); }
        }
        .transmission-ring {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 2px solid rgba(0, 240, 255, 0.1);
          border-top-color: var(--neon-cyan);
          animation: rotate-ring 1s infinite linear;
          box-shadow: var(--glow-cyan);
        }

        @media (min-width: 1024px) {
          .contact-layout-grid {
            grid-template-columns: 2fr 3fr !important;
          }
        }
        @media (max-width: 550px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
