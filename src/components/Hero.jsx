import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Eye } from 'lucide-react';
import { GithubOutlined, LinkedinOutlined, MailOutlined } from '@ant-design/icons';

const roles = ['Full Stack Developer', 'AI Enthusiast', 'UI/UX Designer'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setDisplayText(currentFullText.slice(0, displayText.length + 1));
        setTypingSpeed(100);

        if (displayText === currentFullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setDisplayText(currentFullText.slice(0, displayText.length - 1));
        setTypingSpeed(50);

        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '80px',
        overflow: 'hidden',
      }}
    >
      {/* Background decorations */}
      <div className="radial-glow" style={{ top: '-10%', left: '-10%' }} />
      <div className="radial-glow" style={{ bottom: '-15%', right: '-10%' }} />

      <div
        className="section-container"
        style={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left Side: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          {/* Recruiter Call-to-Action Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              alignSelf: 'flex-start',
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              padding: '6px 12px',
              borderRadius: '20px',
              boxShadow: '0 0 15px rgba(16, 185, 129, 0.1)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 10px #10b981',
                display: 'inline-block',
                animation: 'pulse 2s infinite',
              }}
            />
            <span
              style={{
                color: '#10b981',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-display)',
              }}
            >
              Open to Internships and Placements
            </span>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--primary)',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontSize: '0.9rem',
            }}
          >
            Welcome to my space
          </span>
          <h1
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 1.1,
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            Hi, I'm <span className="gradient-text">KAMMELA BHARGAV</span>
          </h1>
          <div
            style={{
              fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              minHeight: '40px',
              fontFamily: 'var(--font-display)',
            }}
          >
            <span>{displayText}</span>
            <span className="typing-cursor">|</span>
          </div>
          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '1.1rem',
              lineHeight: 1.6,
              maxWidth: '540px',
            }}
          >
            Crafting elegant, highly interactive, and scalable digital solutions. Passionate about software architecture, machine learning integration, and creating seamless user interfaces.
          </p>

          {/* Call to Actions */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              marginTop: '10px',
            }}
          >
            <a
              href="#projects"
              className="btn-primary"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Work <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="btn-secondary"
              style={{ textDecoration: 'none' }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Contact Me
            </a>
          </div>

          {/* Socials & Resume */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border-color)',
            }}
          >
            <a
              href="https://github.com/KAMMELABHARGAV"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-secondary)', transition: 'var(--transition-smooth)', display: 'flex', alignItems: 'center' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              <GithubOutlined style={{ fontSize: '22px' }} />
            </a>
            <a
              href="https://linkedin.com/in/kammelabhargav"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-secondary)', transition: 'var(--transition-smooth)', display: 'flex', alignItems: 'center' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              <LinkedinOutlined style={{ fontSize: '22px' }} />
            </a>
            <a
              href="mailto:2300032627cser@gmail.com"
              style={{ color: 'var(--text-secondary)', transition: 'var(--transition-smooth)', display: 'flex', alignItems: 'center' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              <MailOutlined style={{ fontSize: '22px' }} />
            </a>
            <span style={{ color: 'var(--border-color)', height: '20px', width: '1px', background: 'currentColor' }} />
            <a
              href="/resume.pdf"
              download
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--primary)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                textDecoration: 'none',
                fontSize: '0.95rem',
                transition: 'var(--transition-smooth)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--primary)')}
            >
              <FileText size={18} />
              Download Resume
            </a>
            <span style={{ color: 'var(--border-color)', height: '20px', width: '1px', background: 'currentColor' }} />
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--primary)',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                textDecoration: 'none',
                fontSize: '0.95rem',
                transition: 'var(--transition-smooth)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--primary)')}
            >
              <Eye size={18} />
              View Resume
            </a>
          </div>
        </motion.div>

        {/* Right Side: Workstation Vector Graphics */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
        >
          {/* Main Workstation Graphic */}
          <svg
            className="workstation-svg"
            viewBox="0 0 500 400"
            width="100%"
            height="auto"
            style={{ maxWidth: '450px' }}
          >
            {/* Screen Backing Glow */}
            <circle
              className="workstation-glow-circle"
              cx="250"
              cy="180"
              r="140"
              fill="url(#glow-radial)"
              opacity="0.4"
            />

            {/* Laptop Body & Screen */}
            <rect x="120" y="80" width="260" height="170" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="3" />
            <rect x="130" y="90" width="240" height="150" rx="6" fill="#0f172a" />

            {/* Laptop Keyboard Base */}
            <path d="M 100,250 L 400,250 L 420,270 L 80,270 Z" fill="#334155" />
            <rect x="210" y="255" width="80" height="10" rx="3" fill="#1e293b" />
            
            {/* Laptop Screen Content Mockup */}
            {/* Code lines */}
            <rect x="145" y="105" width="80" height="8" rx="2" fill="var(--primary)" opacity="0.8" />
            <rect x="145" y="120" width="120" height="8" rx="2" fill="var(--accent)" opacity="0.8" />
            <rect x="145" y="135" width="50" height="8" rx="2" fill="#10b981" opacity="0.8" />
            
            {/* Nested blocks */}
            <rect x="165" y="150" width="100" height="8" rx="2" fill="var(--primary)" opacity="0.8" />
            <rect x="165" y="165" width="70" height="8" rx="2" fill="#eab308" opacity="0.8" />
            <rect x="185" y="180" width="90" height="8" rx="2" fill="var(--accent)" opacity="0.8" />
            <rect x="185" y="195" width="40" height="8" rx="2" fill="#10b981" opacity="0.8" />
            
            <rect x="145" y="215" width="110" height="8" rx="2" fill="var(--primary)" opacity="0.8" />

            {/* Floating items (Framer Motion can animate them or static layout) */}
            {/* React Icon Floating Bubble */}
            <g transform="translate(70, 100)">
              <circle cx="20" cy="20" r="28" fill="#1e293b" stroke="var(--primary)" strokeWidth="1.5" opacity="0.9" />
              {/* Simple React symbol */}
              <ellipse cx="20" cy="20" rx="14" ry="5" fill="none" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(30 20 20)" />
              <ellipse cx="20" cy="20" rx="14" ry="5" fill="none" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(90 20 20)" />
              <ellipse cx="20" cy="20" rx="14" ry="5" fill="none" stroke="#00d8ff" strokeWidth="1.5" transform="rotate(150 20 20)" />
              <circle cx="20" cy="20" r="2" fill="#00d8ff" />
            </g>

            {/* AI brain/sparkle Bubble */}
            <g transform="translate(390, 120)">
              <circle cx="20" cy="20" r="28" fill="#1e293b" stroke="var(--accent)" strokeWidth="1.5" opacity="0.9" />
              {/* Sparkles */}
              <path d="M 20,10 L 22,18 L 30,20 L 22,22 L 20,30 L 18,22 L 10,20 L 18,18 Z" fill="var(--accent)" />
              <path d="M 12,12 L 13,15 L 16,16 L 13,17 L 12,20 L 11,17 L 8,16 L 11,15 Z" fill="#c084fc" />
            </g>

            {/* UI/UX mockup wireframe Bubble */}
            <g transform="translate(100, 300)">
              <circle cx="20" cy="20" r="28" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" opacity="0.9" />
              <rect x="10" y="12" width="20" height="16" rx="2" fill="none" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="15" cy="17" r="2" fill="#10b981" />
              <line x1="22" y1="16" x2="27" y2="16" stroke="#10b981" strokeWidth="1.5" />
              <line x1="22" y1="20" x2="27" y2="20" stroke="#10b981" strokeWidth="1.5" />
              <line x1="22" y1="24" x2="27" y2="24" stroke="#10b981" strokeWidth="1.5" />
            </g>

            {/* Code bracket symbol Bubble */}
            <g transform="translate(360, 270)">
              <circle cx="20" cy="20" r="28" fill="#1e293b" stroke="#eab308" strokeWidth="1.5" opacity="0.9" />
              {/* </ > */}
              <path d="M 14,16 L 9,20 L 14,24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 26,16 L 31,20 L 26,24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="22" y1="13" x2="18" y2="27" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Definitions */}
            <defs>
              <radialGradient id="glow-radial" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4" />
                <stop offset="60%" stopColor="var(--primary)" stopOpacity="0.1" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .section-container {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 60px !important;
          }
          .section-container > div {
            align-items: center !important;
            text-align: center !important;
          }
          .section-container p {
            margin: 0 auto;
          }
          .section-container div[style*="flex-direction: column"] {
            align-items: center !important;
          }
          .section-container div[style*="justify-content: center"] {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
