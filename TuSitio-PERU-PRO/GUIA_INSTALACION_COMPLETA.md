# 🚀 GUÍA COMPLETA - TU SITIO PERU PRO

## 📋 ÍNDICE

1. [ESTRUCTURA DEL PROYECTO](#estructura)
2. [INSTALACIÓN FRONTEND](#instalación-frontend)
3. [INSTALACIÓN BACKEND](#instalación-backend)
4. [CONFIGURACIÓN SEO](#configuración-seo)
5. [SEGURIDAD](#seguridad)
6. [DEPLOY A PRODUCCIÓN](#deploy)

---

## 📁 ESTRUCTURA DEL PROYECTO

```
TuSitio-PERU-PRO/
│
├── FRONTEND/                    # Next.js (Vercel)
│   ├── package.json
│   ├── 01_layout.tsx           → src/app/layout.tsx
│   ├── 02_Header.tsx           → src/components/Header.tsx
│   ├── 03_Footer.tsx           → src/components/Footer.tsx
│   ├── 04_Home.tsx             → src/app/page.tsx
│   ├── 05_Servicios.tsx        → src/app/servicios/page.tsx
│   ├── 06_Portafolio.tsx       → src/app/portafolio/page.tsx
│   ├── 07_Precios.tsx          → src/app/precios/page.tsx
│   ├── 08_Blog.tsx             → src/app/blog/page.tsx
│   └── 09_Contacto.tsx         → src/app/contacto/page.tsx
│
├── BACKEND/                     # PHP (Hostinger)
│   ├── contact.php             → public_html/api/contact.php
│   ├── create_tables.php       → (ejecutar una sola vez)
│   └── config.php              → public_html/config.php
│
└── GUIAS/
    └── INSTALACION.md          # Esta guía

CARPETA PARA IMÁGENES:
public_html/
└── images/
    └── proyectos/
        ├── proyecto1.jpg
        ├── proyecto2.jpg
        └── ... (tus imágenes)
```

---

## ⚙️ INSTALACIÓN FRONTEND (Next.js + Vercel)

### PASO 1: Crear proyecto Next.js

```bash
npx create-next-app@latest tusitioperu --typescript --tailwind --app
cd tusitioperu
npm install
npm install framer-motion axios
```

### PASO 2: Copiar archivos

1. Copia `01_layout.tsx` → `src/app/layout.tsx`
2. Copia `02_Header.tsx` → `src/components/Header.tsx`
3. Copia `03_Footer.tsx` → `src/components/Footer.tsx`
4. Copia `04_Home.tsx` → `src/app/page.tsx`
5. Crea carpeta `src/app/servicios/` y copia `05_Servicios.tsx` → `page.tsx`
6. Crea carpeta `src/app/portafolio/` y copia `06_Portafolio.tsx` → `page.tsx`
7. Crea carpeta `src/app/precios/` y copia `07_Precios.tsx` → `page.tsx`
8. Crea carpeta `src/app/blog/` y copia `08_Blog.tsx` → `page.tsx`
9. Crea carpeta `src/app/contacto/` y copia `09_Contacto.tsx` → `page.tsx`

### PASO 3: Crear archivo .env.local

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://tusitio-peru.com
```

### PASO 4: Probar localmente

```bash
npm run dev
# Abre http://localhost:3000
```

### PASO 5: Deploy en Vercel

```bash
npm install -g vercel
vercel
```

Sigue las instrucciones. Tu frontend estará en: `https://tusitio-peru.vercel.app`

---

## ⚙️ INSTALACIÓN BACKEND (PHP + Hostinger)

### PASO 1: Acceder a Hostinger

1. Entra a tu panel de Hostinger
2. Ve a `Gestor de archivos`
3. Navega a `public_html`

### PASO 2: Crear carpeta API

1. Click derecho → Nueva carpeta
2. Nombre: `api`

### PASO 3: Subir archivos PHP

1. Abre la carpeta `api`
2. Sube `contact.php`
3. En la raíz de `public_html`, sube `config.php`

### PASO 4: Crear Base de Datos

1. Ve a `Administración de MySQL`
2. Crea nueva base de datos: `tusitio_pe`
3. Crea usuario: `tusitio_user` con contraseña segura
4. Dale permisos ALL a `tusitio_pe`

### PASO 5: Actualizar config.php

1. Edita `config.php`
2. Actualiza estas líneas:

```php
define('DB_USER', 'tusitio_user');        // Tu usuario
define('DB_PASS', 'tu_contraseña_db');   // Tu contraseña
define('JWT_SECRET', 'algo_muy_seguro');  // Genera algo seguro
define('SITE_URL', 'https://tusitio-peru.com'); // Tu dominio
```

### PASO 6: Crear Tablas

1. En el navegador, ve a: `https://tusitio-peru.com/create_tables.php`
2. Debería ver: `✓ Tabla 'contactos' creada` etc.
3. **IMPORTANTE:** Elimina `create_tables.php` después

### PASO 7: Crear carpeta para Imágenes

1. En `public_html`, crea carpeta: `images/proyectos/`
2. Aquí subirás tus fotos del portafolio

---

## 🔍 CONFIGURACIÓN SEO

### Paso 1: Google Search Console

1. Ve a: https://search.google.com/search-console
2. Agrega tu propiedad: `https://tusitio-peru.com`
3. Verifica con archivo HTML
4. Espera 24-48 horas para indexación

### Paso 2: Google Analytics

1. Ve a: https://analytics.google.com
2. Crea propiedad para tu web
3. Copia tu ID (G-XXXXXXXXXX)
4. Actualiza en `layout.tsx`:

```typescript
gtag('config', 'G-XXXXXXXXXX');
```

### Paso 3: Sitemap y Robots

En `public/` de Next.js crea:

**sitemap.xml:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tusitio-peru.com</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://tusitio-peru.com/servicios</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <!-- Agregar todas las rutas -->
</urlset>
```

**robots.txt:**
```
User-agent: *
Allow: /
Sitemap: https://tusitio-peru.com/sitemap.xml
```

### Paso 4: Meta Tags

Todos los archivos ya tienen meta tags optimizados:
- Titles únicos por página
- Descriptions persuasivas
- H1 con keywords
- Schema markup JSON-LD

---

## 🔒 SEGURIDAD

### 1. HTTPS (SSL)

✅ Vercel incluye SSL automático
✅ Hostinger incluye SSL gratis (Let's Encrypt)

### 2. Validación de Datos

✅ Frontend: Validación en cliente
✅ Backend: Validación + sanitización

### 3. Encriptación de Contraseñas

```php
// Encriptar
$password_hash = password_hash('contraseña', PASSWORD_BCRYPT);

// Verificar
if (password_verify($input, $password_hash)) {
    // Correcto
}
```

### 4. SQL Injection Prevention

✅ Usar prepared statements (ya implementado)

```php
$stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
```

### 5. CORS

✅ Configurado en `config.php`
✅ Solo permite requests desde tu dominio

### 6. Rate Limiting

Agregar en Hostinger cPanel → ModSecurity (si disponible)

---

## 🚀 DEPLOY A PRODUCCIÓN

### Frontend (Vercel)

```bash
# Conectar dominio
# En Vercel settings → Domains
# Agrega: tusitio-peru.com
# Cambia nameservers en Hostinger
```

### Backend (Hostinger)

✅ Ya está en producción en `public_html/api/`

### Conectar Frontend ↔ Backend

Actualizar en `.env.local`:

```
NEXT_PUBLIC_API_URL=https://tusitio-peru.com
```

Vercel desplegará con esta configuración.

---

## 📁 CARPETA DE IMÁGENES

Subir tus fotos del portafolio:

```
public_html/
└── images/
    └── proyectos/
        ├── proyecto1.jpg
        ├── proyecto2.jpg
        ├── proyecto3.jpg
        └── ... (más proyectos)
```

Luego actualizar URLs en contacto.php para mostrarlas:

```php
$imagen = 'https://tusitio-peru.com/images/proyectos/proyecto1.jpg';
```

---

## ✅ CHECKLIST FINAL

```
FRONTEND:
☐ Proyecto Next.js creado
☐ Archivos copiados
☐ .env.local configurado
☐ Probado localmente
☐ Deploy en Vercel exitoso
☐ Dominio conectado

BACKEND:
☐ Base datos creada
☐ Archivos PHP subidos
☐ config.php actualizado
☐ create_tables.php ejecutado
☐ create_tables.php eliminado
☐ Carpeta images/proyectos/ creada

SEO:
☐ Google Search Console verificada
☐ Google Analytics conectado
☐ Sitemap.xml creado
☐ Robots.txt creado
☐ Meta tags verificados

SEGURIDAD:
☐ HTTPS activo (Vercel + Hostinger)
☐ Validación frontend ✓
☐ Validación backend ✓
☐ CORS configurado ✓
☐ Password encriptada ✓
☐ Prepared statements ✓

IMÁGENES:
☐ Carpeta creada
☐ Imágenes subidas
☐ URLs actualizadas
```

---

## 🆘 PROBLEMAS COMUNES

### "Error de conexión base datos"
→ Verifica usuario/contraseña en `config.php`

### "Formulario no envía"
→ Verifica que `NEXT_PUBLIC_API_URL` es correcto

### "Meta tags no aparecen"
→ Espera a que Google re-indexe (24-48h)

### "Imágenes no cargan"
→ Verifica que existen en `images/proyectos/`

---

## 📞 SOPORTE

Si encuentras problemas:
1. Revisa esta guía
2. Verifica los archivos copiados
3. Revisa console del navegador (F12)
4. Revisa logs del servidor en Hostinger

---

## 🎉 ¡LISTO!

Tu web profesional empresarial está en línea.

**Próximos pasos:**
1. Escribir posts en blog
2. Agregar más proyectos al portafolio
3. Monitorear analytics
4. Responder inquiries de contacto
5. ¡A vender! 🚀

---

**Version:** 1.0 Professional  
**Stack:** Next.js + PHP + MySQL  
**Seguridad:** ✅ Máxima  
**SEO:** ✅ Optimizado  
**Fecha:** Enero 2025
