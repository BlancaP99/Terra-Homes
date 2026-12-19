// Datos comunes de la web: menú, enlaces legales y las dos marcas.
// Cambia aquí un enlace o un texto y se actualiza en todas las páginas.

export default {
  // Menú del header, del menú móvil y del footer (en este orden)
  nav: [
    { key: "ventas", label: "Ventas", href: "ventas.html" },
    { key: "alquileres", label: "Alquileres", href: "alquileres.html" },
    { key: "blog", label: "Blog", href: "blog.html" },
    { key: "sobre-nosotros", label: "Sobre Nosotros", href: "sobre-nosotros.html" },
    { key: "contacto", label: "Contacto", href: "contacto.html" },
  ],

  // Enlaces legales del footer (las páginas legales son comunes a las dos marcas)
  legal: [
    { label: "Política de cookies", href: "politica-de-cookies.html" },
    { label: "Política de privacidad", href: "politica-de-privacidad.html" },
    { label: "Aviso legal", href: "aviso-legal.html" },
  ],

  // Marcas. "root" es la ruta hasta la raíz de la web desde sus páginas.
  brands: {
    homes: {
      name: "Terra Homes",
      root: "",
      logo: "imgs/MARRON-logo.png",
      logoAlt: "Terra Homes Real Estate",
      favicon: "imgs/favicon-homes.png",
    },
    urban: {
      name: "Terra Urban",
      root: "../",
      logo: "imgs/urban-gris-logo.png",
      logoAlt: "Terra Urban Real Estate",
      favicon: "imgs/favicon-urban.png",
    },
  },
};
