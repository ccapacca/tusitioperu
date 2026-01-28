/**
 * FRONTEND - src/app/portafolio/page.tsx
 */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portafolio | TU SITIO PERU - Proyectos Web Exitosos',
  description: 'Mira nuestros proyectos web profesionales y casos de éxito',
};

export default function Portafolio() {
  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">Portafolio</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16">
          Proyectos web que hemos desarrollado para empresas como la tuya
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="bg-gray-100 rounded-lg overflow-hidden border border-gray-200 hover:border-blue-600 transition-colors">
              <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-6xl">
                🖼️
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Proyecto {idx}</h3>
                <p className="text-gray-600">Proyecto web empresarial</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 bg-gray-50 p-12 rounded-lg">
          {[
            { num: '50+', label: 'Proyectos' },
            { num: '95%', label: 'Satisfacción' },
            { num: '300%', label: 'Aumento Ventas' },
            { num: '8+', label: 'Años Exp.' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl font-bold text-blue-600">{stat.num}</div>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
