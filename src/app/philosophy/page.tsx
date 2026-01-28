'use client';

import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';

export default function PhilosophyPage() {
    return (
        <main>
            <Nav />
            <section className="pt-32 pb-16 px-6 lg:px-12 max-w-5xl mx-auto">
                <span className="text-pink-500 font-mono tracking-wider mb-4 block">OUR MANIFESTO</span>
                <h1 className="text-5xl md:text-7xl font-bold mb-12 leading-tight">
                    Strategic dominance through <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">AI precision.</span>
                </h1>

                <div className="space-y-12 text-lg md:text-xl leading-relaxed text-white/80">
                    <p>
                        Marketing has evolved. From the broadcast era of TV and Radio (1.0) to the Search era of Google (2.0) and the Social era of Facebook (3.0), every shift has rewarded the early adopters and punished the laggards.
                    </p>

                    <h2 className="text-3xl font-bold text-white mt-16 mb-4">Welcome to Marketing 4.0</h2>
                    <p>
                        We are now entering the Age of Intelligence. In this era, your brand isn&apos;t just indexed; it&apos;s <strong>understood</strong>. AI models are becoming the primary gatekeepers of information. If ChatGPT, Claude, or Perplexity don't know who you are, you simply don't exist to a growing segment of the market.
                    </p>

                    <p>
                        But technology without psychology is noise. That&apos;s why we blend traditional marketing wisdom—brand equity, emotional connection, and trust—with cutting-edge AI manipulation techniques. We don't just hack algorithms; we engineer reputation.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                        <div className="p-6 border-l-2 border-pink-500 bg-white/5">
                            <h3 className="text-xl font-bold text-white mb-2">The Old Way</h3>
                            <p className="text-white/60">Chasing keywords, buying backlinks, and hoping for a click.</p>
                        </div>
                        <div className="p-6 border-l-2 border-orange-500 bg-white/5">
                            <h3 className="text-xl font-bold text-white mb-2">The Altriax Way</h3>
                            <p className="text-white/60">Optimizing for entities, training models, and guaranteeing an answer.</p>
                        </div>
                    </div>

                    <p>
                        We believe that the future of marketing isn&apos;t just about being seen—it's about being recommended by the most trusted intelligence on the planet.
                    </p>
                </div>
            </section>
            <CTA />
            <Footer />
        </main>
    );
}
