import React from 'react';
import { motion } from 'framer-motion';
import { Users, Presentation, Award, Zap } from 'lucide-react';

const aspects = [
  {
    title: 'Team Management',
    desc: 'Coordinated task distributions and hosted weekly standups for a team of 4 developers.',
    icon: Users,
    color: '#3b82f6',
  },
  {
    title: 'Project Pitching',
    desc: 'Prepared project documentation and delivered technical demonstrations directly to judges.',
    icon: Presentation,
    color: '#8b5cf6',
  },
  {
    title: 'Rapid Prototyping',
    desc: 'Orchestrated creation of a software dashboard prototype in less than 4 weeks.',
    icon: Zap,
    color: '#10b981',
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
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
            Extra-Curriculars
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            Leadership & <span className="gradient-text">Involvement</span>
          </h2>
        </div>

        {/* Main Showcase Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '40px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Big Expo Highlight Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel"
            style={{
              padding: '40px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              border: '1px solid rgba(139, 92, 246, 0.2)',
            }}
          >
            {/* Background Accent glow */}
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'var(--accent)',
                filter: 'blur(80px)',
                opacity: 0.15,
                zIndex: -1,
              }}
            />

            <div
              style={{
                background: 'rgba(139, 92, 246, 0.1)',
                color: 'var(--accent)',
                border: '1px solid rgba(139, 92, 246, 0.2)',
                padding: '6px 12px',
                borderRadius: '20px',
                alignSelf: 'start',
                fontSize: '0.8rem',
                fontWeight: 600,
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.05em',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Award size={14} /> DTI EXPO 2024
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.2,
              }}
            >
              Team Lead – Vehicle Safety Alarm System
            </h3>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.98rem' }}>
              Led the design and development of the **Vehicle Safety Alarm System Project** for the **Design Technology Innovation (DTI) Expo 2024**. Coordinated hardware sensor integration and custom notification logic.
            </p>

            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.9rem' }}>
              "Active coordination of software and hardware elements under strict presentation constraints. The project validated our alarm triggering architectures and was pitched successfully to engineering panels."
            </p>
          </motion.div>

          {/* Right Column: Key Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            {aspects.map((aspect, idx) => {
              const IconComp = aspect.icon;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    gap: '20px',
                    alignItems: 'start',
                  }}
                >
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-color)',
                      padding: '12px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 4px 12px rgba(0, 0, 0, 0.1)`,
                      flexShrink: 0,
                    }}
                  >
                    <IconComp size={22} color={aspect.color} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.15rem',
                        fontWeight: 700,
                        color: '#ffffff',
                      }}
                    >
                      {aspect.title}
                    </h4>
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.95rem',
                        lineHeight: 1.5,
                      }}
                    >
                      {aspect.desc}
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
          #leadership .section-container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
