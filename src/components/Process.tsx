'use client';

import Link from "next/link";

export default function Process() {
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
                    <Link href="/contact" className="btn-outline" style={{ borderColor: 'var(--bg)', color: 'var(--bg)' }}>
                        Start the Audit
                    </Link>
                </div>
            </div>
        </section>
    );
}
