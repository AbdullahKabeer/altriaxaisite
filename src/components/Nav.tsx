'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Nav() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <nav className="nav">
            <Link href="/" className="logo">ALTRIAX</Link>
            <div className="nav-links loading-stagger-2">
                <Link href="/services" className={`nav-link ${pathname === '/services' ? 'active' : ''}`}>Services</Link>
                <Link href="/philosophy" className={`nav-link ${pathname === '/philosophy' ? 'active' : ''}`}>Philosophy</Link>
                <Link href="/contact" className={`nav-link ${pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
            </div>

            <div className="flex items-center gap-4">
                {/* Theme Toggle */}
                <button
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                    aria-label="Toggle Theme"
                >
                    {mounted && theme === 'light' ? '🌙' : '☀️'}
                </button>
                <Link href="/contact" className="nav-cta loading-stagger-3">Let&apos;s talk</Link>
            </div>
        </nav>
    );
}
