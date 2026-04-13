// ═══════════════════════════════════════════════════════
//  DATOS DE PRODUCTOS
// ═══════════════════════════════════════════════════════
const productos = [
  // INDUMENTARIA FEMENINA
  {
    id: 1, nombre: "Vestido Midi Lino",
    categoria: "ropa", subcategoria: "femenino",
    precio: 28500, precioAntes: 35000,
    badge: "sale", rating: 4.8, reviews: 24,
    tallas: ["XS","S","M","L"],
    colores: ["Arena","Blanco","Terracota"],
    descripcion: "Vestido midi confeccionado en lino natural de alta calidad. Corte recto con abertura lateral. Ideal para el día a día y salidas informales.",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4e30?w=600&q=80",
    imagenes: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4e30?w=600&q=80",
      "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600&q=80"
    ],
    detalles: { material: "100% Lino", cuidado: "Lavar a mano o ciclo delicado", origen: "Nacional" },
    stock: true, nuevo: false
  },
  {
    id: 2, nombre: "Blazer Oversize Crudo",
    categoria: "ropa", subcategoria: "femenino",
    precio: 42000, precioAntes: null,
    badge: "new", rating: 4.9, reviews: 11,
    tallas: ["S","M","L","XL"],
    colores: ["Crudo","Negro"],
    descripcion: "Blazer de corte oversize en tela cruda estructurada. Solapas anchas, bolsillos laterales funcionales. El básico atemporal que toda mujer necesita.",
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80"],
    detalles: { material: "65% Poliéster / 35% Viscosa", cuidado: "Dry clean recomendado", origen: "Nacional" },
    stock: true, nuevo: true
  },
  {
    id: 3, nombre: "Pantalón Wide Leg",
    categoria: "ropa", subcategoria: "femenino",
    precio: 23000, precioAntes: null,
    badge: null, rating: 4.6, reviews: 38,
    tallas: ["XS","S","M","L","XL"],
    colores: ["Negro","Camel","Gris"],
    descripcion: "Pantalón de pierna ancha con pinzas frontales. Tiro alto para favorecer la silueta. Cierre lateral invisible. Perfecta caída.",
    img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80"],
    detalles: { material: "Crepé Premium", cuidado: "Lavar en frío, no centrifugar", origen: "Nacional" },
    stock: true, nuevo: false
  },
  {
    id: 4, nombre: "Remera Acanalada",
    categoria: "ropa", subcategoria: "femenino",
    precio: 9800, precioAntes: null,
    badge: null, rating: 4.5, reviews: 62,
    tallas: ["XS","S","M","L"],
    colores: ["Blanco","Negro","Nude","Marrón"],
    descripcion: "Remera slim de tela acanalada, manga corta. Cuello redondo. Básico esencial en múltiples colores para combinar con todo.",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80"],
    detalles: { material: "95% Algodón / 5% Elastano", cuidado: "Lavar a 30°C", origen: "Nacional" },
    stock: true, nuevo: false
  },

  // INDUMENTARIA MASCULINA
  {
    id: 5, nombre: "Camisa Oxford Slim",
    categoria: "ropa", subcategoria: "masculino",
    precio: 19500, precioAntes: 24000,
    badge: "sale", rating: 4.7, reviews: 29,
    tallas: ["S","M","L","XL","XXL"],
    colores: ["Blanco","Celeste","Gris"],
    descripcion: "Camisa de tela Oxford de algodón. Corte slim fit. Cuello clásico con botón. Versátil: elegante con traje o casual con jeans.",
    img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80"],
    detalles: { material: "100% Algodón Oxford", cuidado: "Lavar a máquina 40°C, planchar", origen: "Nacional" },
    stock: true, nuevo: false
  },
  {
    id: 6, nombre: "Jean Slim Oscuro",
    categoria: "ropa", subcategoria: "masculino",
    precio: 26500, precioAntes: null,
    badge: null, rating: 4.8, reviews: 45,
    tallas: ["28","30","32","34","36"],
    colores: ["Azul Oscuro","Negro"],
    descripcion: "Jean de corte slim en denim 100% algodón de 12oz. Cinco bolsillos clásicos. Lavado oscuro que mantiene la forma con el uso.",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80"],
    detalles: { material: "100% Denim Algodón", cuidado: "Lavar a 30°C, del revés", origen: "Nacional" },
    stock: true, nuevo: false
  },
  {
    id: 7, nombre: "Buzo Oversize Algodón",
    categoria: "ropa", subcategoria: "masculino",
    precio: 21000, precioAntes: null,
    badge: "new", rating: 4.9, reviews: 17,
    tallas: ["S","M","L","XL"],
    colores: ["Gris Jaspeado","Negro","Blanco Hueso"],
    descripcion: "Buzo de corte oversize en algodón francés 330g. Cuello redondo. Mangas raglan. Comodidad máxima con estética urbana.",
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80"],
    detalles: { material: "100% Algodón Francés 330g", cuidado: "Lavar a 30°C, secar al natural", origen: "Nacional" },
    stock: true, nuevo: true
  },

  // CALZADO
  {
    id: 8, nombre: "Zapatillas Cuero Blancas",
    categoria: "calzado", subcategoria: "unisex",
    precio: 67000, precioAntes: 82000,
    badge: "sale", rating: 4.7, reviews: 33,
    tallas: ["35","36","37","38","39","40","41","42","43"],
    colores: ["Blanco"],
    descripcion: "Zapatillas de cuero genuino con suela de goma vulcanizada. Clásico atemporal. Plantilla acolchada para mayor comodidad. Versátil para cualquier look.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"],
    detalles: { material: "Cuero natural", cuidado: "Limpiar con crema de cuero", origen: "Nacional" },
    stock: true, nuevo: false
  },
  {
    id: 9, nombre: "Botines Chelsea Cuero",
    categoria: "calzado", subcategoria: "femenino",
    precio: 78000, precioAntes: null,
    badge: "new", rating: 4.9, reviews: 21,
    tallas: ["35","36","37","38","39","40"],
    colores: ["Negro","Camel"],
    descripcion: "Botines Chelsea de cuero vacuno genuino. Cierre elástico lateral. Suela de goma antideslizante de 3cm. Punta redondeada. Diseño italiano.",
    img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80"],
    detalles: { material: "Cuero vacuno genuino", cuidado: "Crema hidratante mensual", origen: "Nacional" },
    stock: true, nuevo: true
  },
  {
    id: 10, nombre: "Sandalias Planas Trenzadas",
    categoria: "calzado", subcategoria: "femenino",
    precio: 34000, precioAntes: 40000,
    badge: "sale", rating: 4.5, reviews: 44,
    tallas: ["35","36","37","38","39","40"],
    colores: ["Cuero Natural","Negro"],
    descripcion: "Sandalias planas de cuero trenzado. Cierre ajustable en tobillo. Plantilla anatómica acolchada. Cómodas desde el primer uso.",
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80"],
    detalles: { material: "Cuero y suela de goma", cuidado: "Limpiar con paño húmedo", origen: "Nacional" },
    stock: true, nuevo: false
  },
  {
    id: 11, nombre: "Zapatillas Running",
    categoria: "calzado", subcategoria: "masculino",
    precio: 89000, precioAntes: 105000,
    badge: "sale", rating: 4.8, reviews: 57,
    tallas: ["38","39","40","41","42","43","44","45"],
    colores: ["Negro/Gris","Blanco/Azul","Negro/Rojo"],
    descripcion: "Zapatillas de alto rendimiento para running. Upper de mesh transpirable. Amortiguación EVA dual. Suela de goma con tracción multidireccional. Peso: 280g.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"],
    detalles: { material: "Upper Mesh / Suela EVA+Goma", cuidado: "Lavar a mano con agua fría", origen: "Importado" },
    stock: true, nuevo: false
  },
  {
    id: 12, nombre: "Zapatos Oxford Clásicos",
    categoria: "calzado", subcategoria: "masculino",
    precio: 95000, precioAntes: null,
    badge: "new", rating: 4.9, reviews: 14,
    tallas: ["39","40","41","42","43","44"],
    colores: ["Negro","Marrón"],
    descripcion: "Zapatos Oxford de cuero genuino con suela de cuero y goma. Acabado liso. Elegancia clásica para ocasiones formales y de trabajo.",
    img: "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&q=80",
    imagenes: ["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&q=80"],
    detalles: { material: "Cuero genuino plena flor", cuidado: "Betún y cepillado regular", origen: "Nacional" },
    stock: true, nuevo: true
  },
];

