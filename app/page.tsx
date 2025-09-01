import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProblemStatement from '@/components/ProblemStatement';
import ValueProposition from '@/components/ValueProposition';
import TrustSection from '@/components/TrustSection';
import MiniPlansTeaser from '@/components/MiniPlansTeaser';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'HypGrow LLC - Turn Google Searches Into HNI Clients | Financial Advisor Lead Generation',
  description: 'Get 98+ pre-vetted HNI leads monthly with our proven client acquisition system. Done-for-you Google Ads, funnels, and CRM for financial advisors. Guaranteed results.',
  keywords: 'financial advisor leads, HNI clients, wealth management marketing, financial advisor marketing, Google Ads for advisors, client acquisition system',
  openGraph: {
    title: 'HypGrow LLC - Turn Google Searches Into HNI Clients',
    description: 'Get 98+ pre-vetted HNI leads monthly with our proven client acquisition system. Done-for-you Google Ads, funnels, and CRM for financial advisors.',
    url: 'https://main.hypgrow.com',
  },
  alternates: {
    canonical: 'https://main.hypgrow.com',
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Script
        id="home-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Financial Advisor Lead Generation",
            "provider": {
              "@type": "Organization",
              "name": "HypGrow LLC"
            },
            "description": "Done-for-you client acquisition system for financial advisors. We deliver 98+ pre-vetted HNI leads monthly with guaranteed results.",
            "areaServed": "United States",
            "serviceType": "Lead Generation",
            "audience": {
              "@type": "Audience",
              "audienceType": "Financial Advisors"
            }
          })
        }}
      />
      <Navigation />
      <Hero />
      <ProblemStatement />
      <ValueProposition />
      <TrustSection />
      <MiniPlansTeaser />
      <FinalCTA />
      <Footer />
    </div>
  );
}