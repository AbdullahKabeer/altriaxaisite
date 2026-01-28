'use client';

export default function ServicesSection() {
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
