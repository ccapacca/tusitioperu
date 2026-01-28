/**
 * FRONTEND - src/app/servicios/page.tsx
 */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios Web | TU SITIO PERU',
  description: 'Servicios de desarrollo web, hosting, SEO y soporte técnico 24/7',
};

export default function Servicios() {
  const servicios = [
    {
      title: 'Desarrollo Web',
      price: 'Desde S/. 300',
      features: ['Diseño personalizado', 'Responsive', 'SEO básico', 'Mantenimiento 3 meses'],
    },
    {
      title: 'E-commerce',
      price: 'Desde S/. 500',
      features: ['Tienda completa', 'Pasarela de pago', 'Gestión de productos', 'Reportes'],
    },
    {
      title: 'Hosting',
      price: 'Desde S/. 99',
      features: ['Servidor rápido', 'SSL gratis', 'Backups automáticos', 'Soporte 24/7'],
    },
    {
      title: 'Soporte Técnico',
      price: 'Flexible',
      features: ['Mantenimiento mensual', 'Actualizaciones', 'Monitoreo', 'Respuesta rápida'],
    },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">Nuestros Servicios</h1>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {servicios.map((servicio, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{servicio.title}</h3>
              <div className="text-2xl font-bold text-blue-600 mb-6">{servicio.price}</div>
              <ul className="space-y-3">
                {servicio.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center text-gray-700">
                    <span className="text-blue-600 mr-3 font-bold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-blue-600 text-white p-12 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-6">¿Necesitas un servicio personalizado?</h2>
          <a
            href="https://wa.me/51906547256"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 inline-block"
          >
            Contactar Ahora
          </a>
        </div>
      </div>
    </div>
  );
}
