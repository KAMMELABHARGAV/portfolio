import React from 'react';
import { motion } from 'framer-motion';
import { GithubOutlined } from '@ant-design/icons';
import { Code, Terminal, Award, ExternalLink } from 'lucide-react';

const profiles = [
  {
    name: 'GitHub',
    url: 'https://github.com/KAMMELABHARGAV',
    description: 'Open-source projects, system design repositories, and active coding contributions.',
    tag: 'Developer Workspace',
    icon: GithubOutlined,
    color: '#3b82f6',
    hoverGlow: 'rgba(59, 130, 246, 0.2)',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/KAMMELABHARGAV/',
    description: 'Data Structures, Algorithms (DSA) problem-solving focus. Arrays, Trees, Dynamic Programming.',
    tag: 'Problem Solving',
    icon: Code,
    color: '#f59e0b',
    hoverGlow: 'rgba(245, 158, 11, 0.2)',
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/users/kammelabhargav',
    description: 'Competitive programming contest participation, coding challenges, and logic refinement.',
    tag: 'Competitive Coding',
    icon: Terminal,
    color: '#8b5cf6',
    hoverGlow: 'rgba(139, 92, 246, 0.2)',
  },
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/KAMMELABHARGAV',
    description: 'Skill practice and standard verified badges in SQL, Python, and software core concepts.',
    tag: 'Skills Assessment',
    icon: Award,
    color: '#10b981',
    hoverGlow: 'rgba(16, 185, 129, 0.2)',
  },
];

export default function CodingProfiles() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="profiles"
      style={{
        position: 'relative',
        padding: '100px 0',
      }}
    >
      <div className="radial-glow" style={{ top: '20%', right: '10%' }} />
      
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
            Competitive & Code
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            Coding <span className="gradient-text">Profiles</span>
          </h2>
        </div>

        {/* Profiles Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}
        >
          {profiles.map((profile, idx) => {
            const IconComponent = profile.icon;
            return (
              <motion.a
                key={idx}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-panel"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '28px',
                  textDecoration: 'none',
                  position: 'relative',
                  height: '100%',
                  border: '1px solid var(--border-color)',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = profile.color;
                  e.currentTarget.style.boxShadow = `0 10px 30px ${profile.hoverGlow}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Accent line */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '4px',
                    height: '100%',
                    background: profile.color,
                  }}
                />

                {/* Header info */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-color)',
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IconComponent size={22} style={{ color: profile.color, fontSize: '22px' }} />
                  </div>
                  <span
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.78rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      border: '1px solid var(--border-color)',
                      padding: '4px 8px',
                      borderRadius: '6px',
                    }}
                  >
                    {profile.tag}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.4rem',
                    fontWeight: 750,
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '10px',
                  }}
                >
                  {profile.name}
                  <ExternalLink size={14} style={{ opacity: 0.6 }} />
                </h3>

                {/* Description */}
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                  }}
                >
                  {profile.description}
                </p>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