// ═══════════════════════════════════════════════════════
//  CARRITO
// ═══════════════════════════════════════════════════════
let carrito = JSON.parse(localStorage.getItem('carrito') || '[]');

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(productoId, talla = null, color = null) {
  const prod = productos.find(p => p.id === productoId);
  if (!prod) return;

  const key = `${productoId}-${talla}-${color}`;
  const existente = carrito.find(i => i.key === key);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({
      key, productoId,
      nombre: prod.nombre,
      precio: prod.precio,
      img: prod.img,
      talla, color,
      cantidad: 1
    });
  }

  guardarCarrito();
  renderizarCarrito();
  mostrarToast(`✓ ${prod.nombre} agregado al carrito`);
}

function quitarDelCarrito(key) {
  carrito = carrito.filter(i => i.key !== key);
  guardarCarrito();
  renderizarCarrito();
}

function calcularTotal() {
  return carrito.reduce((sum, i) => sum + i.precio * i.cantidad, 0);
}

function renderizarCarrito() {
  const lista = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const count = document.getElementById('cart-count');

  if (!lista) return;

  const totalItems = carrito.reduce((s, i) => s + i.cantidad, 0);
  if (count) {
    count.textContent = totalItems;
    count.classList.toggle('visible', totalItems > 0);
  }

  if (totalEl) totalEl.textContent = formatPrecio(calcularTotal());

  if (carrito.length === 0) {
    lista.innerHTML = `<div class="cart-empty"><span>🛍️</span>Tu carrito está vacío</div>`;
    return;
  }

  lista.innerHTML = carrito.map(item => `
    <div class="cart-item">
      <div class="cart-item__img">
        <img src="${item.img}" alt="${item.nombre}" loading="lazy">
      </div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.nombre}</div>
        <div class="cart-item__meta">
          ${item.talla ? `Talla: ${item.talla}` : ''}
          ${item.color ? ` · ${item.color}` : ''}
          · Cant: ${item.cantidad}
        </div>
        <div class="cart-item__price">${formatPrecio(item.precio * item.cantidad)}</div>
      </div>
      <button class="cart-item__remove" onclick="quitarDelCarrito('${item.key}')" title="Quitar">✕</button>
    </div>
  `).join('');
}

