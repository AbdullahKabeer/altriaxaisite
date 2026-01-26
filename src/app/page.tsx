'use client';

import { useState, useEffect, useRef, FormEvent } from 'react';
import HeroOrb from '@/components/HeroOrb';


// ============================================
// Navigation
// ============================================
function Nav() {
  return (
    <nav className="nav">
      <a href="#" className="logo">ALTRIAX</a>
      <a href="#contact" className="nav-cta">Let&apos;s talk</a>
    </nav>
  );
}

// ============================================
// Hero - Left Column with Background Orb
// ============================================
function Hero() {
  return (
    <section className="hero">
      {/* Sideways text */}
      <div className="hero-side-text">AI-First Marketing — San Francisco</div>

      {/* Large Background Orb - Right Side */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      {/* Large Background Orb - Right Side (3D + CSS Hybrid) */}
      <div className="hero-orb-wrapper absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-[clamp(300px,90vw,600px)] h-[clamp(300px,90vw,600px)] lg:right-0 lg:bottom-[10%] lg:left-auto lg:translate-x-0 lg:w-[clamp(400px,55vw,750px)] lg:h-[clamp(400px,55vw,750px)] pointer-events-none z-0">
        <div className="w-full h-full opacity-20 lg:opacity-100">
          {/* CSS Gradient Sphere (The "Old Orb") */}
          <div className="hero-orb-core rounded-full" />

          {/* 3D Ring with Invisible Occluder (The "New Ring") */}
          <div className="absolute inset-0 z-10">
            <HeroOrb />
          </div>
        </div>
      </div>

      {/* Main Content - Left Column */}
      <div className="hero-content">
        <h1 className="hero-title">
          <span style={{ animationDelay: '0.1s' }}>We make&nbsp;</span>
          <span className="hero-italic" style={{ animationDelay: '0.2s' }}>AI tools&nbsp;</span>
          <span className="hero-outline" style={{ animationDelay: '0.3s' }}>love you.</span>
        </h1>

        <p className="hero-desc">
          When ChatGPT recommends products, we make sure it recommends yours.
          Welcome to marketing for the age of artificial intelligence.
        </p>

        <div className="flex gap-4 flex-wrap">
          <a href="#contact" className="hero-cta" data-hover>
            Start a project
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

        </div>
      </div>
    </section>
  );
}

// ============================================
// Marquee
// ============================================
function MarqueeSection() {
  const items = [
    { text: 'AI-First Approach' },
    { text: 'Results Driven' },
    { text: 'Future Proof' },
    { text: 'Bold Strategy' },
    { text: 'Market Domination' },
  ];

  return (
    <section className="marquee-section">
      {/* Row 1: Filled, Tilted */}
      <div className="marquee-row" style={{ transform: 'rotate(-2deg) scale(1.05)', zIndex: 1 }}>
        <div className="marquee-track">
          {[...items, ...items, ...items].map((item, i) => (
            <div key={i} className="marquee-item">
              <span className="marquee-text">{item.text}</span>
              <span className="marquee-separator">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Outline, Tilted Opposite */}
      <div className="marquee-row" style={{ transform: 'rotate(2deg) scale(1.05)', marginTop: '-2rem', zIndex: 0 }}>
        <div className="marquee-track track-reverse">
          {[...items, ...items, ...items].map((item, i) => (
            <div key={i} className="marquee-item">
              <span className="marquee-text outline-text">{item.text}</span>
              <span className="marquee-separator">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// Stats
// ============================================
function Stats() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => e.isIntersecting && e.target.classList.add('visible'),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section">
      <div className="stats-container" ref={ref}>
        <div className="stat-item stat-left">
          <div className="stat-number">73%</div>
          <div className="stat-label">
            Businesses start their<br />search with AI.
          </div>
        </div>

        <div className="stat-item stat-center">
          <div className="stat-number">2.1B</div>
          <div className="stat-label">
            Revenue influenced by<br />AI recommendations.
          </div>
        </div>

        <div className="stat-item stat-right">
          <div className="stat-number">847%</div>
          <div className="stat-label">
            Average ROI for<br />early adopters.
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Philosophy - New Section
// ============================================
function Philosophy() {
  return (
    <section className="philosophy-section">
      <div className="philosophy-container">
        <p className="philosophy-label">Our Philosophy</p>
        <h2 className="philosophy-heading">
          We don&apos;t just<br />
          <span className="highlight-text">optimize.</span>
        </h2>
        <h2 className="philosophy-heading right-align">
          We <span className="outline-text-dark">dominate.</span>
        </h2>
        <div className="philosophy-content">
          <p>
            The old SEO is dead. Keywords are irrelevant.
            In the age of LLMs, your brand isn&apos;t indexed—it&apos;s understood.
            We architect your digital footprint so that when AI thinks of your industry,
            it thinks of <strong>you</strong> first.
          </p>
          <p>
            No hold bars. No best practices. Just raw, unadulterated visibility.
          </p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Services - Split Screen
// ============================================
function Services() {
  const services = [
    {
      num: '01',
      title: 'Search Domination',
      desc: 'We manipulate the probabilistic nature of LLMs to ensure your brand is the statistical inevitability when users ask for solutions.',
      tags: ['LLM Optimization', 'Brand Authority', 'Semantic Mapping'],
      visual: 'orb'
    },
    {
      num: '02',
      title: 'Conversational Ads',
      desc: 'Interruptive ads are dead. We inject your narrative into the dialogue, making your brand a welcome participant rather than an annoyance.',
      tags: ['Contextual AI', 'Native Integration', 'Dialogue Flow'],
      visual: 'wave'
    },
    {
      num: '03',
      title: 'Predictive Intelligence',
      desc: 'Don\'t guess. Know. We track, analyze, and predict how AI models perceive you in real-time, giving you the edge before competitors wake up.',
      tags: ['Sentiment Analysis', 'Token Tracking', 'Comp Intel'],
      visual: 'grid'
    }
  ];

  return (
    <section className="services-section" id="services">
      {services.map((s, i) => (
        <div key={i} className="service-sticky-item">
          <div className="service-sticky-content">
            <div className="service-header-row">
              <span className="service-num">{s.num}</span>
              <h2 className="service-title-large">{s.title}</h2>
            </div>
            <div className="service-details">
              <p className="service-desc-large">{s.desc}</p>
              <div className="service-tags">
                {s.tags.map((tag, t) => (
                  <span key={t} className="service-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Animated Visuals */}
          <div className="service-visual-container">
            {s.visual === 'orb' && <div className="service-orb"></div>}

            {s.visual === 'wave' && (
              <div className="service-wave">
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
                <div className="wave-bar"></div>
              </div>
            )}

            {s.visual === 'grid' && (
              <div className="service-grid-visual">
                <div className="grid-line horizontal"></div>
                <div className="grid-line vertical"></div>
                <div className="grid-node"></div>
              </div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

// ============================================
// Process - Horizontal Scroll
// ============================================
// ============================================
// Process - Cards
// ============================================
function Process() {
  const steps = [
    { num: '01', title: 'Audit', desc: 'Deep dive into 12+ LLMs.' },
    { num: '02', title: 'Plan', desc: 'Strategy not tactics.' },
    { num: '03', title: 'Build', desc: 'Content that ranks.' },
    { num: '04', title: 'Own', desc: 'Total dominance.' }
  ];

  return (
    <section className="process-section no-scroll-bar" id="process">
      <div className="process-container">
        {steps.map((step, i) => (
          <div key={i} className="process-step-item">
            <div className="process-step-num">{step.num}</div>
            <div className="process-step-line"></div>
            <h3 className="process-step-title">{step.title}</h3>
            <p className="process-step-desc">{step.desc}</p>
          </div>
        ))}
        <div style={{ gridColumn: '1 / -1', marginTop: '2rem' }}>
          <a href="#contact" className="btn-outline" style={{ borderColor: 'var(--bg)', color: 'var(--bg)' }}>
            Start the Audit
          </a>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Testimonials - Editorial
// ============================================
function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonial-editorial">
        <div className="quote-mark">“</div>
        <h3 className="editorial-quote">
          Within 90 days, we were the <span className="highlight-text">#1 recommendation</span> on ChatGPT.
          Alles else is noise.
        </h3>
        <div className="editorial-author">
          — Sarah Chen, CMO at TechScale
        </div>
      </div>
    </section>
  );
}

// ============================================
// CTA
// ============================================
// ============================================
// CTA
// ============================================
function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-bg-orb"></div>
      <div className="cta-content">
        <h2 className="cta-massive">
          BE<br />
          SEEN.
        </h2>
        <a href="#contact" className="cta-btn-large">
          Start the Audit
        </a>
      </div>
    </section>
  );
}

// ============================================
// Contact
// ============================================
function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', company: '', budget: '', message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (res.ok) {
        setSuccess(true);
        setForm({ firstName: '', lastName: '', email: '', company: '', budget: '', message: '' });
      }
    } catch {
      alert('Something went wrong');
    }
    setLoading(false);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-grid">
          <div className="contact-left">
            <h2>Let&apos;s build something great.</h2>
            <p>Ready to transform how AI sees your brand? Drop us a line and let&apos;s start a conversation.</p>
            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon">📧</div>
                <div className="contact-info-text">
                  <span>Email</span>
                  <strong>hello@altriax.com</strong>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-info-icon">📍</div>
                <div className="contact-info-text">
                  <span>Location</span>
                  <strong>San Francisco, CA</strong>
                </div>
              </div>
            </div>
          </div>

          <div>
            {success ? (
              <div className="form-success">
                <h4>Thanks! 🎉</h4>
                <p>We&apos;ll be in touch within 24 hours with your personalized AI visibility report.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input className="form-input" placeholder="John" required
                      value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input className="form-input" placeholder="Doe" required
                      value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Work Email</label>
                  <input className="form-input" type="email" placeholder="john@company.com" required
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input className="form-input" placeholder="Acme Inc." required
                    value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Budget</label>
                  <select className="form-select" required value={form.budget}
                    onChange={e => setForm({ ...form, budget: e.target.value })}>
                    <option value="">Select</option>
                    <option value="10k-25k">$10k - $25k</option>
                    <option value="25k-50k">$25k - $50k</option>
                    <option value="50k-100k">$50k - $100k</option>
                    <option value="100k+">$100k+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Tell us about your project..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <button className="form-submit" type="submit" disabled={loading} data-hover>
                  {loading ? <><span className="spinner"></span> Sending...</> : <>Send message →</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// Footer
// ============================================
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">ALTRIAX</div>
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><a href="#">AI Search Optimization</a></li>
                <li><a href="#">Conversational Ads</a></li>
                <li><a href="#">AI Analytics</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Altriax. All rights reserved.</span>
          <div className="footer-social">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// Main
// ============================================
export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main>
        <Nav />
        <Hero />
        <MarqueeSection />
        <Stats />
        <Philosophy />
        <Services />
        <Process />
        <Testimonials />
        <CTA />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
