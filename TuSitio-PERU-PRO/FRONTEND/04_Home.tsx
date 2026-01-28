/**
 * FRONTEND - src/app/page.tsx
 * 
 * HOME profesional y empresarial
 * Diseño limpio, moderno, orientado a conversiones
 * SEO optimizado
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';

export const metadata: Metadata = {
  title: 'Desarrollo Web Profesional | TU SITIO PERU - Desde S/. 300',
  description: 'Soluciones web empresariales para tu negocio. Desarrollo web, hosting confiable y posicionamiento SEO. Confía en profesionales.',
  openGraph: {
    title: 'Desarrollo Web Profesional | TU SITIO PERU',
    description: 'Soluciones web empresariales para que tu negocio crezca',
    url: 'https://tusitioperu.com',
    type: 'website',
  },
};

export default function Home() {
  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Tu Negocio
            <span className="text-blue-600 block">Merece una Web Profesional</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Diseñamos y desarrollamos soluciones web empresariales que generan resultados. 
            Hosting rápido, seguridad garantizada y soporte 24/7.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="https://wa.me/51906547256?text=Hola,%20necesito%20una%20página%20web"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              Solicitar Cotización
            </a>
            <Link
              href="/servicios"
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              Ver Servicios
            </Link>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-8 max-w-md mx-auto mb-12">
            {[
              { number: '500+', label: 'Proyectos' },
              { number: '95%', label: 'Satisfacción' },
              { number: '8+', label: 'Años Exp.' },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-4xl font-bold text-blue-600">{stat.number}</div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-xl text-gray-600">
              Soluciones web completas para tu empresa
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '🌐', title: 'Desarrollo Web', desc: 'Webs personalizadas y profesionales' },
              { icon: '🛒', title: 'E-commerce', desc: 'Tiendas online completas' },
              { icon: '🖥️', title: 'Hosting', desc: 'Infraestructura rápida y segura' },
              { icon: '🔍', title: 'SEO', desc: 'Posicionamiento en Google' },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestro Proceso
            </h2>
            <p className="text-xl text-gray-600">
              Metodología probada para entregar excelencia
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Consultoría', desc: 'Entendemos tu negocio y objetivos' },
              { num: '02', title: 'Propuesta', desc: 'Plan personalizado y presupuesto' },
              { num: '03', title: 'Desarrollo', desc: 'Construcción profesional de tu web' },
              { num: '04', title: 'Lanzamiento', desc: 'Publicación y soporte inicial' },
            ].map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-lg border border-gray-200 text-center hover:border-blue-600 transition-colors"
              >
                <div className="text-4xl font-bold text-blue-600 mb-4">{step.num}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTAFOLIO PREVIEW */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestro Portafolio
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Proyectos que han transformado negocios
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200 hover:border-blue-600 transition-colors">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-6xl">
                  🖼️
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Proyecto {idx}</h3>
                  <p className="text-gray-600">Solución web empresarial profesional</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/portafolio"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors inline-block"
            >
              Ver Todo el Portafolio
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-6 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para llevar tu negocio al siguiente nivel?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Contáctanos hoy y obtén una consultoría gratis para tu proyecto web
          </p>
          <a
            href="https://wa.me/51906547256?text=Hola,%20necesito%20una%20página%20web"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors inline-block"
          >
            Contactar Ahora
          </a>
        </div>
      </section>

      {/* WHATSAPP FLOTANTE */}
      <a
        href="https://wa.me/51906547256?text=Hola,%20necesito%20una%20página%20web"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-2xl shadow-lg hover:bg-green-600 hover:scale-110 transition-all"
        title="Chatea con nosotros en WhatsApp"
      >
        💬
      </a>
    </div>
  );
}
