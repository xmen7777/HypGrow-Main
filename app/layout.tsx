import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HypGrow LLC - Turn Google Searches Into HNI Clients',
  description: 'Leading client acquisition system for financial advisors. We deliver 98+ pre-vetted HNI leads monthly with guaranteed results. Done-for-you Google Ads, funnels, and CRM integration.',
  keywords: 'financial advisor leads, HNI client acquisition, financial advisor marketing, wealth management leads, done-for-you marketing, Google Ads for advisors',
  authors: [{ name: 'HypGrow LLC' }],
  creator: 'HypGrow LLC',
  publisher: 'HypGrow LLC',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://main.hypgrow.com',
    siteName: 'HypGrow LLC',
    title: 'HypGrow LLC - Turn Google Searches Into HNI Clients',
    description: 'Leading client acquisition system for financial advisors. We deliver 98+ pre-vetted HNI leads monthly with guaranteed results.',
    images: [
      {
        url: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/pNXiBZPiXX9NoKUu2HQz/media/6872663cf78960806d5b20e4.png',
        width: 1200,
        height: 630,
        alt: 'HypGrow LLC - Financial Advisor Lead Generation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HypGrow LLC - Turn Google Searches Into HNI Clients',
    description: 'Leading client acquisition system for financial advisors. We deliver 98+ pre-vetted HNI leads monthly with guaranteed results.',
    images: ['https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/pNXiBZPiXX9NoKUu2HQz/media/6872663cf78960806d5b20e4.png'],
  },
  alternates: {
    canonical: 'https://main.hypgrow.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1A73E8" />
      </head>
      <body className={inter.className}>
        {children}
        
        {/* Structured Data */}
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "HypGrow LLC",
              "url": "https://main.hypgrow.com",
              "logo": "https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/pNXiBZPiXX9NoKUu2HQz/media/6872663cf78960806d5b20e4.png",
              "description": "Leading client acquisition system for financial advisors. We deliver 98+ pre-vetted HNI leads monthly with guaranteed results.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "30 N Gould St Ste R",
                "addressLocality": "Sheridan",
                "addressRegion": "WY",
                "postalCode": "82801",
                "addressCountry": "US"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-332-244-2025",
                "contactType": "customer service",
                "email": "hello@hypgrow.com"
              },
              "sameAs": [
                "https://main.hypgrow.com"
              ],
              "founder": {
                "@type": "Person",
                "name": "Emmanuel Abishai"
              },
              "areaServed": "US",
              "serviceType": "Financial Advisor Lead Generation"
            })
          }}
        />
      </body>
    </html>
  );
}