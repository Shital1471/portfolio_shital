import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      className="no-print"
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        padding: '2.5rem 0',
        background: 'rgba(5, 5, 8, 0.65)',
        backdropFilter: 'blur(8px)',
        position: 'relative',
        zIndex: 10
      }}
    >
      <div 
        className="container" 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: '1rem',
          position: 'relative'
        }}
      >
        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          style={{
            position: 'absolute',
            top: '-45px',
            background: 'rgba(7, 7, 12, 0.95)',
            border: '1px solid rgba(0, 240, 255, 0.2)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--neon-cyan)',
            cursor: 'pointer',
            boxShadow: '0 0 10px rgba(0, 240, 255, 0.05)',
            transition: 'var(--transition-fast)'
          }}
          className="scroll-top-btn"
          title="Scroll to Top"
        >
          <ArrowUp size={18} />
        </button>

        {/* Brand */}
        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: '#ffffff' }}>
          SHITAL GUPTA // <span className="gradient-text-cyan-purple">FULL STACK DEVELOPER</span>
        </div>

        {/* Subtext */}
        <div 
          style={{ 
            color: 'var(--text-muted)', 
            fontSize: '0.82rem', 
            textAlign: 'center',
            maxWidth: '500px',
            lineHeight: '1.5',
            fontFamily: 'var(--font-mono)'
          }}
        >
          Built from scratch using React, Vite, and custom Vanilla CSS. <br />
          &copy; {new Date().getFullYear()} Shital Gupta. All rights reserved. // SECURE_ESTABLISHED
        </div>
      </div>

      <style>{`
        .scroll-top-btn:hover {
          color: #ffffff;
          border-color: var(--neon-cyan);
          box-shadow: var(--glow-cyan);
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
