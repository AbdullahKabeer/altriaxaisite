'use client';

import { useState, FormEvent } from 'react';

export default function ContactSection() {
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
