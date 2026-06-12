import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { GithubOutlined } from '@ant-design/icons';

const projects = [
  {
    title: 'Hospital Management System',
    description: 'A secure, robust healthcare administration portal enabling seamless scheduling, medical records tracking, and automated billing.',
    features: [
      'Real-time patient appointment booking and doctor allocation',
      'Secure Firebase authentication and data isolation layers',
      'Relational database schema in MySQL for structured billing history',
    ],
    tech: ['React.js', 'Node.js', 'MySQL', 'Firebase'],
    github: 'https://github.com/KAMMELABHARGAV',
    demo: 'https://github.com/KAMMELABHARGAV',
    image: '/projects/hospital_management.png',
    accentColor: '#3b82f6',
  },
  {
    title: 'Stock Market News Sentiment Analysis',
    description: 'An intelligent trading companion analyzing financial news feeds in real-time to compute market sentiment and forecast trends using NLP.',
    features: [
      'Sentiment score calculation using Natural Language Processing (NLP)',
      'Interactive web dashboard built using Flask & React',
      'Automated web scraping of top financial news platforms',
    ],
    tech: ['Python', 'Flask', 'NLP', 'Machine Learning'],
    github: 'https://github.com/KAMMELABHARGAV',
    demo: 'https://github.com/KAMMELABHARGAV',
    image: '/projects/stock_sentiment.png',
    accentColor: '#8b5cf6',
  },
  {
    title: 'Netflix Mobile App UI/UX Design',
    description: 'A high-fidelity modern revamp of the Netflix mobile interface focusing on user retention, personalization features, and custom dark layouts.',
    features: [
      'Vibrant high-fidelity interactive wireframes in Figma',
      'In-depth user research and customer journey mappings',
      'Refined navigation layouts with accessibility focus',
    ],
    tech: ['Figma', 'UX Design', 'Wireframing', 'Prototyping'],
    github: 'https://github.com/KAMMELABHARGAV',
    demo: 'https://github.com/KAMMELABHARGAV',
    image: '/projects/netflix_ui.png',
    accentColor: '#f53b57',
  },
  {
    title: 'RainShield AI',
    description: 'An advanced cloud-native neural model predicting precipitation intensity and managing environmental alert dispatches in real-time.',
    features: [
      'Deep learning weather prediction algorithms',
      'High throughput cloud computing service design',
      'Real-time dashboard reporting rain intensity thresholds',
    ],
    tech: ['AI', 'Cloud Computing', 'Real-Time Analytics', 'Python'],
    github: 'https://github.com/KAMMELABHARGAV',
    demo: 'https://github.com/KAMMELABHARGAV',
    image: '/projects/rainshield_ai.png',
    accentColor: '#10b981',
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="projects"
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
            My Portfolio
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        {/* Project Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
          }}
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel card-glow"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                padding: '30px',
                position: 'relative',
              }}
            >
              {/* Dynamic Glow Line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: `linear-gradient(90deg, ${project.accentColor}, transparent)`,
                }}
              />

              {/* Project Image */}
              <div
                style={{
                  width: '100%',
                  height: '180px',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  marginBottom: '20px',
                  position: 'relative',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  background: 'rgba(0, 0, 0, 0.2)',
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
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

              {/* Title & Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    fontWeight: 750,
                    color: '#ffffff',
                    lineHeight: 1.3,
                  }}
                >
                  {project.title}
                </h3>
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-color)',
                    padding: '4px',
                    borderRadius: '8px',
                    color: project.accentColor,
                  }}
                >
                  <Sparkles size={16} />
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.6,
                  marginBottom: '20px',
                  flexGrow: 1,
                }}
              >
                {project.description}
              </p>

              {/* Feature Points */}
              <div style={{ marginBottom: '24px' }}>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.85rem',
                    color: '#ffffff',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '10px',
                  }}
                >
                  Key Highlights
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {project.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'start',
                        gap: '8px',
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.4,
                      }}
                    >
                      <CheckCircle2 size={14} color={project.accentColor} style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                {project.tech.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-color)',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  paddingTop: '20px',
                  borderTop: '1px solid var(--border-color)',
                }}
              >
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    transition: 'var(--transition-smooth)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  <GithubOutlined style={{ fontSize: '16px' }} /> Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--primary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    transition: 'var(--transition-smooth)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--primary)')}
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
