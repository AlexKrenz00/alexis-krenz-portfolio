# Portfolio de Alexis Krenz

Portfolio de diseño y desarrollo web. Presenta proyectos reales, servicios, proceso de trabajo y canales de contacto.

**Sitio:** https://alexis-krenz-portfolio.vercel.app

## Proyectos destacados

- Invitación digital de XV años de Danna.
- Invitación digital de XV años de Lilian.
- Thompson Medical System, prototipo web de gestión clínica.

## Tecnologías

- Next.js 16 (App Router) y React 19
- TypeScript
- CSS propio (sin librerías de animación)
- Tipografías Manrope e Instrument Serif, servidas desde el propio sitio
- Deploy en Vercel

## Características

- Diseño adaptable a celulares, tablets y computadoras.
- Animaciones de entrada y de aparición al hacer scroll, que se desactivan si el sistema pide reducir el movimiento.
- Nav fijo con barra de progreso y sección activa.
- Vista previa de los proyectos en vivo, cargada después de la página para no frenarla.
- Metadatos para buscadores, datos estructurados, `sitemap.xml` y `robots.txt`.

## Estructura

```
app/
  layout.tsx           metadatos, tipografías y datos estructurados
  page.tsx             contenido de la página
  ProjectShowcase.tsx  vista previa interactiva del hero
  globals.css          estilos base
  services-upgrade.css estilos de cada sección
  motion.css           animaciones, nav fijo y foco visible
public/projects/       capturas de los proyectos (WebP)
```

## Ejecutar localmente

Requiere Node.js 22.13 o superior.

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.
