/**
 * FRONTEND - src/app/blog/page.tsx
 */

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | TU SITIO PERU - Tips de Web y SEO',
  description: 'Blog con artículos sobre desarrollo web, SEO y estrategias digitales',
};

export default function Blog() {
  const posts = [
    {
      title: '10 Tips para Posicionar en Google',
      excerpt: 'Guía completa de SEO para mejorar tu posicionamiento',
      date: '15 Ene 2025',
      category: 'SEO',
    },
    {
      title: 'Por qué necesitas una web profesional',
      excerpt: 'El impacto de tu presencia digital en el crecimiento empresarial',
      date: '12 Ene 2025',
      category: 'Negocio',
    },
    {
      title: 'Hosting: Cómo elegir el mejor',
      excerpt: 'Guía para seleccionar el hosting ideal para tu sitio',
      date: '10 Ene 2025',
      category: 'Hosting',
    },
    {
      title: 'Seguridad en sitios web',
      excerpt: 'Protege tu web de ataques y vulnerabilidades',
      date: '8 Ene 2025',
      category: 'Seguridad',
    },
    {
      title: 'Diseño responsive: Obligatorio',
      excerpt: 'Por qué tu web debe verse perfecta en móvil',
      date: '5 Ene 2025',
      category: 'Diseño',
    },
    {
      title: 'E-commerce: Guía completa',
      excerpt: 'Todo lo que necesitas saber para vender online',
      date: '1 Ene 2025',
      category: 'E-commerce',
    },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">Blog</h1>
        <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16">
          Artículos sobre desarrollo web, SEO y estrategias digitales
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {posts.map((post, idx) => (
            <article key={idx} className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:border-blue-600 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-600 text-sm font-bold">{post.category}</span>
                <span className="text-gray-500 text-sm">{post.date}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h3>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <a href="#" className="text-blue-600 font-bold hover:text-blue-700">
                Leer más →
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
