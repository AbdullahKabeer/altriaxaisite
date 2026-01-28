'use client';

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-logo">ALTRIAX</div>
                    <div className="footer-links-grid">
                        <div className="footer-col">
                            <h4>Services</h4>
                            <ul>
                                <li><Link href="/services#search">AI Search Optimization</Link></li>
                                <li><Link href="/services#ads">Conversational Ads</Link></li>
                                <li><Link href="/services#analytics">AI Analytics</Link></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>Company</h4>
                            <ul>
                                <li><Link href="/philosophy">Philosophy</Link></li>
                                <li><Link href="/contact">Careers</Link></li>
                                <li><Link href="/contact">Blog</Link></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>Connect</h4>
                            <ul>
                                <li><a href="#">Twitter</a></li>
                                <li><a href="#">LinkedIn</a></li>
                                <li><a href="#">Instagram</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 Altriax. All rights reserved.</span>
                    <div className="footer-social">
                        <a href="#" aria-label="Twitter">𝕏</a>
                        <a href="#" aria-label="LinkedIn">in</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
