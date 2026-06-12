import React from 'react';
import { Code, Layout, Wrench, Layers } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code,
    color: '#3b82f6',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 85 },
      { name: 'C Programming', level: 80 },
      { name: 'SQL', level: 75 },
      { name: 'HTML5 & CSS3', level: 90 },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    icon: Layout,
    color: '#8b5cf6',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Node.js & Express', level: 80 },
      { name: 'Ant Design', level: 85 },
      { name: 'Bootstrap', level: 80 },
    ],
  },
  {
    title: 'Developer Tools',
    icon: Wrench,
    color: '#10b981',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Figma', level: 70 },
      { name: 'Postman', level: 80 },
      { name: 'Vite', level: 85 },
    ],
  },
  {
    title: 'Concepts & Others',
    icon: Layers,
    color: '#eab308',
    skills: [
      { name: 'Object-Oriented Programming', level: 90 },
      { name: 'RESTful APIs', level: 85 },
      { name: 'UI/UX Design', level: 75 },
      { name: 'Machine Learning Basics', level: 65 },
    ],
  },
];

// Reimport framer-motion explicitly
import { motion } from 'framer-motion';

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        padding: '100px 0',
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
            Capabilities
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            My <span className="gradient-text">Skills</span>
          </h2>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '30px',
          }}
        >
          {skillCategories.map((category, idx) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-panel card-glow"
                style={{
                  padding: '30px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}
              >
                {/* Category Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-color)',
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IconComponent size={20} color={category.color} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: '#ffffff',
                    }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span style={{ color: '#ffffff' }}>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      {/* Progress Bar Container */}
                      <div
                        style={{
                          height: '6px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          position: 'relative',
                        }}
                      >
                        {/* Animated fill */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.1 }}
                          style={{
                            height: '100%',
                            background: `linear-gradient(90deg, ${category.color}88, ${category.color})`,
                            borderRadius: '10px',
                            boxShadow: `0 0 10px ${category.color}55`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
