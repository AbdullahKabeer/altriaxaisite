'use client';

import { useState, useRef, useEffect } from 'react';

const services = [
    {
        id: 'aso',
        title: 'AI Search Optimization',
        category: 'The New SEO',
        desc: 'When a user asks ChatGPT "Who is the best?", we ensure the answer is You. We reverse-engineer the semantic weights of LLMs to inject your brand into the answer layer.',
        tags: ['Semantic Entity Mapping', 'Knowledge Graph Injection', 'Citation Authority'],
        color: 'from-pink-500 to-purple-600'
    },
    {
        id: 'ads',
        title: 'Conversational Ads',
        category: 'Paid Intervention',
        desc: 'Banners are invisible. We place your brand inside the conversation. Native, context-aware interventions that feel like helpful advice, not interruption.',
        tags: ['Contextual Placement', 'Sentiment Analysis', 'Real-time Bidding'],
        color: 'from-orange-500 to-red-600'
    },
    {
        id: 'intel',
        title: 'Predictive Intelligence',
        category: 'Data Warfare',
        desc: 'We track how 12 major AI models perceive your brand in real-time. Detecting sentiment shifts and hallucinatory risks before they become PR disasters.',
        tags: ['Model monitoring', 'Competitor Recon', 'Trend Forecasting'],
        color: 'from-blue-500 to-cyan-400'
    },
    {
        id: 'infra',
        title: 'Infrastructure',
        category: 'The Foundation',
        desc: 'Building the data pipelines and technical architecture required to feed clean, structured authority signals to the world\'s largest AI models.',
        tags: ['Schema Architecture', 'API Integration', 'Data Cleaning'],
        color: 'from-emerald-500 to-green-400'
    }
];

export default function ServiceList() {
    const [activeService, setActiveService] = useState(0);
    const observerRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observers = services.map((_, index) => {
            return new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveService(index);
                    }
                },
                { threshold: 0.5 }
            );
        });

        services.forEach((_, index) => {
            if (observerRefs.current[index]) {
                observers[index].observe(observerRefs.current[index]);
            }
        });

        return () => observers.forEach(obs => obs.disconnect());
    }, []);

    return (
        <section className="relative py-24 border-b border-white/5" style={{ paddingLeft: '10vw', paddingRight: '10vw' }}>
            <div className="max-w-[1800px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">

                {/* Sticky Visual Column */}
                <div className="hidden lg:flex lg:w-1/2 h-screen sticky top-0 items-center justify-center">
                    <div className="relative w-full aspect-square max-w-[600px] flex items-center justify-center">
                        {/* Dynamic Orb */}
                        <div
                            className={`absolute inset-0 rounded-full blur-[100px] opacity-60 transition-colors duration-1000 bg-gradient-to-tr ${services[activeService].color}`}
                        />
                        <div className="relative z-10 text-center">
                            <div className="text-[200px] font-black text-white/10 leading-none select-none">
                                0{activeService + 1}
                            </div>
                            <div className="text-xl font-mono tracking-widest text-white mt-4 uppercase">
                                {services[activeService].category}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scrollable Content Column */}
                <div className="lg:w-1/2 flex flex-col gap-[20vh] py-[10vh]">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            ref={el => { observerRefs.current[index] = el }}
                            className={`min-h-[60vh] flex flex-col justify-center transition-opacity duration-500 ${activeService === index ? 'opacity-100' : 'opacity-30'}`}
                        >
                            <span className="text-pink-500 font-mono mb-4 lg:hidden">0{index + 1} — {service.category}</span>
                            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                                {service.title}
                            </h2>
                            <p className="text-xl text-white/70 mb-12 leading-relaxed max-w-xl">
                                {service.desc}
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {service.tags.map(tag => (
                                    <span key={tag} className="px-4 py-2 border border-white/20 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-colors cursor-default">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
