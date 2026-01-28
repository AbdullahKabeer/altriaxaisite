'use client';

import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import ServicesHero from '@/components/ServicesHero';
import ServiceList from '@/components/ServiceList';

export default function ServicesPage() {
    return (
        <main>
            <Nav />
            <ServicesHero />
            <ServiceList />
            <CTA />
            <Footer />
        </main>
    );
}
