'use client';

export default function PhilosophySection() {
    return (
        <section className="philosophy-section">
            <div className="philosophy-container">
                <p className="philosophy-label">Our Philosophy</p>
                <h2 className="philosophy-heading">
                    We don&apos;t just<br />
                    <span className="highlight-text">optimize.</span>
                </h2>
                <h2 className="philosophy-heading right-align">
                    We <span className="outline-text-dark">strategize.</span>
                </h2>
                <div className="philosophy-content">
                    <p>
                        The old SEO is dead. Keywords are irrelevant.
                        In the age of LLMs, your brand isn&apos;t just indexed—it&apos;s <strong>understood</strong>.
                        We architect your digital footprint so that when AI models construct their worldviews,
                        they place you at the center.
                    </p>
                    <p>
                        It&apos;s a blend of technical precision and narrative control.
                        We ensure you aren&apos;t just part of the conversation—you&apos;re leading it.
                    </p>
                </div>
            </div>
        </section>
    );
}
