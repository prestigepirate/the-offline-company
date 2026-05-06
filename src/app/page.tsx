'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

// Generate stars on client side
const generateStars = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 1 + Math.random() * 2,
    delay: Math.random() * 5,
    duration: 2 + Math.random() * 4,
  }));

// ── Portfolio Data ──────────────────────────────────────────────

const PROJECTS = [
  {
    icon: '📊',
    title: 'Restaurant Chain Dashboard',
    desc: 'Real-time inventory and operations dashboard spanning 40+ locations. Live data sync, predictive restocking alerts, role-based access.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSocket'],
  },
  {
    icon: '🚀',
    title: 'SaaS Analytics Platform',
    desc: 'Landing page, waitlist, and analytics suite for a B2B SaaS launch. Converted 12% of visitors to signups in the first week.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind'],
  },
  {
    icon: '🏭',
    title: 'Logistics CRM System',
    desc: 'Internal CRM for a 200-employee logistics firm. Dispatch tracking, client portals, automated reporting — replacing 4 legacy tools.',
    tags: ['React', 'Three.js', 'Node.js', 'Redis'],
  },
];

const STEPS = [
  { num: '01', title: 'You Send the Vision', desc: 'A message, a doc, a voice note. I extract what matters.' },
  { num: '02', title: 'AI + Code Collide', desc: 'I build with cutting-edge AI tooling — speed without sacrifice.' },
  { num: '03', title: 'Product Ships in Days', desc: 'Not months. Working software, deployed, in your hands.' },
];

const STACK = ['React', 'Next.js', 'Three.js', 'TypeScript', 'Node.js', 'Tailwind', 'PostgreSQL', 'Redis'];

// ── Main Component ──────────────────────────────────────────────