// ═══════════════════════════════════════════════════════
//  PANEL CARRITO
// ═══════════════════════════════════════════════════════
function abrirCarrito() {
  document.getElementById('cart-panel')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('visible');
  document.body.style.overflow = 'hidden';
}
function cerrarCarrito() {
  document.getElementById('cart-panel')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('visible');
  document.body.style.overflow = '';
}

// ═══════════════════════════════════════════════════════
//  NAVBAR MOBILE
// ═══════════════════════════════════════════════════════
function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('navbar-nav');
  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav.classList.toggle('mobile-open');
    document.body.style.overflow = nav.classList.contains('mobile-open') ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      nav.classList.remove('mobile-open');
      document.body.style.overflow = '';
    });
  });

  // Marcar activo
  const curr = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === curr || (curr === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ═══════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════
let toastTimer;
function mostrarToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ═══════════════════════════════════════════════════════
//  UTILIDADES
// ═══════════════════════════════════════════════════════
function formatPrecio(n) {
  return '$ ' + n.toLocaleString('es-AR');
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function getBadgeHTML(badge) {
  if (!badge) return '';
  const labels = { sale: 'Oferta', new: 'Nuevo' };
  return `<span class="product-card__badge ${badge}">${labels[badge] || badge}</span>`;
}

function renderTarjeta(prod, extra = '') {
  return `
    <article class="product-card fade-in" onclick="window.location='producto.html?id=${prod.id}'">
      <div class="product-card__img-wrap">
        <img src="${prod.img}" alt="${prod.nombre}" loading="lazy">
        ${getBadgeHTML(prod.badge)}
        <div class="product-card__quick">
          <button class="btn btn-primary btn-full" onclick="event.stopPropagation(); agregarAlCarrito(${prod.id}, '${prod.tallas[0]}', '${prod.colores[0]}')">
            + Agregar al carrito
          </button>
        </div>
      </div>
      <div class="product-card__body">
        <div class="product-card__cat">${prod.subcategoria === 'femenino' ? 'Mujer' : prod.subcategoria === 'masculino' ? 'Hombre' : 'Unisex'} · ${prod.categoria === 'calzado' ? 'Calzado' : 'Ropa'}</div>
        <div class="product-card__name">${prod.nombre}</div>
        <div class="product-card__price-wrap">
          <span class="product-card__price">${formatPrecio(prod.precio)}</span>
          ${prod.precioAntes ? `<span class="product-card__price-old">${formatPrecio(prod.precioAntes)}</span>` : ''}
        </div>
        <div class="product-card__rating">
          <span class="stars">${renderStars(prod.rating)}</span>
          <span>${prod.rating} (${prod.reviews})</span>
        </div>
      </div>
    </article>
  `;
}

// ═══════════════════════════════════════════════════════
//  INIT GLOBAL
// ═══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderizarCarrito();

  document.getElementById('cart-btn')?.addEventListener('click', abrirCarrito);
  document.getElementById('cart-close')?.addEventListener('click', cerrarCarrito);
  document.getElementById('cart-overlay')?.addEventListener('click', cerrarCarrito);

  // Animaciones scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.animationPlayState = 'running';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
});