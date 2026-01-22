'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import CardNav from '../src/components/Navbar/CardNav'

const logo = 'Logo';

const items = [
  {
    label: 'Products',
    bgColor: '#fff',
    textColor: '#000',
    links: [
      { label: 'Overview', href: '#', ariaLabel: 'View product overview' },
      { label: 'Features', href: '#', ariaLabel: 'View features' },
    ]
  },
  {
    label: 'Solutions',
    bgColor: '#fff',
    textColor: '#000',
    links: [
      { label: 'Enterprise', href: '#', ariaLabel: 'Enterprise solutions' },
      { label: 'SMB', href: '#', ariaLabel: 'SMB solutions' },
    ]
  },
  {
    label: 'Resources',
    bgColor: '#fff',
    textColor: '#000',
    links: [
      { label: 'Documentation', href: '#', ariaLabel: 'View documentation' },
      { label: 'Support', href: '#', ariaLabel: 'Get support' },
    ]
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const buttonContainerRef = useRef<HTMLDivElement>(null);
  const featureRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elements = [
      titleRef.current, 
      textRef.current, 
      buttonContainerRef.current,
      ...featureRefs.current
    ].filter(Boolean);
    
    if (elements.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target instanceof HTMLElement) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
            }
          });
        },
        { threshold: 0.1 }
      );

      elements.forEach((el) => {
        if (el) observer.observe(el);
      });

      return () => observer.disconnect();
    }
  }, []);

  const features = [
    {
      title: 'Real-time Analytics',
      description: 'Get instant insights into your business performance with live dashboards and comprehensive reporting tools.',
      icon: '📊'
    },
    {
      title: 'Inventory Management',
      description: 'Track stock levels, manage suppliers, and automate reordering to keep your operations running smoothly.',
      icon: '📦'
    },
    {
      title: 'Financial Control',
      description: 'Handle accounting, invoicing, and financial reporting all in one integrated system.',
      icon: '💰'
    },
    {
      title: 'Workflow Automation',
      description: 'Streamline processes and reduce manual work with intelligent automation and integrations.',
      icon: '⚡'
    }
  ];

  return (
    <div style={{ backgroundColor: '#0a0a0a', position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <CardNav 
          logo={logo} 
          items={items} 
          baseColor="#000"
          menuColor="#fff"
          buttonBgColor="#fff"
          buttonTextColor="#000"
        />

        {/* Hero Section */}
        <section 
          ref={heroRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '4rem 2rem',
            paddingTop: 'calc(2em + 60px + 4rem)',
            textAlign: 'center',
            maxWidth: '1200px',
            width: '100%',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1
          }}
        >
          <h1 
            ref={titleRef}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: '700',
              color: '#fff',
              marginBottom: '1.5rem',
              lineHeight: '1.2',
              letterSpacing: '-0.03em',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
            }}
          >
            Enterprise Resource Planning
          </h1>
          <p 
            ref={textRef}
            style={{
              fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)',
              color: '#a0a0a0',
              marginBottom: '2.5rem',
              lineHeight: '1.6',
              maxWidth: '800px',
              fontWeight: '400',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s'
            }}
          >
            Experience powerful business management, seamless integration, and intelligent automation, 
            all with the intuitive interface you need.
          </p>
          <div 
            ref={buttonContainerRef}
            style={{ 
              display: 'flex', 
              gap: '1rem', 
              flexWrap: 'wrap',
              justifyContent: 'center',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s'
            }}
          >
            <button
              ref={buttonRef}
              style={{
                background: '#fff',
                color: '#000',
                padding: '1rem 2.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#e0e0e0';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Get Started
            </button>
            <button
              style={{
                background: 'transparent',
                color: '#fff',
                padding: '1rem 2.5rem',
                fontSize: '1rem',
                fontWeight: '600',
                border: '2px solid #fff',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.color = '#000';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Learn More
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section style={{
          padding: '6rem 2rem',
          maxWidth: '1400px',
          margin: '0 auto',
          backgroundColor: '#111111'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            marginTop: '2rem'
          }}>
            {features.map((feature, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el && !featureRefs.current.includes(el)) {
                    featureRefs.current.push(el);
                  }
                }}
                style={{
                  opacity: 0,
                  transform: 'translateY(30px)',
                  transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
                }}
              >
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1.5rem'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#fff',
                  marginBottom: '1rem',
                  lineHeight: '1.3'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#a0a0a0',
                  lineHeight: '1.6'
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Social Proof Section */}
        <section style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '600',
            color: '#fff',
            marginBottom: '1rem'
          }}>
            Trusted by businesses worldwide
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#a0a0a0',
            marginBottom: '3rem'
          }}>
            We're a network of thousands of companies, powered by the world's most comprehensive ERP platform.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '4rem',
            flexWrap: 'wrap',
            marginTop: '3rem'
          }}>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '700', color: '#fff' }}>10K+</div>
              <div style={{ fontSize: '1rem', color: '#a0a0a0', marginTop: '0.5rem' }}>Active Users</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '700', color: '#fff' }}>500+</div>
              <div style={{ fontSize: '1rem', color: '#a0a0a0', marginTop: '0.5rem' }}>Companies</div>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: '700', color: '#fff' }}>99.9%</div>
              <div style={{ fontSize: '1rem', color: '#a0a0a0', marginTop: '0.5rem' }}>Uptime</div>
            </div>
          </div>
        </section>

        {/* Cross-Platform Section */}
        <section style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto',
          backgroundColor: '#111111',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '600',
            color: '#fff',
            marginBottom: '1rem'
          }}>
            On any device
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#a0a0a0',
            marginBottom: '3rem',
            maxWidth: '700px',
            margin: '0 auto 3rem'
          }}>
            Ultimate in business convenience. This is ERP at its finest — synced data, settings, and workflows — 
            because no matter whether you're using web, mobile, or desktop apps, your way is always the best way.
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: '#fff',
              color: '#000',
              padding: '0.875rem 1.5rem',
              fontSize: '0.9rem',
              fontWeight: '600',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#e0e0e0';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#fff';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              Web App
            </button>
            <button style={{
              background: '#fff',
              color: '#000',
              padding: '0.875rem 1.5rem',
              fontSize: '0.9rem',
              fontWeight: '600',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#e0e0e0';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#fff';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              Mobile App
            </button>
            <button style={{
              background: '#fff',
              color: '#000',
              padding: '0.875rem 1.5rem',
              fontSize: '0.9rem',
              fontWeight: '600',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#e0e0e0';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#fff';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              Desktop App
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
