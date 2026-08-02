import React from 'react';
import { Download, Award, Shield, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';

const ResumeView = () => {
  const handleOpenPDF = () => {
    window.open('/Shital_Gupta_Full_Stack_Developer.pdf', '_blank');
  };

  const certifications = [
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services (AWS)',
      date: 'Jan 20, 2023',
      badgeColor: 'var(--neon-orange)',
      details: 'Demonstrates foundational knowledge of AWS Cloud platform, covering core cloud architecture, EC2, S3, RDS, IAM security compliance, and pricing models.',
      image: '/aws_cert.jpg',
      pdf: '/aws_cert.pdf'
    },
    {
      title: 'The Complete Flutter Development Bootcamp with Dart',
      issuer: 'Udemy (Instructor Dr. Angela Yu)',
      date: 'Jan 22, 2023',
      badgeColor: 'var(--neon-cyan)',
      details: 'Comprehensive 29-hour curriculum covering Dart programming, Flutter widget trees, Provider/BLoC state management, local databases, CustomPainters, and deployment workflows.',
      image: '/flutter_cert.jpg',
      pdf: '/flutter_cert.pdf'
    }
  ];

  return (
    <section id="resume" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* On-screen Portal view (hidden when printing) */}
        <div className="screen-only-portal no-print">
          <h2 className="section-title gradient-text-cyan-purple">Credentials & CV</h2>
          
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '2.5rem',
              maxWidth: '950px',
              margin: '0 auto 2rem',
              alignItems: 'start'
            }}
            className="resume-portal-grid"
          >
            {/* Download Resume Card */}
            <div 
              className="glass-glow-cyan"
              style={{
                padding: '2.5rem',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              <h3 style={{ fontSize: '1.4rem', color: '#ffffff', fontFamily: 'var(--font-heading)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={22} style={{ color: 'var(--neon-cyan)' }} /> Professional CV Portal
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.98rem', lineHeight: '1.6' }}>
                Access my fully detailed, impact-oriented resume containing complete employment timelines, technical skills matrix, and product integrations. Download it as a print-optimized PDF for offline review.
              </p>
              
              <button 
                onClick={handleOpenPDF} 
                className="cyber-button"
                style={{ alignSelf: 'flex-start', padding: '0.85rem 2rem', fontSize: '0.95rem' }}
              >
                Download Resume PDF <Download size={16} />
              </button>
            </div>

            {/* Certifications Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h3 style={{ fontSize: '1.3rem', color: '#ffffff', fontFamily: 'var(--font-heading)', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Award size={22} style={{ color: 'var(--neon-purple)' }} /> Verified Certifications
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {certifications.map((cert, idx) => (
                  <div 
                    key={idx}
                    className="glass-glow-purple cert-card"
                    onClick={() => window.open(cert.image, '_blank')}
                    style={{
                      padding: '1.5rem',
                      textAlign: 'left',
                      borderLeft: `3px solid ${cert.badgeColor}`,
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <h4 style={{ fontSize: '1.08rem', color: '#ffffff', fontFamily: 'var(--font-heading)', margin: 0 }}>
                        {cert.title}
                      </h4>
                      <span 
                        style={{ 
                          fontSize: '0.75rem', 
                          fontFamily: 'var(--font-mono)', 
                          color: cert.badgeColor,
                          border: `1px solid ${cert.badgeColor}`,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '4px'
                        }}
                      >
                        {cert.date}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
                      Issuer: {cert.issuer}
                    </span>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', margin: 0 }}>
                      {cert.details}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        Click card to view credentials 🔍
                      </span>
                      <a 
                        href={cert.pdf}
                        download
                        onClick={(e) => e.stopPropagation()}
                        className="cyber-button"
                        style={{
                          fontSize: '0.75rem',
                          padding: '0.35rem 0.75rem',
                          borderColor: cert.badgeColor,
                          color: cert.badgeColor,
                          boxShadow: 'none',
                          borderRadius: '4px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          textDecoration: 'none'
                        }}
                      >
                        Download PDF <Download size={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Printable Resume Sheet (ONLY visible when printing via CSS @media print) */}
        <div className="print-only-sheet print-only">
          {/* Header Section */}
          <div className="print-header" style={{ textAlign: 'center', borderBottom: '2px solid #000000', paddingBottom: '10px', marginBottom: '15px' }}>
            <h1 style={{ fontSize: '24pt', color: '#000000', margin: '0 0 5px' }}>Shital Gupta</h1>
            <p style={{ fontSize: '11pt', color: '#555555', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Full Stack Developer | Mobile Engineer | Backend Engineer
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '9pt', color: '#333333' }}>
              <span>guptashital204@gmail.com</span>
              <span>+91 9453230672</span>
              <span>Gurugram, India</span>
              <span>linkedin.com/in/shital-gupta-a96b36251</span>
              <span>github.com/Shital147</span>
            </div>
          </div>

          {/* Summary */}
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12pt', color: '#000000', borderBottom: '1px solid #000000', paddingBottom: '3px', margin: '0 0 8px', textTransform: 'uppercase' }}>
              Summary
            </h3>
            <p style={{ fontSize: '9.5pt', color: '#222222', lineHeight: '1.45', margin: 0 }}>
              Full Stack Developer with 2+ years building cross-platform mobile apps and scalable backend systems. Strong backend expertise in NestJS, Node.js, REST APIs, PostgreSQL, and Firebase, complemented by frontend skills in Flutter and Dart. Shipped 4 production apps with +50-60% revenue uplift and 80% performance gains. Experienced in payment gateway integrations, real-time systems, app architecture (MVC, Clean), agile workflows, and unit testing.
            </p>
          </div>

          {/* Technical Skills */}
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12pt', color: '#000000', borderBottom: '1px solid #000000', paddingBottom: '3px', margin: '0 0 8px', textTransform: 'uppercase' }}>
              Skills
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '9.5pt', color: '#222222' }}>
              <div><strong>Languages:</strong> TypeScript, JavaScript, Dart, Kotlin, Swift, Java, Python</div>
              <div><strong>Backend:</strong> NestJS, Node.js, Express.js, LangGraph, LangChain, REST APIs, WebSockets, JWT, FCM</div>
              <div><strong>Frontend / Mobile:</strong> Flutter, ReactJS, Tailwind CSS v4, Cross-Platform App Development, Method Channels, Deep Linking</div>
              <div><strong>State Management / Architecture:</strong> BLoC, Riverpod, GetX, Provider, MVC, Clean Architecture</div>
              <div><strong>Databases:</strong> PostgreSQL, SQLite, MongoDB, Redis, Qdrant (Vector DB)</div>
              <div><strong>DevOps & Tools:</strong> Docker, AWS (ECS/ECR/S3/CloudFront), Git, GitHub, CI/CD, Firebase, Jira</div>
              <div><strong>Integrations:</strong> RazorPay, PhonePe, Cashfree, CleverTap, UrbanPiper, VideoSDK</div>
            </div>
          </div>

          {/* Work Experience */}
          <div style={{ marginBottom: '15px' }}>
            <h3 style={{ fontSize: '12pt', color: '#000000', borderBottom: '1px solid #000000', paddingBottom: '3px', margin: '0 0 8px', textTransform: 'uppercase' }}>
              Experience
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Exp 1 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10pt', color: '#000000' }}>
                  <span>Antino Labs</span>
                  <span>Jun 2024 - Present</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9pt', color: '#555555', marginBottom: '4px' }}>
                  <span>Full Stack Developer | Mobile Engineer</span>
                  <span>Gurugram, India</span>
                </div>
                <ul style={{ paddingLeft: '15px', margin: 0, fontSize: '9.5pt', color: '#222222', lineHeight: '1.4' }}>
                  <li>Shipped 3 cross-platform products (Android, iOS, Windows) and developed backend APIs using NestJS & TypeScript architecture to production.</li>
                  <li>Built Kotlin/Swift background services via Method Channels + custom messaging keyboard, increasing session times from ~1 hr to 3+ hrs.</li>
                  <li>Integrated 3 payment gateways (RazorPay POS, PhonePe POS, Cashfree) and 3 mobile SDKs (VideoSDK, CleverTap, UrbanPiper) for enterprise clients.</li>
                  <li>Maintained CI/CD pipelines & Firebase monitoring, sustaining an 88% crash-free rate across all platforms.</li>
                </ul>
              </div>

              {/* Exp 2 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10pt', color: '#000000' }}>
                  <span>Hyiginee</span>
                  <span>Nov 2023 – Apr 2024</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9pt', color: '#555555', marginBottom: '4px' }}>
                  <span>Application Developer</span>
                  <span>Remote</span>
                </div>
                <ul style={{ paddingLeft: '15px', margin: 0, fontSize: '9.5pt', color: '#222222', lineHeight: '1.4' }}>
                  <li>Owned end-to-end delivery of 10+ production Flutter screens — architected Provider state management layer and engineered CustomPainter-based custom graphics covering all core user-facing flows.</li>
                  <li>Independently built and shipped the admin panel in React JS, implementing full i18n localization and responsive data management interfaces used by internal operations teams.</li>
                  <li>Established multi-environment CI pipeline (dev/staging/prod build flavors) and drove wireframe-to-production delivery of Flutter components in close collaboration with product — reducing environment-related release friction.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div style={{ marginBottom: '15px' }} className="print-page-break">
            <h3 style={{ fontSize: '12pt', color: '#000000', borderBottom: '1px solid #000000', paddingBottom: '3px', margin: '0 0 8px', textTransform: 'uppercase' }}>
              Key Projects
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10pt', color: '#000000' }}>
                  <span>AI Chat Agent Orchestrator</span>
                  <span style={{ fontWeight: 'normal', fontSize: '8.5pt', fontFamily: 'monospace' }}>Node.js, LangGraph, React 19, Qdrant, MongoDB, Redis, Docker, AWS ECS/S3</span>
                </div>
                <p style={{ fontSize: '9.5pt', color: '#222222', lineHeight: '1.4', margin: '3px 0 0' }}>
                  Engineered a microservice AI Chatbot using LangGraph/LangChain agentic workflows, Qdrant Vector DB, and a React 19 frontend with a live 'Artifacts' HTML/CSS/JS preview panel. Containerized with Docker and deployed via GitHub Actions on AWS ECS, S3, and CloudFront.
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10pt', color: '#000000' }}>
                  <span>Pro Health – Doctor Appointment</span>
                  <span style={{ fontWeight: 'normal', fontSize: '8.5pt', fontFamily: 'monospace' }}>NestJS, TypeScript, PostgreSQL, FCM, RazorPay</span>
                </div>
                <p style={{ fontSize: '9.5pt', color: '#222222', lineHeight: '1.4', margin: '3px 0 0' }}>
                  Developed 80% of backend APIs using NestJS and TypeScript for doctor scheduling and practitioner management. Built booking, rescheduling, and cancellation workflows with automated FCM triggers, and integrated RazorPay gateway.
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10pt', color: '#000000' }}>
                  <span>Horocosmo – Astro Arun Pandit</span>
                  <span style={{ fontWeight: 'normal', fontSize: '8.5pt', fontFamily: 'monospace' }}>Flutter, Dart, Kotlin, Swift, BLoC, WebSockets, VideoSDK</span>
                </div>
                <p style={{ fontSize: '9.5pt', color: '#222222', lineHeight: '1.4', margin: '3px 0 0' }}>
                  Architected real-time chat and call infrastructure using WebSockets and VideoSDK, driving +50-60% revenue. Engineered native background services via Method Channels and created Kundli UI modules (10L+ downloads).
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '10pt', color: '#000000' }}>
                  <span>HostBooks – POS System</span>
                  <span style={{ fontWeight: 'normal', fontSize: '8.5pt', fontFamily: 'monospace' }}>Flutter, Dart, SQLite, GetX, RazorPay POS, UrbanPiper</span>
                </div>
                <p style={{ fontSize: '9.5pt', color: '#222222', lineHeight: '1.4', margin: '3px 0 0' }}>
                  Architected local SQLite offline schema database, cutting transaction sync times by 80%. Integrated RazorPay hardware POS terminal via SDK bridging, and synced Swiggy/Zomato aggregator feeds.
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 style={{ fontSize: '12pt', color: '#000000', borderBottom: '1px solid #000000', paddingBottom: '3px', margin: '0 0 8px', textTransform: 'uppercase' }}>
              Education
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '9.5pt', color: '#222222' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong>MCA, Vellore Institute of Technology</strong> - Vellore, India</span>
                <span style={{ fontWeight: 'bold' }}>2022 - 2024</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong>B.Sc. Computer Science, University of Lucknow</strong> - Lucknow, India</span>
                <span style={{ fontWeight: 'bold' }}>2019 - 2022</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        /* Screen styling: hide print-only element */
        @media screen {
          .print-only-sheet {
            display: none !important;
          }
        }
        
        /* Print styling: hide screen layout, show printable sheet */
        @media print {
          .screen-only-portal {
            display: none !important;
          }
          .print-only-sheet {
            display: block !important;
            background: #ffffff !important;
            color: #000000 !important;
            padding: 0 !important;
            margin: 0 !important;
            max-width: 100% !important;
          }
          #resume {
            padding: 0 !important;
          }
        }

        .cert-card {
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }
        .cert-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(189, 0, 255, 0.15) !important;
        }
        @media (min-width: 768px) {
          .resume-portal-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ResumeView;
