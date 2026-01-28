/**
 * FRONTEND - src/app/layout.tsx
 * 
 * Layout principal con SEO profesional
 * Diseño empresarial limpio y moderno
 */

import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'TU SITIO PERU | Agencia Web Profesional - Desarrollo, Hosting y Soporte',
  description: 'Agencia de desarrollo web empresarial en Perú. Soluciones web profesionales, hosting confiable y soporte técnico 24/7. Posiciona tu negocio en Google.',
  keywords: ['desarrollo web perú', 'agencia web', 'diseño web empresarial', 'hosting perú', 'posicionamiento seo'],
  authors: [{ name: 'TU SITIO PERU' }],
  creator: 'TU SITIO PERU',
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: 'https://tusitioperu.com',
    siteName: 'TU SITIO PERU',
    title: 'Agencia Web Profesional | TU SITIO PERU',
    description: 'Desarrollo web empresarial, hosting y posicionamiento SEO',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TU SITIO PERU - Agencia Web Profesional',
    description: 'Soluciones web empresariales para tu negocio',
  },
  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        
        {/* JSON-LD Schema para Google */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            'name': 'TU SITIO PERU',
            'image': 'https://tusitioperu.com/logo.png',
            'description': 'Agencia de desarrollo web profesional',
            'url': 'https://tusitioperu.com',
            'telephone': '+51906547256',
            'email': 'gccapacca@jf.com.pe',
            'address': {
              '@type': 'PostalAddress',
              'addressCountry': 'PE',
              'addressLocality': 'Lima'
            },
            'sameAs': ['https://facebook.com', 'https://instagram.com', 'https://linkedin.com']
          })}
        </script>

        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-XXXXXXXXXX');`,
        }} />
      </head>
      <body className="bg-white text-gray-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
