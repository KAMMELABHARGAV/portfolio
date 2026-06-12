import React from 'react';
import { Form, Input, message } from 'antd';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const { TextArea } = Input;

export default function Contact() {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    console.log('Form Submitted:', values);
    message.success({
      content: 'Thank you! Your message has been sent successfully.',
      duration: 4,
      style: {
        marginTop: '80px',
      },
    });
    form.resetFields();
  };

  return (
    <section
      id="contact"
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
            Connect
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              marginTop: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
            }}
          >
            Get In <span className="gradient-text">Touch</span>
          </h2>
        </div>

        {/* Contact Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '40px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Direct Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '10px',
              }}
            >
              Contact Details
            </h3>

            {/* Direct Cards */}
            <div
              className="glass-panel"
              style={{
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              {/* Email */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    background: 'rgba(59, 130, 246, 0.1)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email Me</div>
                  <a
                    href="mailto:2300032627cser@gmail.com"
                    style={{
                      fontSize: '1rem',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                  >
                    2300032627cser@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    background: 'rgba(139, 92, 246, 0.1)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent)',
                  }}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Call Me</div>
                  <a
                    href="tel:+919398585597"
                    style={{
                      fontSize: '1rem',
                      color: '#ffffff',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                  >
                    +91 93985 85597
                  </a>
                </div>
              </div>

              {/* Location */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    background: 'rgba(16, 185, 129, 0.1)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#10b981',
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</div>
                  <span style={{ fontSize: '1rem', color: '#ffffff', fontWeight: 500 }}>
                    Andhra Pradesh, India
                  </span>
                </div>
              </div>
            </div>

            {/* Stylized Location Map Graphic */}
            <div
              className="glass-panel"
              style={{
                height: '160px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))',
              }}
            >
              {/* Map grid lines */}
              <div
                style={{
                  position: 'absolute',
                  width: '150%',
                  height: '150%',
                  opacity: 0.15,
                  backgroundImage: 'radial-gradient(var(--primary) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                  transform: 'rotate(-10deg)',
                }}
              />
              {/* Waves pulsing */}
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    border: '1px solid var(--primary)',
                    opacity: 0.4,
                    animation: 'pulse 3s infinite',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: '1px solid var(--accent)',
                    opacity: 0.2,
                    animation: 'pulse 3s infinite 1.5s',
                  }}
                />
                <div
                  style={{
                    background: 'var(--glow-gradient)',
                    padding: '8px',
                    borderRadius: '50%',
                    boxShadow: '0 0 20px var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MapPin size={18} color="#ffffff" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel"
            style={{
              padding: '40px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '24px',
              }}
            >
              Send a Message
            </h3>

            <Form
              form={form}
              layout="vertical"
              onFinish={handleFinish}
              requiredMark={false}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <Form.Item
                name="name"
                label={<span style={{ color: 'var(--text-secondary)' }}>Full Name</span>}
                rules={[{ required: true, message: 'Please enter your name' }]}
                style={{ margin: 0 }}
              >
                <Input
                  placeholder="e.g. John Doe"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    color: '#ffffff',
                    borderRadius: '8px',
                    padding: '10px 14px',
                  }}
                  className="contact-input"
                />
              </Form.Item>

              <Form.Item
                name="email"
                label={<span style={{ color: 'var(--text-secondary)' }}>Email Address</span>}
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email address' },
                ]}
                style={{ margin: 0 }}
              >
                <Input
                  placeholder="name@example.com"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    color: '#ffffff',
                    borderRadius: '8px',
                    padding: '10px 14px',
                  }}
                  className="contact-input"
                />
              </Form.Item>

              <Form.Item
                name="message"
                label={<span style={{ color: 'var(--text-secondary)' }}>Message</span>}
                rules={[{ required: true, message: 'Please enter your message' }]}
                style={{ margin: 0 }}
              >
                <TextArea
                  rows={4}
                  placeholder="Write your message here..."
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-color)',
                    color: '#ffffff',
                    borderRadius: '8px',
                    padding: '10px 14px',
                  }}
                  className="contact-input"
                />
              </Form.Item>

              <Form.Item style={{ margin: 0, marginTop: '10px' }}>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    padding: '14px',
                    border: 'none',
                    fontSize: '1rem',
                  }}
                >
                  <Send size={18} /> Send Message
                </button>
              </Form.Item>
            </Form>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-input:focus, .contact-input-focused {
          border-color: var(--primary) !important;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2) !important;
          background: rgba(255, 255, 255, 0.04) !important;
        }
        
        .ant-form-item-explain-error {
          font-size: 0.8rem !important;
          margin-top: 4px !important;
        }

        @media (max-width: 900px) {
          #contact .section-container > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
