import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw, Minus } from 'lucide-react';

const RESUME_KNOWLEDGE = {
  intro: `Hello! I'm Shital's AI Assistant, trained on his professional resume. 
I can tell you about his work experience, technical skills, key projects, education, certifications, and how to hire or contact him. 

What would you like to know?`,
  
  about: `**Shital Gupta** is a highly skilled **Full Stack Developer, Mobile Engineer, and Backend Developer** with 2+ years of professional experience. 
He specializes in building high-performance cross-platform mobile apps (Flutter/React Native) and scalable backend systems (NestJS/Node.js/Express.js). 
He is based in Gurugram, India, and is open to remote or on-site roles.`,

  experience: `Shital has a solid professional record across full-stack and mobile roles:
1. **Antino Labs** (*Full Stack Developer & Mobile Engineer* | Jun 2024 - Present)
   - Shipped 3 cross-platform products and built scalable NestJS & TypeScript APIs.
   - Boosted app engagement by creating native background services (Kotlin/Swift) via Method Channels, increasing session length from 1 hour to 3+ hours.
   - Integrated payment systems (RazorPay POS, PhonePe POS, Cashfree) and client SDKs (VideoSDK, CleverTap, UrbanPiper).
   - Sustained an 88% crash-free rate with robust CI/CD and Firebase monitoring.
2. **Hyiginee** (*Application Developer* | Nov 2023 – Apr 2024)
   - Owned end-to-end development of 10+ Flutter screens using Provider state management and custom canvas drawings.
   - Developed a responsive react admin panel with full i18n localization.
   - Automated environment-specific pipelines (dev/staging/prod build flavors).`,

  skills: `Shital's technical stack is modern and extensive:
- **Languages**: TypeScript, JavaScript, Dart, Kotlin, Swift, Java, Python
- **Backend / APIs**: NestJS, Node.js, Express.js, LangGraph, LangChain, REST APIs, WebSockets, JWT, FCM
- **Mobile / Frontend**: Flutter, ReactJS, Tailwind CSS v4, Method Channels, Deep Linking, React Native
- **State Management**: BLoC, Riverpod, GetX, Provider, Redux
- **Databases**: PostgreSQL, SQLite, MongoDB, Redis, Qdrant (Vector DB)
- **DevOps & Tools**: Docker, AWS (ECS/ECR/S3/CloudFront), Git/GitHub, CI/CD Pipelines, Firebase, Jira
- **Payment & SDK Integrations**: RazorPay POS, PhonePe, Cashfree, CleverTap, UrbanPiper, VideoSDK`,

  projects: `Here are Shital's key projects:
1. **AI Chat Agent Orchestrator** (*Node.js, Express, LangGraph, React 19, Qdrant, Docker, AWS ECS*)
   - Engineered highly scalable Node.js microservices backend (Auth, Chat, Agent, Billing) and custom API Gateway.
   - Developed stateful multi-agent workflows using LangGraph and LangChain with Qdrant Vector DB for advanced RAG.
   - Built conversational UI with React 19, Vite, and Tailwind CSS v4 featuring a Claude-like "Artifacts" live panel.
   - Containerized with Docker and deployed via GitHub Actions CI/CD to AWS ECS/ECR, S3, and CloudFront.
2. **Horocosmo – Astro Arun Pandit** (*Flutter, BLoC, WebSockets, VideoSDK*)
   - Built real-time consulting audio/video call and chat infrastructure, driving a +50-60% revenue increase.
   - Engineered native background services via Method Channels. The app has over 10L+ (1 Million) downloads!
3. **Pro Health – Doctor Appointment** (*NestJS, TypeScript, PostgreSQL, FCM, RazorPay*)
   - Developed 80% of backend APIs for doctor scheduling, appointments, booking, and rescheduling.
   - Integrated RazorPay payment gateways and real-time push notifications.
4. **HostBooks – POS System** (*Flutter, SQLite, GetX, RazorPay POS, UrbanPiper*)
   - Architected local SQLite offline schema database, cutting transactions synchronization time by 80%.
   - Integrated hardware POS payment terminals via custom SDK bridges and synced food delivery feeds.`,

  education: `Shital has a strong academic background in Computer Science:
- **MCA (Master of Computer Applications)**
  VIT Vellore (Vellore Institute of Technology), India (2022 - 2024)
- **B.Sc. Computer Science**
  University of Lucknow, Lucknow, India (2019 - 2022)`,

  certifications: `Shital holds industry-recognized credentials:
1. **AWS Certified Cloud Practitioner** (Amazon Web Services)
   - Covers core AWS cloud architecture, security, EC2, S3, RDS, IAM, and compliance.
2. **The Complete Flutter Development Bootcamp with Dart** (Udemy / Angela Yu)
   - Covers advanced Flutter layout trees, state management (BLoC, Provider), and performance profiling.`,

  leetcode: `Shital is an avid competitive programmer and problem solver:
- **Profile**: [LeetCode Profile](https://leetcode.com/u/Shital_1471/)
- **Stats**: Solved **920+ coding problems** with a peak **158-day streak**.
- **Specialty**: Data Structures & Algorithms, database optimization, and performance tuning.`,

  contact: `You can reach out to Shital through the following portals:
- **Email**: guptashital204@gmail.com
- **Phone**: +91 9453230672
- **Location**: Gurugram, India (Open to relocations and remote opportunities)
- **LinkedIn**: [linkedin.com/in/shital-gupta-a96b36251](https://linkedin.com/in/shital-gupta-a96b36251)
- **GitHub**: [github.com/Shital147](https://github.com/Shital147)`
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'ai', text: RESUME_KNOWLEDGE.intro }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const processResponse = (userInput) => {
    const query = userInput.toLowerCase();
    const cleanQuery = query.trim().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g,"");
    
    // Exact match rules for small conversational inputs
    if (cleanQuery === 'ok' || cleanQuery === 'okay' || cleanQuery === 'yup' || cleanQuery === 'yes' || cleanQuery === 'yeah' || cleanQuery === 'sure' || cleanQuery === 'yep') {
      return `Great! What else can I help you find? You can ask about Shital's **experience**, **skills**, **projects**, **education**, or how to **contact** him.`;
    }
    if (cleanQuery === 'no' || cleanQuery === 'nop' || cleanQuery === 'nope') {
      return `Got it! Let me know if you change your mind. I'm here if you have any questions about Shital's background or work history!`;
    }
    
    // Keyword Matching Rules
    if (query.includes('experience') || query.includes('work') || query.includes('job') || query.includes('antino') || query.includes('hyiginee') || query.includes('history') || query.includes('employ') || query.includes('career')) {
      return RESUME_KNOWLEDGE.experience;
    }
    if (query.includes('skill') || query.includes('tech') || query.includes('language') || query.includes('backend') || query.includes('frontend') || query.includes('stack') || query.includes('database') || query.includes('framework') || query.includes('nest') || query.includes('node') || query.includes('flutter') || query.includes('react') || query.includes('langgraph') || query.includes('langchain') || query.includes('qdrant') || query.includes('tailwind')) {
      return RESUME_KNOWLEDGE.skills;
    }
    if (query.includes('project') || query.includes('app') || query.includes('horocosmo') || query.includes('pro health') || query.includes('hostbooks') || query.includes('build') || query.includes('develop') || query.includes('chatbot') || query.includes('ai-chat') || query.includes('agent')) {
      return RESUME_KNOWLEDGE.projects;
    }
    if (query.includes('education') || query.includes('college') || query.includes('university') || query.includes('mca') || query.includes('bsc') || query.includes('vit') || query.includes('degree') || query.includes('study')) {
      return RESUME_KNOWLEDGE.education;
    }
    if (query.includes('cert') || query.includes('aws') || query.includes('course') || query.includes('credential')) {
      return RESUME_KNOWLEDGE.certifications;
    }
    if (query.includes('leetcode') || query.includes('solve') || query.includes('dsa') || query.includes('coding') || query.includes('algorithm')) {
      return RESUME_KNOWLEDGE.leetcode;
    }
    if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('reach') || query.includes('hire') || query.includes('recruit') || query.includes('linkedin') || query.includes('github') || query.includes('social')) {
      return RESUME_KNOWLEDGE.contact;
    }
    if (query.includes('how do you help') || query.includes('how can you help') || query.includes('what can you do for me') || query.includes('what can you do') || query.includes('what can you help')) {
      return `I can help you explore Shital's professional background, including his **work experience** (like his role at Antino Labs), his **technical skills** (backend and mobile stacks), **key projects** (such as the AI Chat Agent or Horocosmo), **education** details, and his **contact details** for hiring!`;
    }
    if (query.includes('are you an ai') || query.includes('are you ai') || query.includes('are you human') || query.includes('human assistant')) {
      return `I am an AI assistant trained on Shital Gupta's professional resume. I'm here to answer any queries about his background and work.`;
    }
    if (query.includes('purpose')) {
      return `My purpose is to act as a virtual assistant for Shital's portfolio, providing visitors and recruiters with instant, accurate details about his skills, experience, and project highlights.`;
    }
    if (query.includes('what are you doing') || query.includes('doing right now') || query.includes('what you doing')) {
      return `Right now, I am running live on Shital's portfolio page, waiting to answer your queries about his development stack, projects, and work history. How can I help you today?`;
    }
    if (query.includes('who are you') || query.includes('about') || query.includes('summary') || query.includes('profile') || query.includes('shital')) {
      return RESUME_KNOWLEDGE.about;
    }
    if (query.includes('date') || query.includes('day is it')) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      const now = new Date();
      return `Today's date is **${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}** (${days[now.getDay()]}).`;
    }
    if (query.includes('time') || query.includes('tell me current time') || query.includes('tell current time')) {
      const now = new Date();
      let hrs = now.getHours();
      const mins = now.getMinutes().toString().padStart(2, '0');
      const ampm = hrs >= 12 ? 'PM' : 'AM';
      hrs = hrs % 12;
      hrs = hrs ? hrs : 12; // the hour '0' should be '12'
      return `The current local time is **${hrs}:${mins} ${ampm}**.`;
    }
    if (query.includes('morning')) {
      return `Good morning ☀️! I hope you're having a great start to your day. How can I help you explore Shital's professional background or projects today?`;
    }
    if (query.includes('afternoon')) {
      return `Good afternoon 🌤️! I hope your day is going well. I'm here to help you review Shital's software experience, skills, and portfolio. What would you like to know?`;
    }
    if (query.includes('evening')) {
      return `Good evening 🌆! I hope you've had a wonderful day. How can I assist you with information about Shital's technical skills or work experience tonight?`;
    }
    if (query.includes('night')) {
      return `Good night 🌙! Sleep well. Feel free to leave any questions about Shital's qualifications here and I'll display them for you.`;
    }
    if (query.includes('how are you') || query.includes('how do you do') || query.includes("how's it going") || query.includes("how is it going")) {
      return `I'm doing fantastic, thank you for asking! I'm ready to help you explore Shital's resume details, certifications, and project work. How are you doing today?`;
    }
    if (query.includes('thank') || query.includes('thanks') || query.includes('thx') || query.includes('than yoyu') || query.includes('thank yoyu')) {
      return `You're very welcome! It's my absolute pleasure to help. Let me know if you want to check his contact details, projects, or work history next!`;
    }
    if (query.includes('welcome') || query.includes('welocm')) {
      return `Thank you! I'm glad to assist. Feel free to ask anything else about Shital's experience, skills, or portfolio.`;
    }
    if (query.includes('sorry') || query.includes('apolog')) {
      return `No need to apologize! I'm just here to guide you through Shital's portfolio details. How else can I assist you today?`;
    }
    if (query.includes('bye') || query.includes('goodbye') || query.includes('see you') || query.includes('close') || query.includes('exit')) {
      return `Goodbye! Thank you for chatting. I'm closing/minimizing the window now. Click the AI Assistant icon anytime if you need me again!`;
    }
    
    // Dynamic Time-Based Greeting checking for basic greeting queries
    if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('greetings') || query === 'yo' || query === 'hola') {
      const hrs = new Date().getHours();
      let greeting = 'Hello!';
      if (hrs >= 5 && hrs < 12) {
        greeting = 'Good morning ☀️';
      } else if (hrs >= 12 && hrs < 17) {
        greeting = 'Good afternoon 🌤️';
      } else if (hrs >= 17 && hrs < 21) {
        greeting = 'Good evening 🌆';
      } else {
        greeting = 'Good evening/night 🌙';
      }
      return `${greeting}! How can I help you today? You can ask about Shital's work experience, tech stack, key projects, or how to contact him directly.`;
    }

    // Default Fallback
    return `I'm not fully sure how to answer that specific query. 
Could you try asking about Shital's **experience**, **skills**, **projects**, **education**, or how to **contact** him? 
Alternatively, select one of the quick options below!`;
  };

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: 'user', text }]);
    if (!textToSend) setInputValue('');

    // Trigger AI Typing
    setIsTyping(true);

    // Realistic typing delay (600ms - 1200ms depending on message length)
    const delay = Math.min(Math.max(text.length * 15, 600), 1200);

    setTimeout(() => {
      const reply = processResponse(text);
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);

      // Auto-minimize window on goodbye/close
      const lowerText = text.toLowerCase();
      if (lowerText.includes('bye') || lowerText.includes('goodbye') || lowerText.includes('see you') || lowerText.includes('close') || lowerText.includes('exit')) {
        setTimeout(() => {
          setIsOpen(false);
        }, 2200);
      }
    }, delay);
  };

  const handleReset = () => {
    setMessages([{ sender: 'ai', text: RESUME_KNOWLEDGE.intro }]);
    setIsTyping(false);
  };

  // Convert custom bolding and links to markup safely
  const renderMessageText = (text) => {
    // 1. Process Links: [text](url)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let parts = [];
    let lastIndex = 0;
    let match;

    // We'll also handle bold texts "**text**" inside the parts
    const formatBold = (str) => {
      const boldRegex = /\*\*([^*]+)\*\*/g;
      const subParts = [];
      let subLastIndex = 0;
      let boldMatch;

      while ((boldMatch = boldRegex.exec(str)) !== null) {
        if (boldMatch.index > subLastIndex) {
          subParts.push(str.substring(subLastIndex, boldMatch.index));
        }
        subParts.push(<strong key={boldMatch.index} style={{ color: '#ffffff', fontWeight: 600 }}>{boldMatch[1]}</strong>);
        subLastIndex = boldRegex.lastIndex;
      }
      if (subLastIndex < str.length) {
        subParts.push(str.substring(subLastIndex));
      }
      return subParts;
    };

    while ((match = linkRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(...formatBold(text.substring(lastIndex, match.index)));
      }
      parts.push(
        <a 
          key={match.index} 
          href={match[2]} 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ color: 'var(--neon-cyan)', textDecoration: 'underline', fontWeight: 500 }}
        >
          {match[1]}
        </a>
      );
      lastIndex = linkRegex.lastIndex;
    }
    if (lastIndex < text.length) {
      parts.push(...formatBold(text.substring(lastIndex)));
    }

    // Wrap newlines in break tags
    return (
      <span style={{ whiteSpace: 'pre-line' }}>
        {parts.map((part, index) => <React.Fragment key={index}>{part}</React.Fragment>)}
      </span>
    );
  };

  const suggestionChips = [
    { label: '💼 Experience', text: 'Tell me about Shital\'s work experience.' },
    { label: '🛠️ Stack / Skills', text: 'What technical skills and stack does Shital use?' },
    { label: '🚀 Projects', text: 'Describe Shital\'s key software projects.' },
    { label: '📞 Contact / Hire', text: 'How can I contact or hire Shital?' }
  ];

  return (
    <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 1000 }} className="no-print">
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'var(--bg-card)',
            border: '2px solid var(--neon-cyan)',
            boxShadow: '0 0 20px rgba(0, 240, 255, 0.4), var(--glow-cyan)',
            color: 'var(--neon-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            outline: 'none',
            position: 'relative'
          }}
          className="ai-fab-hover"
          title="Open AI Resume Assistant"
        >
          <Bot size={28} />
          <span 
            style={{ 
              position: 'absolute', 
              top: '-2px', 
              right: '-2px', 
              width: '12px', 
              height: '12px', 
              background: 'var(--neon-green)', 
              borderRadius: '50%',
              boxShadow: '0 0 10px var(--neon-green)'
            }} 
          />
        </button>
      )}

      {/* Expanded Chat HUD Window */}
      {isOpen && (
        <div 
          className="glass-glow-cyan"
          style={{
            width: '380px',
            maxWidth: 'calc(100vw - 3rem)',
            height: '520px',
            maxHeight: 'calc(100vh - 5rem)',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5), var(--glow-cyan)'
          }}
        >
          {/* Header Panel */}
          <div 
            style={{
              padding: '1rem 1.25rem',
              background: 'rgba(10, 10, 20, 0.8)',
              borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div 
                style={{ 
                  background: 'rgba(0, 240, 255, 0.1)', 
                  border: '1px solid var(--neon-cyan)', 
                  padding: '0.4rem', 
                  borderRadius: '8px', 
                  color: 'var(--neon-cyan)',
                  display: 'flex'
                }}
              >
                <Bot size={20} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ fontSize: '0.92rem', color: '#ffffff', fontWeight: 700, margin: 0, fontFamily: 'var(--font-heading)' }}>
                  Shital's AI Assistant
                </h4>
                <span style={{ fontSize: '0.7rem', color: 'var(--neon-green)', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <span className="glow-point green" style={{ width: '5px', height: '5px' }}></span> Online // Ready
                </span>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button 
                onClick={handleReset} 
                title="Reset Conversation"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '0.35rem',
                  borderRadius: '4px',
                  display: 'flex',
                  transition: 'color 0.2s'
                }}
                className="header-icon-btn"
              >
                <RefreshCw size={15} />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                title="Minimize Window"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '0.35rem',
                  borderRadius: '4px',
                  display: 'flex',
                  transition: 'color 0.2s'
                }}
                className="header-icon-btn"
              >
                <Minus size={16} />
              </button>
            </div>
          </div>

          {/* Chat Messages Panel */}
          <div 
            style={{
              flexGrow: 1,
              padding: '1.25rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              background: 'rgba(5, 5, 10, 0.4)'
            }}
            className="chat-scroller"
          >
            {messages.map((msg, index) => (
              <div 
                key={index}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  display: 'flex',
                  gap: '0.5rem',
                  flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                }}
              >
                {msg.sender === 'ai' && (
                  <div 
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: 'rgba(189, 0, 255, 0.1)',
                      border: '1px solid var(--neon-purple)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--neon-purple)',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}
                  >
                    <Sparkles size={14} />
                  </div>
                )}
                
                <div 
                  style={{
                    background: msg.sender === 'user' 
                      ? 'linear-gradient(135deg, rgba(0, 240, 255, 0.15), rgba(0, 240, 255, 0.05))' 
                      : 'rgba(255, 255, 255, 0.04)',
                    border: msg.sender === 'user' 
                      ? '1px solid rgba(0, 240, 255, 0.25)' 
                      : '1px solid rgba(255, 255, 255, 0.08)',
                    color: msg.sender === 'user' ? '#ffffff' : 'var(--text-primary)',
                    padding: '0.7rem 0.95rem',
                    borderRadius: msg.sender === 'user' 
                      ? '12px 12px 2px 12px' 
                      : '12px 12px 12px 2px',
                    fontSize: '0.86rem',
                    lineHeight: '1.5',
                    textAlign: 'left',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                  }}
                >
                  {renderMessageText(msg.text)}
                </div>
              </div>
            ))}

            {isTyping && (
              <div style={{ alignSelf: 'flex-start', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <div 
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'rgba(189, 0, 255, 0.1)',
                    border: '1px solid var(--neon-purple)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--neon-purple)',
                    flexShrink: 0
                  }}
                >
                  <Sparkles size={14} />
                </div>
                <div 
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '0.7rem 1.1rem',
                    borderRadius: '12px 12px 12px 2px',
                    display: 'flex',
                    gap: '4px',
                    alignItems: 'center',
                    height: '35px'
                  }}
                >
                  <span className="dot-blink" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%' }}></span>
                  <span className="dot-blink" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', animationDelay: '0.2s' }}></span>
                  <span className="dot-blink" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', animationDelay: '0.4s' }}></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick chips panel */}
          <div 
            style={{ 
              padding: '0.75rem 0.85rem', 
              background: 'rgba(10, 10, 20, 0.5)', 
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              gap: '0.5rem',
              overflowX: 'auto',
              whiteSpace: 'nowrap',
              alignItems: 'center',
              minHeight: '48px'
            }}
            className="chips-scroller"
          >
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip.text)}
                style={{
                  background: 'rgba(0, 240, 255, 0.04)',
                  border: '1px solid rgba(0, 240, 255, 0.15)',
                  color: 'var(--neon-cyan)',
                  borderRadius: '14px',
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: 'var(--font-heading)',
                  flexShrink: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '28px'
                }}
                className="chip-btn-hover"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Panel */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{
              padding: '0.85rem 1rem',
              background: 'rgba(10, 10, 20, 0.95)',
              borderTop: '1px solid rgba(0, 240, 255, 0.15)',
              display: 'flex',
              gap: '0.6rem',
              alignItems: 'center'
            }}
          >
            <input 
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything about Shital..."
              style={{
                flexGrow: 1,
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                outline: 'none',
                borderRadius: '8px',
                padding: '0.55rem 0.85rem',
                color: '#ffffff',
                fontSize: '0.86rem',
                fontFamily: 'var(--font-body)',
                textAlign: 'left'
              }}
              className="chat-input"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: inputValue.trim() ? 'var(--neon-cyan)' : 'rgba(255, 255, 255, 0.05)',
                border: 'none',
                color: inputValue.trim() ? '#000000' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: inputValue.trim() ? 'pointer' : 'default',
                transition: 'all 0.2s'
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      {/* Styles for sub-components, hover micro-animations */}
      <style>{`
        .ai-fab-hover:hover {
          transform: scale(1.08);
          box-shadow: 0 0 30px rgba(0, 240, 255, 0.7), var(--glow-cyan-strong) !important;
          border-color: #ffffff !important;
          color: #ffffff !important;
        }
        
        .header-icon-btn:hover {
          color: var(--neon-cyan) !important;
          background: rgba(255, 255, 255, 0.05) !important;
        }

        .chip-btn-hover:hover {
          background: rgba(0, 240, 255, 0.12) !important;
          border-color: var(--neon-cyan) !important;
          box-shadow: 0 0 8px rgba(0, 240, 255, 0.2);
        }

        .chat-input:focus {
          border-color: var(--neon-cyan) !important;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.1) !important;
        }

        /* Custom scrollbar for Chat panel */
        .chat-scroller::-webkit-scrollbar {
          width: 5px;
        }
        .chat-scroller::-webkit-scrollbar-track {
          background: transparent;
        }
        .chat-scroller::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.06);
          border-radius: 4px;
        }
        .chat-scroller::-webkit-scrollbar-thumb:hover {
          background: var(--neon-cyan);
        }

        /* Hide chips scrollbar */
        .chips-scroller {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .chips-scroller::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        /* Dot blink animation for typing indicator */
        @keyframes dot-blink {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        .dot-blink {
          animation: dot-blink 1.2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AIAssistant;
