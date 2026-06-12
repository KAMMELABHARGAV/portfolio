import React, { useState, useEffect } from 'react';
import { Drawer } from 'antd';
import { Menu, X, Code2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      setIsScrolled(window.scrollY > 20);

      // Section tracking
      const scrollPosition = window.scrollY + 100;
      for (const link of navLinks) {
        const target = document.querySelector(link.href);
        if (target) {
          const top = target.offsetTop;
          const height = target.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.slice(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className="navbar-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? '12px 24px' : '20px 24px',
        background: isScrolled ? 'rgba(15, 23, 42, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
        }}
        onClick={(e) => handleNavClick(e, '#home')}
      >
        <div
          style={{
            background: 'var(--glow-gradient)',
            borderRadius: '10px',
            padding: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)',
          }}
        >
          <Code2 size={22} color="#ffffff" />
        </div>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '1.25rem',
            letterSpacing: '-0.02em',
            background: 'var(--glow-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Bhargav.dev
        </span>
      </div>

      {/* Desktop Links */}
      <div
        className="nav-desktop"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
        }}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.slice(1);
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '0.95rem',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                position: 'relative',
                padding: '6px 0',
                transition: 'var(--transition-smooth)',
              }}
            >
              {link.label}
              {isActive && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '2px',
                    background: 'var(--glow-gradient)',
                    borderRadius: '2px',
                  }}
                />
              )}
            </a>
          );
        })}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
          className="btn-primary"
          style={{
            padding: '8px 20px',
            fontSize: '0.9rem',
            textDecoration: 'none',
          }}
        >
          Let's Talk
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="nav-mobile-toggle"
        onClick={() => setIsMobileMenuOpen(true)}
        style={{
          display: 'none', // controlled via CSS for media query
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          padding: '8px',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Menu size={20} />
      </button>

      {/* Mobile Drawer */}
      <Drawer
        placement="right"
        onClose={() => setIsMobileMenuOpen(false)}
        open={isMobileMenuOpen}
        closeIcon={<X size={20} style={{ color: '#ffffff' }} />}
        styles={{
          body: {
            background: 'var(--bg-main)',
            padding: '40px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          },
          header: {
            background: 'var(--bg-main)',
            borderBottom: '1px solid var(--border-color)',
          },
        }}
        title={
          <span style={{ color: '#ffffff', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            Navigation
          </span>
        }
        width={280}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.slice(1);
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '1.2rem',
                color: isActive ? '#ffffff' : 'var(--text-secondary)',
                padding: '10px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
                display: 'block',
                transition: 'var(--transition-smooth)',
              }}
            >
              <span style={{ color: isActive ? 'var(--primary)' : 'inherit', marginRight: '8px' }}>
                #
              </span>
              {link.label}
            </a>
          );
        })}
        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
          className="btn-primary"
          style={{
            marginTop: '20px',
            width: '100%',
            justifyContent: 'center',
            textDecoration: 'none',
          }}
        >
          Let's Talk
        </a>
      </Drawer>

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop {
            display: none !important;
          }
          .nav-mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}
