'use client';

import { useRef, useEffect } from 'react';

export default function Stats() {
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
