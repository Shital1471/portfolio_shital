import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Printer, Terminal, Download } from 'lucide-react';

const Header = ({ activeSection, setActiveSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'leetcode', label: 'LeetCode' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id) => {
    setIsMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenPDF = () => {
    window.open('/Shital_Gupta_Full_Stack_Developer.pdf', '_blank');
  };

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        transition: 'all 0.3s ease',
        padding: isScrolled ? '0.75rem 0' : '1.5rem 0',
        background: isScrolled ? 'rgba(7, 7, 12, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(0, 240, 255, 0.15)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 4px 20px rgba(0, 240, 255, 0.03)' : 'none'
      }}
      className="no-print"
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('hero')} 
          style={{ 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: '1.25rem'
          }}
        >
          <span className="glow-point green"></span>
          <span className="gradient-text-cyan-purple" style={{ letterSpacing: '0.1em' }}>&lt;SHITAL.G /&gt;</span>
        </div>

        {/* Desktop Navigation */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.5rem' }} className="desktop-nav-container">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: activeSection === item.id ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
                position: 'relative',
                padding: '0.25rem 0'
              }}
              className="nav-link-btn"
            >
              {item.label}
              {activeSection === item.id && (
                <span 
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: 'linear-gradient(90deg, var(--neon-cyan), var(--neon-purple))',
                    borderRadius: '2px',
                    boxShadow: '0 0 8px var(--neon-cyan)'
                  }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Quick Socials & Print */}
        <div style={{ display: 'none', alignItems: 'center', gap: '1rem' }} className="desktop-nav-container">
          <a href="https://github.com/Shital1471" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-hover">
            <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
          </a>
          <a href="https://linkedin.com/in/shital-gupta-a96b36251" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-hover">
            <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
          </a>
          <a href="https://leetcode.com/u/Shital_1471/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-hover" title="LeetCode Profile">
            <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor"><path d="M22 14.355c0-.742-.601-1.346-1.343-1.346H11.53c-.347 0-.672.139-.91.385l-6.326 6.4a1.332 1.332 0 0 0-.388.948c0 .742.602 1.346 1.343 1.346h9.125c.348 0 .672-.14.91-.385l6.326-6.4a1.33 1.33 0 0 0 .388-.948zm-8.835-9.664c0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L3.482 10.13c-.247.249-.387.587-.387.948 0 .742.602 1.346 1.343 1.346h1.07c.348 0 .673-.14.91-.385l6.327-6.4a1.33 1.33 0 0 0 .388-.948zm1.096 1.984c.348 0 .672-.14.91-.385l1.666-1.686c.247-.249.387-.587.387-.948 0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L12.55 4.382c-.246.249-.386.587-.386.948 0 .742.602 1.346 1.343 1.346h1.07z"/></svg>
          </a>
          <a href="mailto:guptashital204@gmail.com" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-hover">
            <Mail size={20} />
          </a>
          <button 
            onClick={handleOpenPDF}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '4px',
              padding: '0.4rem',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              transition: 'var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            title="View Resume PDF"
            className="print-btn-hover"
          >
            <Download size={16} />
          </button>
        </div>

        {/* Hamburger Trigger */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            display: 'block'
          }}
          className="mobile-nav-toggle"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div 
          className="glass"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            borderWidth: '0 0 1px 0',
            borderColor: 'rgba(0, 240, 255, 0.15)',
            borderSelf: 'none',
            borderRadius: 0,
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            background: 'rgba(7, 7, 12, 0.95)',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: activeSection === item.id ? 'var(--neon-cyan)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                textAlign: 'left',
                padding: '0.5rem 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              {item.label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', alignItems: 'center' }}>
            <a href="https://github.com/Shital147" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
            <a href="https://linkedin.com/in/shital-gupta-a96b36251" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
            <a href="https://leetcode.com/u/Shital_1471/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="LeetCode Profile">
              <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor"><path d="M22 14.355c0-.742-.601-1.346-1.343-1.346H11.53c-.347 0-.672.139-.91.385l-6.326 6.4a1.332 1.332 0 0 0-.388.948c0 .742.602 1.346 1.343 1.346h9.125c.348 0 .672-.14.91-.385l6.326-6.4a1.33 1.33 0 0 0 .388-.948zm-8.835-9.664c0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L3.482 10.13c-.247.249-.387.587-.387.948 0 .742.602 1.346 1.343 1.346h1.07c.348 0 .673-.14.91-.385l6.327-6.4a1.33 1.33 0 0 0 .388-.948zm1.096 1.984c.348 0 .672-.14.91-.385l1.666-1.686c.247-.249.387-.587.387-.948 0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L12.55 4.382c-.246.249-.386.587-.386.948 0 .742.602 1.346 1.343 1.346h1.07z"/></svg>
            </a>
            <a href="mailto:guptashital204@gmail.com" style={{ color: 'var(--text-secondary)' }}>
              <Mail size={22} />
            </a>
            <button 
              onClick={handleOpenPDF}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '4px',
                padding: '0.4rem',
                cursor: 'pointer',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem'
              }}
            >
              <Download size={16} /> VIEW RESUME PDF
            </button>
          </div>
        </div>
      )}

      {/* Embedded CSS for responsive display of desktop nav since we are using Vanilla CSS */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav-container {
            display: flex !important;
          }
          .mobile-nav-toggle {
            display: none !important;
          }
        }
        .nav-link-btn:hover {
          color: var(--neon-cyan) !important;
          text-shadow: 0 0 8px rgba(0, 240, 255, 0.5);
        }
        .social-icon-hover:hover {
          color: var(--neon-cyan) !important;
          filter: drop-shadow(0 0 5px var(--neon-cyan));
        }
        .print-btn-hover:hover {
          border-color: var(--neon-cyan) !important;
          color: var(--neon-cyan) !important;
          box-shadow: var(--glow-cyan);
        }
      `}</style>
    </header>
  );
};

export default Header;
