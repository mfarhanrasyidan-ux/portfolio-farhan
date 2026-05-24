'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)
  const [scrambled, setScrambled] = useState('MUHAMMAD FARHAN')

  useEffect(() => {
    const target = 'MUHAMMAD FARHAN'
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let iteration = 0
    const interval = setInterval(() => {
      setScrambled(
        target.split('').map((letter, index) => {
          if (index < iteration) return target[index]
          if (letter === ' ') return ' '
          return chars[Math.floor(Math.random() * 26)]
        }).join('')
      )
      if (iteration >= target.length) clearInterval(interval)
      iteration += 0.5
    }, 40)

    const cursor = cursorRef.current
    const follower = followerRef.current
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX - 6, y: e.clientY - 6, duration: 0 })
      gsap.to(follower, { x: e.clientX - 18, y: e.clientY - 18, duration: 0.15 })
    }
    window.addEventListener('mousemove', moveCursor)

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo('.hero-tag', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo('.hero-name', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.3')
      .fromTo('.hero-sub', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.4')
      .fromTo('.hero-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
      .fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.2')
      .fromTo('.hero-number', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.2')

    gsap.fromTo('.photo-card',
      { opacity: 0, y: 100, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.photos-section', start: 'top 80%' } })

    gsap.fromTo('.skill-item',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: '.skills-section', start: 'top 75%' } })

    gsap.fromTo('.about-left',
      { opacity: 0, x: -60 },
      { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-section', start: 'top 75%' } })

    gsap.fromTo('.about-right',
      { opacity: 0, x: 60 },
      { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-section', start: 'top 75%' } })

    gsap.fromTo('.contact-text',
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-section', start: 'top 80%' } })

    gsap.to('.marquee-inner', {
      xPercent: -50, duration: 20, ease: 'none', repeat: -1
    })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      clearInterval(interval)
    }
  }, [])

  const skills = [
    { name: 'HTML', level: '95%' },
    { name: 'CSS', level: '90%' },
    { name: 'JavaScript', level: '80%' },
    { name: 'Responsive Design', level: '85%' },
    { name: 'Git', level: '75%' },
    { name: 'VS Code', level: '90%' },
    { name: 'Figma', level: '70%' },
    { name: 'GSAP', level: '65%' },
  ]

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />

      {/* NAVBAR */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 48px',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
        background: 'rgba(245,245,245,0.85)'
      }}>
        <span style={{ fontWeight: 900, fontSize: '16px', letterSpacing: '2px', color: '#0a0a0a' }}>
          MFR.
        </span>
        <div style={{ display: 'flex', gap: '40px', fontSize: '11px', fontWeight: 700, letterSpacing: '2px' }}>
          {['ABOUT', 'FIERCE', 'SKILLS', 'CONTACT'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ color: '#0a0a0a', textDecoration: 'none' }}
              onMouseEnter={e => gsap.to((e.target as HTMLElement), { y: -2, duration: 0.2 })}
              onMouseLeave={e => gsap.to((e.target as HTMLElement), { y: 0, duration: 0.2 })}
            >{item}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '140px 48px 80px',
        background: '#f5f5f5', position: 'relative', overflow: 'hidden'
      }}>
        <span className="hero-number" style={{
          position: 'absolute', right: '-20px', top: '50%', transform: 'translateY(-50%)',
          fontSize: 'clamp(200px, 35vw, 500px)', fontWeight: 900,
          color: 'rgba(0,0,0,0.04)', lineHeight: 1, userSelect: 'none',
          letterSpacing: '-20px', pointerEvents: 'none'
        }}>01</span>

        <p className="hero-tag" style={{
          fontSize: '11px', letterSpacing: '4px', color: '#0a0a0a',
          fontWeight: 700, marginBottom: '32px', textTransform: 'uppercase',
          display: 'flex', alignItems: 'center', gap: '12px'
        }}>
          <span style={{ width: '32px', height: '1px', background: '#0a0a0a', display: 'inline-block' }} />
          Front-End Developer · Cretivox CIE S2B5
        </p>

        <h1 className="hero-name" style={{
          fontSize: 'clamp(56px, 11vw, 150px)',
          fontWeight: 900, lineHeight: 0.88,
          letterSpacing: '-4px', marginBottom: '48px',
          color: '#0a0a0a', fontFamily: 'monospace'
        }}>
          {scrambled.split(' ').map((word, i) => (
            <span key={i} style={{ display: 'block' }}>{word}</span>
          ))}
        </h1>

        <div style={{ display: 'flex', gap: '64px', flexWrap: 'wrap', maxWidth: '900px' }}>
          <p className="hero-sub" style={{
            fontSize: 'clamp(18px, 2.5vw, 28px)', fontWeight: 300,
            color: '#0a0a0a', maxWidth: '380px', lineHeight: 1.4
          }}>
            I build things that live on the internet —{' '}
            <em style={{ fontStyle: 'italic', fontWeight: 400 }}>clean, fast, and alive.</em>
          </p>
          <p className="hero-desc" style={{
            fontSize: '14px', color: '#555', maxWidth: '280px',
            lineHeight: 2, paddingTop: '8px', borderLeft: '2px solid #0a0a0a',
            paddingLeft: '20px'
          }}>
            Seorang front-end developer yang percaya bahwa setiap pixel punya cerita.
            Passionate soal UI yang bukan cuma rapi, tapi berasa.
          </p>
        </div>

        <div className="hero-cta" style={{ marginTop: '64px', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <a href="#about"
            onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2 })}
            onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
            style={{
              padding: '16px 40px', background: '#0a0a0a', color: '#f5f5f5',
              textDecoration: 'none', fontWeight: 800, fontSize: '12px',
              letterSpacing: '2px', display: 'inline-block'
            }}>KENALAN YUK →</a>
          <a href="https://github.com/mfarhanrasyidan-ux" target="_blank" rel="noreferrer"
            onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.05, duration: 0.2 })}
            onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
            style={{
              padding: '16px 40px', border: '2px solid #0a0a0a', color: '#0a0a0a',
              textDecoration: 'none', fontWeight: 800, fontSize: '12px',
              letterSpacing: '2px', display: 'inline-block'
            }}>GITHUB ↗</a>
        </div>

        <div style={{
          position: 'absolute', bottom: '40px', left: '48px',
          display: 'flex', alignItems: 'center', gap: '12px'
        }}>
          <div style={{ width: '40px', height: '1px', background: '#0a0a0a', opacity: 0.3 }} />
          <span style={{ fontSize: '10px', letterSpacing: '3px', color: '#0a0a0a', opacity: 0.4 }}>SCROLL</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow: 'hidden', background: '#0a0a0a', padding: '16px 0' }}>
        <div className="marquee-inner" style={{ display: 'flex', whiteSpace: 'nowrap', width: '200%' }}>
          {[...Array(2)].map((_, i) => (
            <span key={i} style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '4px', color: '#f5f5f5', opacity: 0.7 }}>
              &nbsp;&nbsp;&nbsp;FRONT-END DEVELOPER &nbsp;·&nbsp; GSAP ANIMATION &nbsp;·&nbsp;
              CRETIVOX CIE S2B5 &nbsp;·&nbsp; CLEAN CODE &nbsp;·&nbsp; PIXEL PERFECT &nbsp;·&nbsp;
              INTERACTIVE UI &nbsp;·&nbsp; MUHAMMAD FARHAN RASYIDAN &nbsp;·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="about-section" style={{
        padding: '140px 48px', background: '#f5f5f5',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px',
        borderBottom: '1px solid rgba(0,0,0,0.08)'
      }}>
        <div className="about-left">
          <p style={{
            fontSize: '11px', letterSpacing: '4px', color: '#0a0a0a',
            marginBottom: '32px', fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: '12px'
          }}>
            <span style={{ width: '24px', height: '1px', background: '#0a0a0a', display: 'inline-block' }} />
            01 / ABOUT
          </p>
          <h2 style={{
            fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 900,
            lineHeight: 0.95, letterSpacing: '-3px',
            color: '#0a0a0a', marginBottom: '40px'
          }}>
            SEDIKIT<br />TENTANG<br />GUE.
          </h2>
          <div style={{ width: '60px', height: '4px', background: '#0a0a0a', marginBottom: '40px' }} />
          <div style={{ display: 'flex', gap: '40px' }}>
            {[['2+', 'Tahun Belajar'], ['10+', 'Project'], ['∞', 'Semangat']].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontSize: '32px', fontWeight: 900, color: '#0a0a0a', letterSpacing: '-2px' }}>{num}</div>
                <div style={{ fontSize: '11px', color: '#888', letterSpacing: '1px', marginTop: '4px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-right" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '24px' }}>
          <p style={{ fontSize: '20px', fontWeight: 300, lineHeight: 1.7, color: '#0a0a0a' }}>
            Halo! Gue <strong>Muhammad Farhan Rasyidan</strong>, front-end developer
            yang lagi dalam perjalanan buat jadi lebih baik setiap harinya.
          </p>
          <p style={{ fontSize: '15px', lineHeight: 1.9, color: '#555' }}>
            Gue percaya bahwa code yang bagus itu bukan cuma yang jalan, tapi yang
            enak dibaca. Design sense gue tumbuh dari rasa penasaran soal kenapa
            sesuatu bisa berasa "klik" pas dipake.
          </p>
          <p style={{ fontSize: '15px', lineHeight: 1.9, color: '#555' }}>
            Di Cretivox, gue pengen belajar lebih dalam soal bagaimana bikin
            pengalaman digital yang beneran berkesan — bukan cuma indah di mata,
            tapi juga smooth di hati. 🔥
          </p>
        </div>
      </section>

      {/* PHOTOS */}
      <section id="fierce" className="photos-section" style={{
        padding: '140px 48px', background: '#0a0a0a',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <p style={{
          fontSize: '11px', letterSpacing: '4px', color: '#f5f5f5',
          marginBottom: '32px', fontWeight: 700, opacity: 0.6,
          display: 'flex', alignItems: 'center', gap: '12px'
        }}>
          <span style={{ width: '24px', height: '1px', background: '#f5f5f5', display: 'inline-block' }} />
          02 / FIERCE
        </p>
        <h2 style={{
          fontSize: 'clamp(40px, 6vw, 80px)', fontWeight: 900,
          lineHeight: 0.95, letterSpacing: '-3px',
          color: '#f5f5f5', marginBottom: '80px'
        }}>
          THREE SIDES<br />OF ME.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', alignItems: 'start' }}>
          {[
            { src: '/fierce-depan.jpg', label: 'DEPAN', mt: '0px', desc: 'The Real Me' },
            { src: '/fierce-kiri.jpg', label: 'KIRI', mt: '60px', desc: 'My Left Side' },
            { src: '/fierce-kanan.jpg', label: 'KANAN', mt: '120px', desc: 'My Right Side' },
          ].map((photo) => (
            <div key={photo.label} className="photo-card"
              style={{ marginTop: photo.mt, position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => {
                gsap.to(e.currentTarget.querySelector('img'), { scale: 1.08, duration: 0.5, ease: 'power2.out' })
                gsap.to(e.currentTarget.querySelector('.photo-overlay'), { opacity: 1, duration: 0.3 })
              }}
              onMouseLeave={e => {
                gsap.to(e.currentTarget.querySelector('img'), { scale: 1, duration: 0.5, ease: 'power2.out' })
                gsap.to(e.currentTarget.querySelector('.photo-overlay'), { opacity: 0, duration: 0.3 })
              }}
            >
              <img src={photo.src} alt={photo.label} style={{
                width: '100%', aspectRatio: '9/16',
                objectFit: 'cover', display: 'block'
              }} />
              <div className="photo-overlay" style={{
                position: 'absolute', inset: 0,
                background: 'rgba(10,10,10,0.6)',
                display: 'flex', flexDirection: 'column',
                justifyContent: 'flex-end', padding: '24px',
                opacity: 0
              }}>
                <p style={{ color: '#f5f5f5', fontSize: '11px', letterSpacing: '3px', fontWeight: 700, marginBottom: '4px' }}>
                  {photo.label}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>{photo.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills-section" style={{
        padding: '140px 48px', background: '#f5f5f5',
        borderBottom: '1px solid rgba(0,0,0,0.08)'
      }}>
        <p style={{
          fontSize: '11px', letterSpacing: '4px', color: '#0a0a0a',
          marginBottom: '32px', fontWeight: 700,
          display: 'flex', alignItems: 'center', gap: '12px'
        }}>
          <span style={{ width: '24px', height: '1px', background: '#0a0a0a', display: 'inline-block' }} />
          03 / SKILLS
        </p>
        <h2 style={{
          fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 900,
          lineHeight: 0.95, letterSpacing: '-3px',
          color: '#0a0a0a', marginBottom: '80px'
        }}>
          WHAT I<br />WORK WITH.
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {skills.map((skill, i) => (
            <div key={i} className="skill-item" style={{
              padding: '28px 0',
              borderBottom: '1px solid rgba(0,0,0,0.08)',
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', gap: '24px',
              cursor: 'default'
            }}
              onMouseEnter={e => gsap.to(e.currentTarget, { x: 12, duration: 0.3, ease: 'power2.out' })}
              onMouseLeave={e => gsap.to(e.currentTarget, { x: 0, duration: 0.3, ease: 'power2.out' })}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <span style={{ fontSize: '13px', color: '#888', fontWeight: 700, width: '32px' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ fontSize: 'clamp(20px, 3vw, 32px)', fontWeight: 900, color: '#0a0a0a', letterSpacing: '-1px' }}>
                  {skill.name}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '120px', height: '2px', background: 'rgba(0,0,0,0.1)', borderRadius: '2px' }}>
                  <div style={{ width: skill.level, height: '100%', background: '#0a0a0a', borderRadius: '2px' }} />
                </div>
                <span style={{ fontSize: '12px', color: '#888', fontWeight: 700, minWidth: '36px' }}>{skill.level}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section" style={{
        padding: '140px 48px 80px', background: '#0a0a0a',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center', position: 'relative', overflow: 'hidden'
      }}>
        <span style={{
          position: 'absolute', left: '50%', top: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(120px, 25vw, 320px)', fontWeight: 900,
          color: 'rgba(255,255,255,0.03)', lineHeight: 1,
          userSelect: 'none', whiteSpace: 'nowrap', letterSpacing: '-10px',
          pointerEvents: 'none'
        }}>TALK</span>

        <p className="contact-text" style={{
          fontSize: '11px', letterSpacing: '4px',
          color: '#f5f5f5', marginBottom: '32px', fontWeight: 700, opacity: 0.5
        }}>04 / CONTACT</p>

        <h2 className="contact-text" style={{
          fontSize: 'clamp(56px, 10vw, 130px)', fontWeight: 900,
          lineHeight: 0.88, letterSpacing: '-4px', marginBottom: '40px',
          color: '#f5f5f5'
        }}>
          LET'S<br />TALK.
        </h2>

        <p className="contact-text" style={{
          fontSize: '16px', color: 'rgba(255,255,255,0.5)',
          marginBottom: '56px', maxWidth: '360px', lineHeight: 1.8
        }}>
          Open for opportunities — khususnya buat yang satu ini. 👀
        </p>

        <div className="contact-text" style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="https://www.tiktok.com/@trribbiani?lang=en" target="_blank" rel="noreferrer"
            onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.05, background: '#f5f5f5', color: '#0a0a0a', duration: 0.3 })}
            onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, background: 'transparent', color: '#f5f5f5', duration: 0.3 })}
            style={{
              padding: '16px 32px', border: '2px solid rgba(255,255,255,0.3)', color: '#f5f5f5',
              textDecoration: 'none', fontWeight: 800, fontSize: '12px',
              letterSpacing: '2px', display: 'inline-block', background: 'transparent'
            }}>TIKTOK ↗</a>
          <a href="https://www.instagram.com/farhanrasyidan_" target="_blank" rel="noreferrer"
            onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.05, background: '#f5f5f5', color: '#0a0a0a', duration: 0.3 })}
            onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, background: 'transparent', color: '#f5f5f5', duration: 0.3 })}
            style={{
              padding: '16px 32px', border: '2px solid rgba(255,255,255,0.3)', color: '#f5f5f5',
              textDecoration: 'none', fontWeight: 800, fontSize: '12px',
              letterSpacing: '2px', display: 'inline-block', background: 'transparent'
            }}>INSTAGRAM ↗</a>
        </div>

        <a href="mailto:mfarhanrasyidan@gmail.com"
          onMouseEnter={e => gsap.to(e.currentTarget, { scale: 1.05, background: '#f5f5f5', color: '#0a0a0a', duration: 0.3 })}
          onMouseLeave={e => gsap.to(e.currentTarget, { scale: 1, background: 'transparent', color: '#f5f5f5', duration: 0.3 })}
          className="contact-text"
          style={{
            padding: '20px 56px', border: '2px solid #f5f5f5', color: '#f5f5f5',
            textDecoration: 'none', fontWeight: 800, fontSize: '13px',
            letterSpacing: '3px', display: 'inline-block', background: 'transparent'
          }}>
          EMAIL GUE →
        </a>

        <div className="contact-text" style={{
          marginTop: '100px', paddingTop: '40px',
          borderTop: '1px solid rgba(255,255,255,0.08)', width: '100%',
          display: 'flex', justifyContent: 'space-between',
          color: 'rgba(255,255,255,0.3)', fontSize: '11px', letterSpacing: '2px'
        }}>
          <span>© 2025 MUHAMMAD FARHAN RASYIDAN</span>
          <span>CRETIVOX CIE S2B5 — ENDURANCE TEST</span>
        </div>
      </section>
    </>
  )
}