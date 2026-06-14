import React, { useState, useEffect } from 'react';
import { Terminal, ArrowRight, Code, Cpu, ShieldAlert } from 'lucide-react';

const Hero = ({ setActiveSection }) => {
  const roles = [
    'Flutter Specialist',
    'Full Stack Developer',
    'Mobile Engineer',
    'Backend Developer'
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      // Deleting character
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      // Typing character
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    // Handle switching states
    if (!isDeleting && displayText === currentRole) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: '8rem',
        paddingBottom: '4rem',
        position: 'relative'
      }}
    >
      {/* Decorative Blur Backgrounds */}
      <div 
        style={{
          position: 'absolute',
          top: '20%',
          left: '15%',
          width: '300px',
          height: '300px',
          background: 'rgba(0, 240, 255, 0.08)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: -1
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '15%',
          width: '350px',
          height: '350px',
          background: 'rgba(189, 0, 255, 0.08)',
          borderRadius: '50%',
          filter: 'blur(85px)',
          pointerEvents: 'none',
          zIndex: -1
        }}
      />

      <div className="container" style={{ textAlign: 'center', zIndex: 10 }}>
        {/* Intro Tag */}
        <div 
          className="glass"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'var(--neon-cyan)',
            borderColor: 'var(--border-cyan)',
            marginBottom: '1.5rem',
            boxShadow: '0 0 10px rgba(0, 240, 255, 0.05)'
          }}
        >
          <span className="glow-point cyan"></span>
          SYS.STATUS: ONLINE // READY TO COMPILE
        </div>

        {/* Headline */}
        <h1 
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)'
          }}
        >
          Hello, I'm <br />
          <span className="gradient-text-cyan-purple" style={{ textShadow: '0 0 40px rgba(0, 240, 255, 0.15)' }}>
            Shital Gupta
          </span>
        </h1>

        {/* Dynamic Typing Title */}
        <div 
          style={{
            fontSize: 'clamp(1.25rem, 3.5vw, 2.25rem)',
            fontFamily: 'var(--font-heading)',
            fontWeight: 500,
            color: 'var(--text-primary)',
            height: '3rem',
            marginBottom: '1.5rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.2rem'
          }}
        >
          <span>A </span>
          <span style={{ color: 'var(--neon-cyan)', borderRight: '2px solid var(--neon-cyan)', paddingRight: '4px', animation: 'blink 0.75s step-end infinite' }}>
            {displayText}
          </span>
        </div>

        {/* Summary Description */}
        <p 
          style={{
            maxWidth: '650px',
            margin: '0 auto 3rem',
            color: 'var(--text-secondary)',
            fontSize: 'clamp(1rem, 2vw, 1.15rem)',
            lineHeight: 1.6
          }}
        >
          I design and architect cross-platform mobile apps and highly scalable backend APIs. 
          Bringing over <span style={{ color: 'var(--neon-cyan)', fontWeight: 600 }}>2.5+ years of experience</span> developing premium software products with Flutter, Dart, NestJS, and Node.js.
        </p>

        {/* Action CTAs */}
        <div 
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1.25rem',
            marginBottom: '4.5rem'
          }}
        >
          <button onClick={() => scrollToSection('projects')} className="cyber-button">
            View Projects <ArrowRight size={16} />
          </button>
          <button onClick={() => scrollToSection('leetcode')} className="cyber-button cyber-button-purple">
            LeetCode Stats <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}><path d="M22 14.355c0-.742-.601-1.346-1.343-1.346H11.53c-.347 0-.672.139-.91.385l-6.326 6.4a1.332 1.332 0 0 0-.388.948c0 .742.602 1.346 1.343 1.346h9.125c.348 0 .672-.14.91-.385l-6.326-6.4a1.33 1.33 0 0 0-.388-.948zm-8.835-9.664c0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L3.482 10.13c-.247.249-.387.587-.387.948 0 .742.602 1.346 1.343 1.346h1.07c.348 0 .673-.14.91-.385l6.327-6.4a1.33 1.33 0 0 0 .388-.948zm1.096 1.984c.348 0 .672-.14.91-.385l1.666-1.686c.247-.249.387-.587.387-.948 0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L12.55 4.382c-.246.249-.386.587-.386.948 0 .742.602 1.346 1.343 1.346h1.07z"/></svg>
          </button>
        </div>

        {/* Stats Grid Dashboard */}
        <div 
          className="grid-cols-2" 
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            gap: '1.5rem',
          }}
          id="hero-stats-grid"
        >
          <div 
            className="glass" 
            style={{ 
              padding: '1.5rem', 
              textAlign: 'center', 
              border: '1px solid rgba(0, 240, 255, 0.1)',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <div style={{ color: 'var(--neon-cyan)', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <Code size={24} />
            </div>
            <h3 style={{ fontSize: '1.85rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>2.5+ Years</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Professional Dev Experience
            </p>
          </div>

          <div 
            className="glass" 
            style={{ 
              padding: '1.5rem', 
              textAlign: 'center', 
              border: '1px solid rgba(189, 0, 255, 0.1)',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <div style={{ color: 'var(--neon-purple)', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <Cpu size={24} />
            </div>
            <h3 style={{ fontSize: '1.85rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>10+ Apps</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Shipped to Play/App Store
            </p>
          </div>

          <div 
            className="glass" 
            style={{ 
              padding: '1.5rem', 
              textAlign: 'center', 
              border: '1px solid rgba(57, 255, 20, 0.1)',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <div style={{ color: 'var(--neon-green)', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <Cpu size={24} />
            </div>
            <h3 style={{ fontSize: '1.85rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>+50% - 60%</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Astrology Client Revenue Uplift
            </p>
          </div>

          <div 
            className="glass" 
            style={{ 
              padding: '1.5rem', 
              textAlign: 'center', 
              border: '1px solid rgba(255, 107, 0, 0.1)',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <div style={{ color: 'var(--neon-orange)', display: 'flex', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M22 14.355c0-.742-.601-1.346-1.343-1.346H11.53c-.347 0-.672.139-.91.385l-6.326 6.4a1.332 1.332 0 0 0-.388.948c0 .742.602 1.346 1.343 1.346h9.125c.348 0 .672-.14.91-.385l-6.326-6.4a1.33 1.33 0 0 0-.388-.948zm-8.835-9.664c0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L3.482 10.13c-.247.249-.387.587-.387.948 0 .742.602 1.346 1.343 1.346h1.07c.348 0 .673-.14.91-.385l6.327-6.4a1.33 1.33 0 0 0 .388-.948zm1.096 1.984c.348 0 .672-.14.91-.385l1.666-1.686c.247-.249.387-.587.387-.948 0-.742-.602-1.346-1.343-1.346h-1.07a1.336 1.336 0 0 0-.949.388L12.55 4.382c-.246.249-.386.587-.386.948 0 .742.602 1.346 1.343 1.346h1.07z"/></svg>
            </div>
            <h3 style={{ fontSize: '1.85rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>158 Days</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              LeetCode Streak // 920+ Solved
            </p>
          </div>
        </div>
      </div>

      {/* Styles for typing cursor blink and stats layout */}
      <style>{`
        @keyframes blink {
          50% { border-color: transparent; }
        }
        @media (min-width: 600px) {
          #hero-stats-grid {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
