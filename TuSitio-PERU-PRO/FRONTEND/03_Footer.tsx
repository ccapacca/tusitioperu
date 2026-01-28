/**
 * FRONTEND - src/components/Footer.tsx
 * 
 * Footer profesional con información completa
 */

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* EMPRESA */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">
                TS
              </div>
              <span className="font-bold text-lg">TU SITIO PERU</span>
            </div>
            <p className="text-gray-400 text-sm">
              Agencia web profesional especializada en soluciones empresariales.
            </p>
          </div>

          {/* SERVICIOS */}
          <div>
            <h4 className="font-bold text-white mb-4">Servicios</h4>
            <ul className="space-y-2">
              {['Desarrollo Web', 'Hosting', 'SEO', 'Soporte 24/7'].map((item) => (
                <li key={item}>
                  <Link href="/servicios" className="text-gray-400 hover:text-blue-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RECURSOS */}
          <div>
            <h4 className="font-bold text-white mb-4">Recursos</h4>
            <ul className="space-y-2">
              {['Portafolio', 'Blog', 'Precios', 'Contacto'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-gray-400 hover:text-blue-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACTO */}
          <div>
            <h4 className="font-bold text-white mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-gray-400">
                📧 <a href="mailto:gccapacca@jf.com.pe" className="hover:text-blue-400">
                  gccapacca@jf.com.pe
                </a>
              </li>
              <li className="text-gray-400">
                📞 <a href="tel:+51906547256" className="hover:text-blue-400">
                  +51 906 547 256
                </a>
              </li>
              <li className="text-gray-400">
                📍 Lima, Perú
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm">
            © {currentYear} TU SITIO PERU. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
