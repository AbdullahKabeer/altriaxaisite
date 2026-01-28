'use client';

import HeroOrb from './HeroOrb';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="hero">
            {/* Sideways text */}
            <div className="hero-side-text">AI-First Marketing — San Francisco</div>

            {/* Large Background Orb - Right Side */}
            <div className="hero-orb-wrapper absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-[clamp(300px,90vw,600px)] h-[clamp(300px,90vw,600px)] lg:right-0 lg:bottom-[10%] lg:left-auto lg:translate-x-0 lg:w-[clamp(400px,55vw,750px)] lg:h-[clamp(400px,55vw,750px)] pointer-events-none z-0">
                <div className="w-full h-full opacity-20 lg:opacity-100">
                    {/* CSS Gradient Sphere */}
                    <div className="hero-orb-core rounded-full" />

                    {/* 3D Ring with Invisible Occluder */}
                    <div className="absolute inset-0 z-10">
                        <HeroOrb />
                    </div>
                </div>
            </div>

            {/* Main Content - Left Column */}
            <div className="hero-content" style={{ paddingTop: '180px' }}>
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
                    <Link href="/contact" className="hero-cta" data-hover>
                        Start a project
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
