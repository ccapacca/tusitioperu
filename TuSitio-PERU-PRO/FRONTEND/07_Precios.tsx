/**
 * FRONTEND - src/app/precios/page.tsx
 */

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Precios | TU SITIO PERU - Planes Profesionales',
  description: 'Planes web profesionales desde S/. 300. Hosting, soporte y SEO incluido.',
};

export default function Precios() {
  const planes = [
    {
      nombre: 'Básico',
      precio: 300,
      features: ['5 secciones', 'Contacto', 'Responsive', 'SEO básico'],
    },
    {
      nombre: 'Profesional',
      precio: 700,
      popular: true,
      features: ['Secciones ilimitadas', 'Blog', 'SEO avanzado', 'Analítica', 'Soporte prioritario'],
    },
    {
      nombre: 'Empresarial',
      precio: 1500,
      features: ['E-commerce', 'Pasarela pago', 'Multi-idioma', 'API', 'Soporte 24/7'],
    },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">Planes y Precios</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16">
          Elige el plan perfecto para tu negocio
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {planes.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-8 border-2 transition-all ${
                plan.popular
                  ? 'bg-blue-50 border-blue-600 shadow-lg scale-105'
                  : 'bg-white border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="text-blue-600 text-sm font-bold mb-4">★ MÁS POPULAR</div>
              )}
              <h3 className="text-3xl font-bold text-gray-900 mb-4">{plan.nombre}</h3>
              <div className="text-4xl font-bold text-blue-600 mb-2">S/. {plan.precio}</div>
              <p className="text-gray-600 mb-8">Configuración única</p>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center text-gray-700">
                    <span className="text-blue-600 mr-3 font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/contacto"
                className={`block w-full text-center py-3 rounded-lg font-bold transition-colors ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'border border-blue-600 text-blue-600 hover:bg-blue-50'
                }`}
              >
                Contratar
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
