# 🌌 Orion Store — Tienda Online de Tecnología

<div align="center">

![Svelte 5](https://img.shields.io/badge/Svelte-5.56-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![SvelteKit](https://img.shields.io/badge/SvelteKit-2.63-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![FontAwesome](https://img.shields.io/badge/FontAwesome-6-528DD7?style=for-the-badge&logo=fontawesome&logoColor=white)

**Plataforma web moderna, rápida y ultra-responsiva para la comercialización de tecnología, audífonos, cables, adaptadores e iluminación LED.**

[Demo en Vivo](#) · [Reportar un Error](#) · [Solicitar una Función](#)

</div>

---

## ✨ Características Principales

- 🎧 **Catálogo Interactivo con Filtros por Categoría**:
  - Audífonos Inalámbricos (TWS, Gaming RGB, con Pantalla LED).
  - Cables y Adaptadores (USB-C, SATA III, Ethernet, Hubs multipuerto).
  - Luces LED (Lámparas táctiles, Tiras RGB con control, Barras gamer y bombillas).
- 🖼️ **Galería Multimedia & Visor Modal Fullscreen**:
  - Mini-carrusel integrado en cada tarjeta para explorar múltiples fotos sin recargar.
  - Modal Lightbox en alta definición con soporte para gestos táctiles de deslizamiento (*swipe* en móviles), navegación por miniaturas y controles de teclado.
- 💬 **Integración Directa con WhatsApp**:
  - Pedido instantáneo con mensajes pre-construidos con el nombre exacto de cada producto.
  - Botón flotante siempre visible con efecto luminoso (`pulse-glow`) para atención inmediata al cliente.
- 📱 **Diseño 100% Responsivo & Mobile-First**:
  - Tipografía fluida que se adapta desde dispositivos extra pequeños (320px) hasta pantallas 4K.
  - Selector de categorías horizontal táctil (`no-scrollbar`).
  - Menú de navegación móvil con fondo translúcido (*glassmorphism*) y cierre inteligente.
- 🎨 **Estética Visual Premium**:
  - Tema oscuro futurista con acentos de color *Orion Red* (`#FF073A` / `#D40630`).
  - Efectos de desenfoque de fondo (*glassmorphism*), partículas orbitales animadas y bordes con degradados brillantes.
- ⚡ **Rendimiento de Última Generación**:
  - Impulsado por Svelte 5 (Runes `$state`, `$derived`, `$effect`), Tailwind CSS v4 y Vite.
  - Carga diferida de imágenes (*lazy loading*) y componentes optimizados sin bloqueos de renderizado.

---

## 📂 Estructura del Proyecto

```text
orionpasto/
├── static/
│   ├── favicon.jpg
│   ├── robots.txt
│   └── img/
│       └── productos/             # 43 fotografías de alta calidad del catálogo
├── src/
│   ├── app.html                   # HTML base, fuentes de Google Fonts (Inter, Outfit)
│   ├── lib/
│   │   ├── components/
│   │   │   ├── Navbar.svelte      # Barra de navegación con menú móvil responsive
│   │   │   ├── Hero.svelte        # Sección principal con efectos orbitales y CTAs
│   │   │   ├── Beneficios.svelte  # Ventajas competitivas (Envío gratis, rifas, puntos)
│   │   │   ├── Productos.svelte   # Grilla de productos, mini-carrusel y modal lightbox
│   │   │   ├── Contacto.svelte    # Tarjetas interactivas de WhatsApp e Instagram
│   │   │   ├── Footer.svelte      # Pie de página y enlaces rápidos
│   │   │   └── FloatingWhatsapp.svelte # Botón flotante accesible
│   │   └── data/
│   │       ├── productos.js       # Diccionario estructurado de categorías y productos
│   │       ├── textos.js          # Textos de la web, beneficios y metadatos SEO
│   │       └── contacto.js        # Información de contacto y generador de enlaces
│   └── routes/
│       ├── +layout.svelte         # Layout principal de SvelteKit
│       ├── +page.svelte           # Landing page principal
│       └── layout.css             # Tema Tailwind v4, utilidades y animaciones clave
├── package.json
├── svelte.config.js
└── vite.config.js
```

---

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** v18.0 o superior
- **pnpm** (recomendado), **npm** o **yarn**

### Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/TDkRecords/orionstore.git
   cd orionstore
   ```

2. Instala las dependencias:
   ```bash
   pnpm install
   # o con npm:
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   pnpm dev
   # o con npm:
   npm run dev
   ```

4. Abre tu navegador en [http://localhost:5173](http://localhost:5173).

---

## 🛠️ Scripts Disponibles

| Comando | Descripción |
|---|---|
| `pnpm dev` | Inicia el servidor de desarrollo local con recarga en caliente (HMR). |
| `pnpm build` | Compila y optimiza la aplicación para producción. |
| `pnpm preview` | Previsualiza localmente el build de producción. |

---

## 🎨 Sistema de Diseño

El proyecto utiliza un sistema de diseño propio basado en **Tailwind CSS v4** configurado en `src/routes/layout.css`:

- **Colores Principales**:
  - `orion-400`: `#FF073A` (Acento vibrante)
  - `orion-500`: `#D40630` (Acento principal)
  - `orion-600`: `#AA0527` (Acento profundo)
  - `dark-400`: `#0A0A0A` (Fondo de página)
  - `dark-500`: `#070707` (Fondo de contenedores)
- **Tipografías**:
  - `font-sans`: *Inter* (Textos, botones y detalles)
  - `font-display`: *Outfit* (Títulos y encabezados)

---

## 📱 Responsividad

La interfaz ha sido auditada y adaptada para todos los formatos de pantalla:
- **Smartphones pequeños** (320px – 375px): iPhone SE, Galaxy A series.
- **Smartphones estándar** (390px – 430px): iPhone 12/13/14/15/16 Pro, Galaxy S series.
- **Tablets** (768px – 1024px): iPad, Galaxy Tab.
- **Laptops y Escritorio** (1024px – 1920px+).

---

## 📬 Contacto y Redes

- **WhatsApp**: [313 550 9441](https://wa.me/573135509441)
- **Instagram**: [@_orionstore.online](https://www.instagram.com/_orionstore.online)

---

<div align="center">
Desarrollado con ❤️ para <b>Orion Store</b> · © 2026 Todos los derechos reservados.
</div>
