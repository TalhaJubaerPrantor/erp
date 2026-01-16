'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import CardNav from '../src/components/Navbar/CardNav'

const logo = 'Logo';

const items = [
  {
    label: 'Products',
    bgColor: '#6366f1',
    textColor: '#fff',
    links: [
      { label: 'Overview', href: '#', ariaLabel: 'View product overview' },
      { label: 'Features', href: '#', ariaLabel: 'View features' },
    ]
  },
  {
    label: 'Solutions',
    bgColor: '#8b5cf6',
    textColor: '#fff',
    links: [
      { label: 'Enterprise', href: '#', ariaLabel: 'Enterprise solutions' },
      { label: 'SMB', href: '#', ariaLabel: 'SMB solutions' },
    ]
  },
  {
    label: 'Resources',
    bgColor: '#ec4899',
    textColor: '#fff',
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

  useEffect(() => {
    if (heroRef.current && titleRef.current && textRef.current && buttonRef.current) {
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

      [titleRef.current, textRef.current, buttonRef.current].forEach((el) => {
        observer.observe(el);
      });

      return () => observer.disconnect();
    }
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', position: 'relative', overflow: 'hidden' }}>
      {/* Animated background gradient */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 50%, rgba(236, 72, 153, 0.05) 100%)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* Decorative blobs */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
        animation: 'float 20s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        left: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)',
        filter: 'blur(80px)',
        zIndex: 0,
        pointerEvents: 'none',
        animation: 'float 25s ease-in-out infinite reverse'
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <CardNav 
          logo={logo} 
          items={items} 
          baseColor="#000"
          menuColor="#fff"
          buttonBgColor="#fff"
          buttonTextColor="#000"
        />

        <section 
          ref={heroRef}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 'calc(100vh - 60px)',
            padding: '2rem',
            textAlign: 'center',
            maxWidth: '1400px',
            width: '100%',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1
          }}
        >
          <h1 
            ref={titleRef}
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: '800',
              color: '#000',
              marginBottom: '1.5rem',
              lineHeight: '1.1',
              letterSpacing: '-0.02em',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
            }}
          >
            Enterprise Resource Planning Made Simple
          </h1>
          <p 
            ref={textRef}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              color: '#4b5563',
              marginBottom: '3rem',
              lineHeight: '1.8',
              maxWidth: '1000px',
              fontWeight: '400',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s'
            }}
          >
            Streamline your business operations with our comprehensive ERP solution. 
            Manage inventory, track sales, handle finances, and optimize workflows 
            all in one powerful platform designed for modern enterprises.
          </p>
          <button
            ref={buttonRef}
            style={{
              background: 'linear-gradient(135deg, #000 0%, #1a1a1a 100%)',
              color: '#fff',
              padding: '0.875rem 2.25rem',
              fontSize: '1rem',
              fontWeight: '600',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(99, 102, 241, 0.1)',
              position: 'relative',
              overflow: 'hidden',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'opacity 0.8s ease-out 0.4s, transform 0.8s ease-out 0.4s, all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)';
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(99, 102, 241, 0.3), 0 8px 20px rgba(139, 92, 246, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, #000 0%, #1a1a1a 100%)';
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(99, 102, 241, 0.1)';
            }}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>
              Get Started
            </span>
          </button>
        </section>
      </div>
    </div>
  );
}
