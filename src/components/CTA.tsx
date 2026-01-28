'use client';

import Link from "next/link";

export default function CTA() {
    return (
        <section className="cta-section">
            <div className="cta-bg-orb"></div>
            <div className="cta-content">
                <h2 className="cta-massive">
                    BE<br />
                    SEEN.
                </h2>
                <Link href="/contact" className="cta-btn-large">
                    Start the Audit
                </Link>
            </div>
        </section>
    );
}
