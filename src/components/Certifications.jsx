import React from 'react';
import { Timeline } from 'antd';
import { motion } from 'framer-motion';
import { Award, Cloud, Cpu, Terminal } from 'lucide-react';

const certs = [
  {
    title: 'Oracle Cloud Infrastructure Certification',
    issuer: 'Oracle Cloud',
    date: '2024',
    icon: Cloud,
    color: '#3b82f6',
    description: 'Validates foundational knowledge of Oracle Cloud Infrastructure (OCI) services including compute, database, network, security, and operations.',
  },
  {
    title: 'Aviatrix Certified Engineer – Multicloud Network Associate',
    issuer: 'Aviatrix',
    date: '2024',
    icon: Terminal,
    color: '#8b5cf6',
    description: 'Focuses on multi-cloud networking basics and architectural frameworks spanning public cloud networks like AWS, Azure, GCP, and OCI.',
  },
  {
    title: 'Automation Anywhere Certified Essentials RPA Professional',
    issuer: 'Automation Anywhere',
    date: '2023',
    icon: Cpu,
    color: '#10b981',
    description: 'Demonstrates core mastery of Robotic Process Automation (RPA) practices, bot building workflows, and control room commands.',
  },
];

export default function Certifications() {
  const timelineItems = certs.map((cert) => {
    const IconComponent = cert.icon;
    return {
      dot: (
        <div
          style={{
            background: 'var(--bg-main)',
            border: `2px solid ${cert.color}`,
            borderRadius: '50%',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 10px ${cert.color}44`,
          }}
        >
          <IconComponent size={14} color={cert.color} />
        </div>
      ),
      children: (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel"
          style={{
            padding: '20px',
            marginBottom: '20px',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                color: '#ffffff',
                fontWeight: 700,
              }}
            >
              {cert.title}
            </h4>
            <span
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
              }}
            >
              {cert.date}
            </span>
          </div>
          <div
            style={{
              fontSize: '0.85rem',
              color: cert.color,
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              marginTop: '4px',
            }}
          >
            {cert.issuer}
          </div>
          <p
            style={{
              marginTop: '10px',
              fontSize: '0.9rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
            }}
          >
            {cert.description}
          </p>
        </motion.div>
      ),
    };
  });

  return (
    <section
      id="certifications"
      style={{
        position: 'relative',
        padding: '100px 0',
      }}
    >
      <div className="section-container" style={{ maxWidth: '800px' }}>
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
            Achievements
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '10px' }}>
          <Timeline items={timelineItems} />
        </div>
      </div>
    </section>
  );
}
