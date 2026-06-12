import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BrainCircuit, Sparkles, Briefcase, FileText, Eye } from 'lucide-react';

const stats = [
  { label: 'CGPA', value: '9.09 / 10', icon: GraduationCap, color: 'var(--primary)' },
  { label: 'Projects Completed', value: '4 Completed', icon: Briefcase, color: 'var(--accent)' },
  { label: 'Certifications', value: '3 Earned', icon: Award, color: '#10b981' },
];

const expertise = [
  {
    title: 'Full Stack Development',
    desc: 'Building responsive web systems with React, Node.js, and modern databases. Focusing on performance and accessibility.',
    icon: BrainCircuit,
  },
  {
    title: 'AI & Data Integration',
    desc: 'Connecting models, writing scripts, and implementing cognitive workflows. Interested in practical AI applications.',
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        position: 'relative',
        padding: '100px 0',
        background: 'rgba(15, 23, 42, 0.3)',
      }}
    >
      <div className="section-container">
        {/* Section Title */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--primary)',
              fontWeight: 600,
              fontSize: '0.9rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Get to Know Me
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            About <span className="gradient-text">Myself</span>
          </h2>
        </div>

        {/* Contents Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.8fr 1.2fr 1fr',
            gap: '30px',
            alignItems: 'start',
          }}
        >
          {/* Column 1: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel card-glow"
            style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(59, 130, 246, 0.1)',
            }}
          >
            <div
              style={{
                width: '100%',
                aspectRatio: '0.9',
                borderRadius: '12px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <img
                src="/profile.jpg"
                alt="Kammela Bhargav"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'var(--transition-smooth)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
            </div>
            <div style={{ marginTop: '16px', textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#ffffff', fontWeight: 700 }}>
                KAMMELA BHARGAV
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px', fontFamily: 'var(--font-display)' }}>
                B.Tech CSE Student @ KL University
              </p>
            </div>
          </motion.div>

          {/* Column 2: Biography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              Computer Science & Engineering Student
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.98rem' }}>
              Computer Science Engineering student with strong knowledge in Data Structures, Algorithms, Database Management Systems, Web Development, Artificial Intelligence, and Cloud Computing. Passionate about building scalable applications and solving real-world problems through technology.
            </p>

            {/* Quick Education Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                gap: '16px',
                marginTop: '10px',
              }}
            >
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <div
                    key={idx}
                    className="glass-panel card-glow"
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                    }}
                  >
                    <div
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--border-color)',
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <IconComponent size={18} color={stat.color} />
                    </div>
                    <div>
                      <div
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 500,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        {stat.label}
                      </div>
                      <div
                        style={{
                          color: '#ffffff',
                          fontSize: '1.1rem',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          marginTop: '2px',
                        }}
                      >
                        {stat.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Resume Card */}
            <div
              className="glass-panel card-glow"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                padding: '20px',
                marginTop: '20px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    background: 'rgba(59, 130, 246, 0.1)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                  }}
                >
                  <FileText size={20} />
                </div>
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.05rem',
                      color: '#ffffff',
                      fontWeight: 700,
                    }}
                  >
                    Resume / CV
                  </h4>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    Last Updated: June 2026
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{
                    padding: '8px 16px',
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Eye size={16} /> View Resume
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="btn-secondary"
                  style={{
                    padding: '8px 16px',
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <FileText size={16} /> Download
                </a>
              </div>
            </div>
          </motion.div>

          {/* Column 3: Expertise Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                fontWeight: 700,
                color: '#ffffff',
              }}
            >
              Areas of Focus
            </h4>

            {expertise.map((exp, idx) => {
              const IconComponent = exp.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel"
                  style={{
                    padding: '20px 24px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'start',
                  }}
                >
                  <div
                    style={{
                      background: 'var(--glow-gradient)',
                      padding: '8px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 15px rgba(139, 92, 246, 0.25)',
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={20} color="#ffffff" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <h5
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: '#ffffff',
                      }}
                    >
                      {exp.title}
                    </h5>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, fontSize: '0.88rem' }}>
                      {exp.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #about .section-container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
