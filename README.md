# EMINSA Redesign

Rediseño moderno del sitio web de EMINSA utilizando Next.js 14, TypeScript y Tailwind CSS.

## 🚀 Características

- ✨ Diseño moderno y responsivo
- 🎨 Animaciones suaves con Framer Motion
- 📱 Navegación móvil optimizada
- 🔍 SEO optimizado
- 🎯 Componentes reutilizables
- 📝 Formularios con validación
- 🌐 Estructura jerárquica clara

## 🛠️ Tecnologías

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Formularios**: React Hook Form + Zod
- **Deployment**: Vercel (recomendado)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar producción
npm start
```

## 🏗️ Estructura del Proyecto

```
eminsa-redesign/
├── app/                    # App Router de Next.js
│   ├── mtn/               # EMINSA MTN
│   ├── rst/               # EMINSA RST
│   ├── eic/               # EMINSA EIC
│   ├── servicios/         # Servicios
│   ├── cotizacion/        # Formulario de cotización
│   └── page.tsx           # Página principal
├── components/
│   ├── layout/            # Header, Footer, Navigation
│   ├── sections/          # Secciones de página
│   ├── forms/             # Formularios
│   └── ui/                # Componentes UI
├── lib/                   # Utilidades
├── types/                 # Tipos TypeScript
└── public/               # Archivos estáticos
```

## 🎨 Colores Corporativos

- Primary: `#0052A3`
- Secondary: `#003D7A`
- Accent: `#00A3E0`
- Dark: `#001F3F`

## 📄 Páginas Principales

- **/** - Página de inicio con hero banner
- **/mtn** - EMINSA MTN (Manufactura de Transformadores)
- **/rst** - EMINSA RST (Reparación y Servicio)
- **/eic** - EMINSA EIC (International Corporation)
- **/servicios** - Servicios y Proyectos
- **/cotizacion** - Formulario de cotización

## 🔧 Configuración

El proyecto está configurado con:

- ESLint para linting
- TypeScript para type checking
- Tailwind CSS para estilos
- Next.js Image Optimization para imágenes
- Framer Motion para animaciones

## 📱 Responsive Design

El sitio está optimizado para:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🚀 Deploy

El proyecto está optimizado para deployment en Vercel:

```bash
# Deploy en Vercel
vercel

# O conecta tu repositorio Git con Vercel
```

## 📝 To-Do

- [ ] Agregar más páginas de productos
- [ ] Implementar blog de noticias
- [ ] Integrar sistema de gestión de contenido
- [ ] Agregar más animaciones
- [ ] Implementar búsqueda global
- [ ] Agregar galería de proyectos
- [ ] Integrar WhatsApp Business API

## 👨‍💻 Desarrollo

Creado siguiendo las mejores prácticas de Next.js 14 y React.

---

**EMINSA** - Transformando tu energía desde 1973
