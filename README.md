# Terra Homes · Terra Urban

Web de Terra Homes y Terra Urban, hecha con [Eleventy](https://www.11ty.dev/).
Cada vez que se sube un cambio a `master`, GitHub la genera y la publica solo.

## Dónde se cambia cada cosa

| Quiero cambiar…                                    | Archivo                            |
| -------------------------------------------------- | ---------------------------------- |
| El menú, los enlaces legales o los logos           | `src/_data/site.js`                |
| El HTML del header y del menú móvil                | `src/_includes/header.njk`         |
| El HTML del footer (redes sociales, etc.)          | `src/_includes/footer.njk`         |
| Lo que va en el `<head>` de todas las páginas      | `src/_includes/base.njk`           |
| Colores, tipografía, header y footer (estilos)     | `src/css/global.css`               |
| Los colores de Terra Urban                         | `src/css/global.css` → `.theme-urban` |
| El contenido de una página de Terra Homes          | `src/<página>.html`                |
| El contenido de una página de Terra Urban          | `src/terra-urban/<página>.html`    |
| Los estilos de una página                          | `src/css/pages/<página>.css`       |
| Los scripts de una página                          | `src/js/pages/<página>.js`         |

Las páginas de Terra Homes y Terra Urban comparten estilos y scripts: un cambio en
`css/pages/ventas.css` afecta a las dos páginas de ventas. Terra Urban solo cambia
los colores (gris en lugar de marrón y fondo claro) mediante `.theme-urban`.

Las páginas legales (cookies, privacidad y aviso legal) son comunes a las dos marcas.

## Página nueva

Crea `src/nombre.html` (o `src/terra-urban/nombre.html`) empezando así:

```
---
title: "Título – Terra Homes"
css: "nombre"
---

<main>
    …
</main>
```

`css` y `js` son opcionales: cargan `css/pages/nombre.css` y `js/pages/nombre.js`.
Pon `overlay: true` si el header debe ir flotando sobre la imagen principal.

## Verla en tu ordenador

```
npm install
npm start
```

y abre http://localhost:8080.
