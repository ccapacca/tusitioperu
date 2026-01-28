/**
 * FRONTEND - src/app/contacto/page.tsx
 * 
 * Página de contacto con formulario seguro
 * Se conecta al backend PHP
 */

'use client';

import type { Metadata } from 'next';
import { useState } from 'react';
import axios from 'axios';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    mensaje: '',
  });
  const [enviando, setEnviando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);

    try {
      // Conectar al backend PHP
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact.php`,
        formData,
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );

      if (response.data.success) {
        setMensaje('✓ Mensaje enviado correctamente. Nos contactaremos pronto.');
        setFormData({ nombre: '', email: '', telefono: '', empresa: '', mensaje: '' });
        setTimeout(() => setMensaje(''), 5000);
      } else {
        setMensaje('✗ Error al enviar. Intenta nuevamente.');
      }
    } catch (error) {
      setMensaje('✗ Error de conexión. Intenta nuevamente.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-8 text-center">Contacto</h1>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* FORMULARIO */}
          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Envíanos un Mensaje</h2>

            {mensaje && (
              <div className={`mb-6 px-4 py-3 rounded-lg ${mensaje.includes('✓') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {mensaje}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-900 font-bold mb-2">Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">Teléfono</label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                  placeholder="Tu teléfono"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">Empresa</label>
                <input
                  type="text"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                  placeholder="Tu empresa"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">Mensaje</label>
                <textarea
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                  placeholder="Cuéntanos sobre tu proyecto"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={enviando}
                className="w-full px-8 py-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {enviando ? 'Enviando...' : 'Enviar Mensaje'}
              </button>
            </form>
          </div>

          {/* INFORMACIÓN */}
          <div className="space-y-8">
            {[
              { icon: '📧', title: 'Email', value: 'gccapacca@jf.com.pe' },
              { icon: '📞', title: 'Teléfono', value: '+51 906 547 256' },
              { icon: '💬', title: 'WhatsApp', value: '+51 906 547 256' },
              { icon: '📍', title: 'Ubicación', value: 'Lima, Perú' },
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.icon} {item.title}</h3>
                <p className="text-gray-600">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
