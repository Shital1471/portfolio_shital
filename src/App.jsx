import React, { useState, useEffect } from 'react';
import BackgroundParticles from './components/BackgroundParticles';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import LeetCodeDashboard from './components/LeetCodeDashboard';
import ResumeView from './components/ResumeView';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'about', 'skills', 'projects', 'leetcode', 'resume', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250; // Offset for section trigger

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%' }}>
      {/* Background Interactive Particles Canvas */}
      <BackgroundParticles />

      {/* Global Navigation HUD */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main Content Layout */}
      <main>
        {/* Hero Section */}
        <Hero setActiveSection={setActiveSection} />

        {/* Experience & Education Timeline */}
        <About />

        {/* Technical Stack Grid */}
        <Skills />

        {/* Filterable Projects Cards Grid */}
        <Projects />

        {/* LeetCode & Problem Solving Dashboard */}
        <LeetCodeDashboard />

        {/* Interactive & Printable Resume Sheet */}
        <ResumeView />

        {/* Contact Submission Terminal */}
        <Contact />
      </main>

      {/* Interactive Floating AI Assistant */}
      <AIAssistant />

      {/* Developer Footer coordinates */}
      <Footer />
    </div>
  );
}

export default App;
