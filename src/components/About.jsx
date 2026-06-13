import React from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const About = () => {
  const timelineData = [
    {
      type: 'work',
      role: 'Full Stack Developer | Mobile Engineer',
      company: 'Antino Labs',
      period: 'Jun 2024 - Present',
      location: 'Gurugram, India',
      highlights: [
        'Shipped 3 major cross-platform products across Android, iOS, and Windows platforms.',
        'Developed scalable backend APIs using NestJS and TypeScript, ensuring clean MVC/Clean Architecture.',
        'Engineered Kotlin/Swift background services and Custom Messaging Keyboard via Flutter Method Channels.',
        'Integrated multiple payment gateways (RazorPay, PhonePe, Cashfree) and analytics/SDK integrations (CleverTap, VideoSDK, UrbanPiper).',
        'Maintained CI/CD pipelines and Firebase monitoring, sustaining an 88% crash-free rate.'
      ]
    },
    {
      type: 'work',
      role: 'Application Developer',
      company: 'Hyiginee',
      period: 'Nov 2023 – Apr 2024',
      location: 'Remote',
      highlights: [
        'Owned end-to-end delivery of 10+ production Flutter screens — architected Provider state management layer and engineered CustomPainter-based custom graphics covering all core user-facing flows.',
        'Independently built and shipped the admin panel in React JS, implementing full i18n localization and responsive data management interfaces used by internal operations teams.',
        'Established multi-environment CI pipeline (dev/staging/prod build flavors) and drove wireframe-to-production delivery of Flutter components in close collaboration with product — reducing environment-related release friction.'
      ]
    },
    {
      type: 'education',
      role: 'Master of Computer Applications (MCA)',
      company: 'Vellore Institute of Technology (VIT)',
      period: '2022 - 2024',
      location: 'Vellore, India',
      highlights: [
        'Specialized in mobile application development, database management systems, and advanced algorithm designs.',
        'Built multiple academic projects utilizing modern frameworks like Flutter and MERN stack.'
      ]
    },
    {
      type: 'education',
      role: 'Bachelor of Science (B.Sc.) in Computer Science',
      company: 'University of Lucknow',
      period: '2019 - 2022',
      location: 'Lucknow, India',
      highlights: [
        'Studied core foundational subjects including Object-Oriented Programming, Data Structures, and Computer Architecture.'
      ]
    }
  ];

  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title gradient-text-cyan-purple">My Journey</h2>

        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'start',
            marginTop: '2rem'
          }}
          className="about-grid"
        >
          {/* Bio Column */}
          <div 
            className="glass"
            style={{
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
            }}
          >
           <h3
  style={{
    fontSize: '1.5rem',
    marginBottom: '1.25rem',
    fontFamily: 'var(--font-heading)',
    color: 'var(--neon-cyan)'
  }}
>
  Building Scalable Digital Products
</h3>

<p
  style={{
    color: 'var(--text-secondary)',
    fontSize: '1.05rem',
    lineHeight: '1.8'
  }}
>
  Full Stack Developer with 2+ years of experience building high-performance mobile and web applications using Flutter, React, NestJS, PostgreSQL, and Firebase. Experienced in delivering scalable products across FinTech, Healthcare, E-Commerce, Construction, Astrology, and Enterprise platforms. I specialize in clean architecture, real-time systems, payment integrations, and cross-platform development while leveraging AI-powered tools and modern engineering practices to accelerate delivery, improve code quality, and reduce development time. Passionate about solving complex problems, owning end-to-end product development, and creating solutions that drive business growth and exceptional user experiences.
</p>
          </div>

          {/* Timeline Column */}
          <div style={{ position: 'relative', paddingLeft: '1rem' }} className="timeline-container">
            {/* Central glowing vertical line */}
            <div 
              style={{
                position: 'absolute',
                left: '23px',
                top: '10px',
                bottom: '10px',
                width: '2px',
                background: 'linear-gradient(to bottom, var(--neon-cyan), var(--neon-purple), transparent)',
                boxShadow: '0 0 8px rgba(0, 240, 255, 0.2)'
              }}
            />

            {/* Timeline Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {timelineData.map((item, index) => (
                <div 
                  key={index} 
                  style={{ display: 'flex', gap: '1.5rem', position: 'relative' }}
                  className="timeline-item"
                >
                  {/* Glowing Node */}
                  <div 
                    className="glass"
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2,
                      flexShrink: 0,
                      backgroundColor: 'rgba(7, 7, 12, 0.9)',
                      borderColor: item.type === 'work' ? 'var(--neon-cyan)' : 'var(--neon-purple)',
                      boxShadow: item.type === 'work' ? 'var(--glow-cyan)' : 'var(--glow-purple)',
                      color: item.type === 'work' ? 'var(--neon-cyan)' : 'var(--neon-purple)',
                    }}
                  >
                    {item.type === 'work' ? <Briefcase size={20} /> : <GraduationCap size={20} />}
                  </div>

                  {/* Card Content */}
                  <div 
                    className={item.type === 'work' ? 'glass-glow-cyan' : 'glass-glow-purple'}
                    style={{
                      padding: '1.75rem',
                      width: '100%',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)'
                    }}
                  >
                    {/* Header */}
                    <div 
                      style={{ 
                        display: 'flex', 
                        flexWrap: 'wrap', 
                        justifyContent: 'space-between', 
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        marginBottom: '1rem'
                      }}
                    >
                      <div>
                        <h4 style={{ fontSize: '1.2rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>
                          {item.role}
                        </h4>
                        <span style={{ color: item.type === 'work' ? 'var(--neon-cyan)' : 'var(--neon-purple)', fontWeight: 600, fontSize: '0.95rem' }}>
                          {item.company}
                        </span>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-end' }} className="timeline-meta">
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                          <Calendar size={14} /> {item.period}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          <MapPin size={14} /> {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullet Highlights */}
                    <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {item.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} style={{ lineHeight: '1.5' }}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: 2fr 3fr !important;
          }
        }
        @media (max-width: 480px) {
          .timeline-meta {
            align-items: flex-start !important;
            margin-top: 0.25rem;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
