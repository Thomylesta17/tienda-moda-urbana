# Moda Urbana — Tienda Online de Ropa y Calzado

Sitio web estático de una tienda de indumentaria y calzado. Desarrollado como proyecto de portfolio.

## 📁 Estructura

```
tienda/
├── index.html         → Inicio: hero, categorías, destacados, novedades
├── catalogo.html      → Catálogo completo con filtros dinámicos
├── producto.html      → Detalle de producto (dinámico por URL ?id=N)
├── nosotros.html      → Historia, valores y compromiso de la tienda
├── contacto.html      → Contacto, redes sociales, formulario, dirección
├── css/
│   └── styles.css     → Estilos globales (CSS custom properties)
└── js/
    └── main.js        → Lógica JS: productos, carrito, navbar, filtros
```

## ✨ Funcionalidades

- **Carrito de compras** persistente con `localStorage`
- **Filtros dinámicos** en catálogo: categoría, género, precio, tipo (oferta/nuevo)
- **Ordenamiento** de productos: precio, rating, novedades
- **Vista grilla / lista** en catálogo
- **Detalle de producto**: galería de imágenes, selector de talla y color, tabs (descripción, detalles, cuidado), productos relacionados
- **Formulario de contacto** con validación en JS
- **Navegación responsive** con hamburger menu
- **Panel carrito** tipo drawer lateral
- **Toast notifications** para feedback al usuario
- **Animaciones** con IntersectionObserver (fade-in al scroll)
- **Marquee** animado en el inicio

## 🛠️ Tecnologías

- HTML5 semántico
- CSS3 (Custom properties, Grid, Flexbox, animaciones)
- JavaScript Vanilla (ES6+)
- Google Fonts (Cormorant Garamond + DM Sans)
- Imágenes de Unsplash (para demo)

## 🚀 Deploy

Este sitio puede publicarse directamente en:
- **GitHub Pages**: activar en Settings → Pages → rama `main`, carpeta `/root`
- **Netlify**: arrastrar la carpeta `tienda/` al dashboard

## 🎨 Paleta

| Variable | Color | Uso |
|----------|-------|-----|
| `--sand` | `#f5f0e8` | Fondo principal |
| `--charcoal` | `#2a2521` | Texto, fondos oscuros |
| `--clay` | `#b07d5a` | Acento principal |
| `--white` | `#fdfcfa` | Superficies tarjetas |

## 📝 Para personalizar

1. **Nombre de la tienda**: buscar y reemplazar `Moda Urbana` en todos los archivos
2. **Datos de contacto**: actualizar en `contacto.html` y en todos los footers
3. **Productos**: editar el array `productos` en `js/main.js`
4. **Imágenes**: reemplazar URLs de Unsplash por imágenes propias
5. **Redes sociales**: actualizar los `href` de los links de Instagram y Facebook

## 👤 Desarrollado por

**Thomas Lesta** - Desarrollador de Software 
**Byteon Argentina**  - Marca Personal 
Deán Funes, Córdoba, Argentina  
+54 9 3521 443030

---

© 2026 - Todos los derechos reservados.