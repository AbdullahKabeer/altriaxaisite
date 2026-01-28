'use client';

export default function Marquee() {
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
