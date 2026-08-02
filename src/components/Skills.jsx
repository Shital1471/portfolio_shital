import React, { useState } from 'react';
import { Code2, Server, Database, Smartphone, Wrench, Cpu, CreditCard, BrainCircuit } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: <Code2 size={20} />,
      color: 'cyan',
      skills: [
        { name: 'TypeScript', level: 90 },
        { name: 'JavaScript', level: 72 },
        { name: 'Dart', level: 95 },
        { name: 'Java', level: 78 },
        { name: 'Python', level: 65 },
        { name: 'Kotlin', level: 55 },
        { name: 'Swift', level: 40 },
      ]
    },
    {
      id: 'mobile',
      title: 'Mobile & Frontend',
      icon: <Smartphone size={20} />,
      color: 'purple',
      skills: [
        { name: 'Flutter & Dart SDK', level: 95 },
        { name: 'React.js', level: 85 },
        { name: 'Tailwind CSS v4', level: 80 },
        { name: 'Cross-Platform Dev', level: 92 },
        { name: 'Method Channels (Android/iOS)', level: 88 },
        { name: 'Deep Linking', level: 85 }
      ]
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      icon: <Server size={20} />,
      color: 'cyan',
      skills: [
        { name: 'NestJS', level: 88 },
        { name: 'Node.js & Express.js', level: 90 },
        { name: 'REST APIs Architecture', level: 95 },
        { name: 'WebSockets (Real-time)', level: 92 },
        { name: 'JWT & FCM Push Services', level: 88 }
      ]
    },
    {
      id: 'architecture',
      title: 'State Management & Architecture',
      icon: <Cpu size={20} />,
      color: 'purple',
      skills: [
        { name: 'BLoC Pattern', level: 92 },
        { name: 'Riverpod', level: 88 },
        { name: 'GetX', level: 90 },
        { name: 'Provider', level: 85 },
        { name: 'MVVM & Clean Architecture', level: 95 },
        { name: 'MVC Architecture', level: 90 }
      ]
    },
    {
      id: 'databases',
      title: 'Databases',
      icon: <Database size={20} />,
      color: 'cyan',
      skills: [
        { name: 'PostgreSQL', level: 85 },
        { name: 'SQLite', level: 90 },
        { name: 'MongoDB', level: 82 },
        { name: 'Redis (ioredis)', level: 80 },
        { name: 'Qdrant Vector DB', level: 78 }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps & Tools',
      icon: <Wrench size={20} />,
      color: 'purple',
      skills: [
        { name: 'Docker', level: 75 },
        { name: 'AWS (ECS/ECR/S3/CloudFront)', level: 82 },
        { name: 'Git & GitHub', level: 92 },
        { name: 'CI/CD Pipelines', level: 80 },
        { name: 'Firebase (Crashlytics, Analytics)', level: 90 },
        { name: 'Jira Agile Workflows', level: 85 },
        { name: 'Unit & Widget Testing', level: 82 }
      ]
    },
    {
      id: 'integrations',
      title: 'Gateways & Integrations',
      icon: <CreditCard size={20} />,
      color: 'cyan',
      skills: [
        { name: 'RazorPay / PhonePe / Cashfree', level: 90 },
        { name: 'CleverTap Analytics SDK', level: 85 },
        { name: 'UrbanPiper Order Feeds', level: 88 },
        { name: 'VideoSDK Consultations', level: 85 }
      ]
    },
    {
      id: 'ai',
      title: 'AI Tools & Productivity',
      icon: <BrainCircuit size={20} />,
      color: 'purple',
      skills: [
        { name: 'LangGraph & LangChain (Agentic RAG)', level: 85 },
        { name: 'GitHub Copilot', level: 95 },
        { name: 'ChatGPT & Claude API', level: 90 },
        { name: 'Cursor IDE Specialist', level: 95 }
      ]
    }
  ];

  const filteredCategories = activeCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeCategory);

  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title gradient-text-purple-cyan">Technical Stack</h2>

        {/* Category Filter Buttons */}
        <div 
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.75rem',
            marginBottom: '3rem'
          }}
        >
          <button
            onClick={() => setActiveCategory('all')}
            className={`category-btn ${activeCategory === 'all' ? 'active-cyan' : ''}`}
          >
            All Tech Stack
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`category-btn ${activeCategory === cat.id ? (cat.color === 'cyan' ? 'active-cyan' : 'active-purple') : ''}`}
            >
              <span style={{ display: 'inline-flex', marginRight: '0.4rem', verticalAlign: 'middle' }}>
                {cat.icon}
              </span>
              {cat.title.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid-cols-1 grid-cols-2" style={{ gap: '2rem' }} id="skills-grid">
          {filteredCategories.map((cat) => (
            <div 
              key={cat.id}
              className={cat.color === 'cyan' ? 'glass-glow-cyan' : 'glass-glow-purple'}
              style={{
                padding: '2rem',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)'
              }}
            >
              {/* Category Header */}
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem', 
                  marginBottom: '1.75rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                  paddingBottom: '0.75rem'
                }}
              >
                <div 
                  style={{ 
                    color: cat.color === 'cyan' ? 'var(--neon-cyan)' : 'var(--neon-purple)',
                    filter: cat.color === 'cyan' ? 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.4))' : 'drop-shadow(0 0 5px rgba(189, 0, 255, 0.4))'
                  }}
                >
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: '#ffffff', fontFamily: 'var(--font-heading)' }}>
                  {cat.title}
                </h3>
              </div>

              {/* Skills Bars List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {cat.skills.map((skill, sIndex) => (
                  <div key={sIndex} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{skill.name}</span>
                      <span style={{ color: cat.color === 'cyan' ? 'var(--neon-cyan)' : 'var(--neon-purple)', fontFamily: 'var(--font-mono)' }}>
                        {skill.level}%
                      </span>
                    </div>
                    {/* Background Progress Bar */}
                    <div 
                      style={{
                        height: '6px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: '3px',
                        overflow: 'hidden',
                        position: 'relative'
                      }}
                    >
                      {/* Active Fill with glow */}
                      <div 
                        style={{
                          height: '100%',
                          width: `${skill.level}%`,
                          background: cat.color === 'cyan' 
                            ? 'linear-gradient(90deg, var(--neon-cyan), #00a2ff)' 
                            : 'linear-gradient(90deg, var(--neon-purple), #9000ff)',
                          borderRadius: '3px',
                          boxShadow: cat.color === 'cyan' 
                            ? '0 0 8px var(--neon-cyan)' 
                            : '0 0 8px var(--neon-purple)',
                          transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Styled filter buttons */}
      <style>{`
        .category-btn {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-secondary);
          padding: 0.6rem 1.25rem;
          border-radius: 6px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.9rem;
          transition: var(--transition-fast);
          display: flex;
          align-items: center;
        }
        .category-btn:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.15);
        }
        .category-btn.active-cyan {
          border-color: var(--neon-cyan) !important;
          color: var(--neon-cyan) !important;
          background: rgba(0, 240, 255, 0.05) !important;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.1);
        }
        .category-btn.active-purple {
          border-color: var(--neon-purple) !important;
          color: var(--neon-purple) !important;
          background: rgba(189, 0, 255, 0.05) !important;
          box-shadow: 0 0 10px rgba(189, 0, 255, 0.1);
        }
        @media (min-width: 768px) {
          #skills-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
