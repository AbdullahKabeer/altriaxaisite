'use client';

import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';

export default function ContactPage() {
    return (
        <main>
            <Nav />
            <div className="pt-24">
                <ContactSection />
            </div>
            <Footer />
        </main>
    );
}
