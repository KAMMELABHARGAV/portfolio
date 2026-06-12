import React from 'react';
import { ConfigProvider, theme } from 'antd';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#3b82f6',
          colorBgContainer: 'rgba(30, 41, 59, 0.45)',
          colorBorder: 'rgba(255, 255, 255, 0.08)',
          fontFamily: 'var(--font-body)',
          borderRadius: 12,
        },
        components: {
          Timeline: {
            itemPaddingBottom: 20,
          },
          Input: {
            colorActiveBorder: '#3b82f6',
            colorHoverBorder: '#8b5cf6',
          },
        },
      }}
    >
      <div style={{ minHeight: '100vh', background: 'var(--bg-main)', position: 'relative' }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <CodingProfiles />
        <Projects />
        <Certifications />
        <Leadership />
        <Contact />
        <Footer />
      </div>
    </ConfigProvider>
  );
}