export default function Home() {
  const splashRef = useRef<HTMLDivElement>(null);
  const [stars, setStars] = useState<ReturnType<typeof generateStars>>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setStars(generateStars(50));
  }, []);

  // Scroll-driven breakdown
  const handleScroll = useCallback(() => {
    const el = splashRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const h = rect.height;
    // 0 = splash fully visible, 1 = splash fully scrolled past
    const raw = -rect.top / h;
    setScrollProgress(Math.max(0, Math.min(1, raw)));
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(handleScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [handleScroll]);

  // ── Derived animation values ──────────────────────────────────

  const p = scrollProgress;

  // RGB channel split — grows with progress
  const channelSplit = p * 120; // px displacement at max

  // Logo shatter — horizontal slices displace
  const logoOpacity = 1 - Math.max(0, (p - 0.5) * 2.5);
  const logoShatterY = p > 0.5 ? (p - 0.5) * 80 : 0;

  // Stars — flare then die
  const starOpacity = p < 0.3 ? 1 + p * 1.5 : Math.max(0, 1 - (p - 0.3) * 2);
  const starScale = p < 0.3 ? 1 + p * 2 : 1;

  // Tagline fade
  const taglineOpacity = 1 - Math.max(0, (p - 0.2) * 2);

  // Scanline compression — the CRT death
  const scanlineScaleY = p > 0.6 ? 1 - (p - 0.6) * 2.5 : 1;
  const scanlineOpacity = p > 0.7 ? 1 - (p - 0.7) * 3 : 1;

  // Static burst at peak destruction
  const staticOpacity = p > 0.5 && p < 0.85 ? Math.sin((p - 0.5) * 30) * 0.5 + 0.5 : 0;

  // Portfolio fade-in
  const portfolioOpacity = p > 0.6 ? (p - 0.6) * 2.5 : 0;
  const portfolioTranslateY = p > 0.6 ? (1 - (p - 0.6) * 2.5) * 60 : 60;

  const splashOpacity = 1 - Math.max(0, (p - 0.75) * 4);

  // ── Render ────────────────────────────────────────────────────

  return (
    <div className="relative bg-black">
      {/* ═══════════════ SPLASH SECTION ═══════════════ */}
      <div
        ref={splashRef}
        className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
        style={{ opacity: splashOpacity }}
      >
        {/* CRT Scanlines — compress on scroll */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 2px)',
            transform: `scaleY(${scanlineScaleY})`,
            opacity: scanlineOpacity,
            transformOrigin: 'center',
          }}
        />

        {/* Film grain — intensifies */}
        <div
          className="absolute inset-0 pointer-events-none film-grain"
          style={{ opacity: 0.12 + p * 0.25 }}
        />

        {/* RGB glitch overlay — wild at peak */}
        <div
          className="absolute inset-0 pointer-events-none rgb-glitch"
          style={{ opacity: 0.05 + p * 0.15 }}
        />

        {/* Static burst overlay */}
        <div
          className="absolute inset-0 pointer-events-none bg-white mix-blend-difference"
          style={{ opacity: staticOpacity * 0.3 }}
        />

        {/* Stars layer */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ opacity: starOpacity }}
        >
          {stars.map((star) => (
            <div
              key={star.id}
              className="absolute bg-white rounded-full star-twinkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: `${star.size * starScale}px`,
                height: `${star.size * starScale}px`,
                animationDelay: `${star.delay}s`,
                animationDuration: `${star.duration}s`,
              }}
            />
          ))}
        </div>

        {/* Logo with RGB channel split + shatter */}
        <div className="relative" style={{ opacity: logoOpacity }}>
          {/* Red channel */}
          <img
            src="/logo.png"
            alt=""
            aria-hidden
            className="max-w-[80%] md:max-w-[60%] h-auto mx-auto absolute inset-0 mix-blend-screen"
            style={{
              transform: `translateX(${-channelSplit}px) translateY(${-logoShatterY * 0.5}px)`,
              filter: 'brightness(1) sepia(1) hue-rotate(-30deg) saturate(2)',
              opacity: 0.6,
            }}
          />
          {/* Cyan channel */}
          <img
            src="/logo.png"
            alt=""
            aria-hidden
            className="max-w-[80%] md:max-w-[60%] h-auto mx-auto absolute inset-0 mix-blend-screen"
            style={{
              transform: `translateX(${channelSplit}px) translateY(${logoShatterY * 0.3}px)`,
              filter: 'brightness(1) sepia(1) hue-rotate(160deg) saturate(2)',
              opacity: 0.6,
            }}
          />
          {/* Main logo */}
          <img
            src="/logo.png"
            alt="THE OFFLINE COMPANY"
            className="max-w-[80%] md:max-w-[60%] h-auto glitch-logo relative z-10"
            data-text="COMPANY."
          />
        </div>

        {/* Tagline */}
        <p
          className="mt-8 text-sm tracking-[0.3em] transition-opacity duration-300"
          style={{
            color: 'rgba(255,255,255,0.4)',
            textShadow: '0 0 10px rgba(255,255,255,0.2)',
            opacity: taglineOpacity,
          }}
        >
          A SYNCINGSHIPS PROJECT
        </p>

        {/* Scroll-down indicator */}
        <div
          className="absolute bottom-8 flex flex-col items-center gap-2"
          style={{ opacity: 1 - p * 2 }}
        >
          <span className="text-xs tracking-[0.4em] uppercase" style={{ color: 'rgba(255,255,255,0.25)' }}>
            Scroll
          </span>
          <div className="scroll-arrow" />
        </div>
      </div>

      {/* ═══════════════ PORTFOLIO BELOW ═══════════════ */}
      <div
        className="relative z-20"
        style={{
          opacity: portfolioOpacity,
          transform: `translateY(${portfolioTranslateY}px)`,
          transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}
      >
        <div className="max-w-4xl mx-auto px-6 pb-24">

          {/* ── HOW IT WORKS ─────────────────────────── */}
          <section className="pt-24 pb-20">
            <h2 className="text-center glitch-subtle mb-4" data-text="HOW IT WORKS">
              <span className="text-xs tracking-[0.6em] uppercase block" style={{ color: 'var(--neon-green)' }}>
                HOW IT WORKS
              </span>
            </h2>
            <p className="text-center text-lg mb-16 mx-auto max-w-xl" style={{ color: 'rgba(255,255,255,0.5)' }}>
              AI-accelerated development. Products ship in days, not months.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STEPS.map((step) => (
                <div key={step.num} className="portfolio-card text-center">
                  <div
                    className="text-4xl font-bold mb-4"
                    style={{
                      fontFamily: 'var(--font-display), monospace',
                      color: 'var(--neon-cyan)',
                      textShadow: '0 0 15px rgba(0,255,255,0.3)',
                    }}
                  >
                    {step.num}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── PROJECTS ─────────────────────────────── */}
          <section className="pb-20">
            <h2 className="text-center glitch-subtle mb-4" data-text="THE WORK">
              <span className="text-xs tracking-[0.6em] uppercase block" style={{ color: 'var(--neon-green)' }}>
                THE WORK
              </span>
            </h2>
            <p className="text-center mb-16 mx-auto max-w-xl" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Selected projects. Real results.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECTS.map((proj) => (
                <div key={proj.title} className="portfolio-card">
                  {/* Placeholder visual */}
                  <div
                    className="w-full h-40 rounded-lg mb-4 flex items-center justify-center text-4xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0,255,65,0.05), rgba(0,255,255,0.05))',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    {proj.icon}
                  </div>
                  <h3 className="text-white font-bold mb-2">{proj.title}</h3>
                  <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {proj.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: 'rgba(255,255,255,0.6)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── TECH STACK ───────────────────────────── */}
          <section className="pb-20">
            <h2 className="text-center glitch-subtle mb-4" data-text="THE STACK">
              <span className="text-xs tracking-[0.6em] uppercase block" style={{ color: 'var(--neon-green)' }}>
                THE STACK
              </span>
            </h2>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {STACK.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 text-sm font-mono rounded"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.7)',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--neon-green)';
                    e.currentTarget.style.boxShadow = '0 0 15px rgba(0,255,65,0.15)';
                    e.currentTarget.style.color = 'var(--neon-green)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* ── CONTACT ──────────────────────────────── */}
          <section className="text-center">
            <h2 className="text-center glitch-subtle mb-4" data-text="CONTACT">
              <span className="text-xs tracking-[0.6em] uppercase block" style={{ color: 'var(--neon-green)' }}>
                CONTACT
              </span>
            </h2>
            <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Ready to build?
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Telegram */}
              <a
                href="https://t.me/Prestigepirate"
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-button px-6 py-3 text-sm uppercase tracking-[0.2em]"
                style={{
                  border: '1px solid rgba(0,255,65,0.3)',
                  color: 'var(--neon-green)',
                  fontFamily: 'monospace',
                }}
              >
                Telegram
              </a>
              {/* Email */}
              <a
                href="mailto:voyagetcg@icloud.com"
                className="cyber-button px-6 py-3 text-sm uppercase tracking-[0.2em]"
                style={{
                  border: '1px solid rgba(0,255,255,0.3)',
                  color: 'var(--neon-cyan)',
                  fontFamily: 'monospace',
                }}
              >
                Email
              </a>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
