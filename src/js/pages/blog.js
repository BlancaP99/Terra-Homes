/* Scripts propios de la página: blog */
const ROOT = document.body.dataset.root || "";
const BRAND = document.body.dataset.brand || "Terra Homes";

const articles = [
    {
        slug: "destinos",
        category: "Destinos",
        title: "Madrid, barrio a barrio: encontrar tu forma de vivir",
        dek: "La mejor dirección empieza por una pregunta: ¿cómo quieres que sea tu día a día?",
        img: ROOT + "imgs/img_about.jpg",
        sections: [
            [
                "Una dirección es mucho más que una ubicación",
                "Elegir una vivienda es también elegir dónde comprar el pan, por dónde caminar al final de la tarde y cuánto tiempo dedicar a los desplazamientos. Antes de mirar metros cuadrados, conviene dibujar una semana real: trabajo, planes, momentos de descanso y las personas con las que quieres estar cerca.",
            ],
            [
                "Mirar la calle, escuchar el barrio",
                "Una visita ofrece una primera impresión; volver en otro horario permite completarla. La luz, el tráfico y el movimiento de una calle cambian durante el día. Pasear por sus alrededores ayuda a entender si el ambiente acompaña tu ritmo, más allá de lo que transmite una fotografía.",
            ],
            [
                "El equilibrio entre conexión y calma",
                "La proximidad al transporte, los comercios y los espacios abiertos puede pesar tanto como una habitación adicional. Haz una lista breve de lo imprescindible y otra de lo deseable. Esa distinción facilita comparar viviendas sin perder de vista cómo vas a utilizarlas.",
            ],
            [
                "Tu próxima casa empieza fuera de casa",
                "El barrio adecuado es el que encaja contigo. Nuestra manera de acompañar la búsqueda comienza por entender tus hábitos, tus prioridades y lo que esperas de esta nueva etapa. Después llegan las direcciones: con contexto, con intención y con una idea más clara de lo que significa vivir bien.",
            ],
        ],
        layout: 0,
    },
    {
        slug: "inversiones",
        category: "Inversiones",
        title: "El valor de una vivienda está también en sus posibilidades",
        dek: "Una mirada a la distribución, la conservación y la flexibilidad de los espacios.",
        img: ROOT + "imgs/casa-1.jpg",
        sections: [
            [
                "Leer el espacio con perspectiva",
                "Hay viviendas cuyo interés se entiende mejor al recorrerlas que al mirar su superficie. Una circulación sencilla, ventanas bien situadas o habitaciones que admiten diferentes usos pueden abrir posibilidades. El primer ejercicio consiste en distinguir lo que se puede transformar de lo que forma parte de la estructura del inmueble.",
            ],
            [
                "Lo visible y lo que queda detrás",
                "Pintura, mobiliario y acabados marcan una impresión inmediata. Instalaciones, aislamiento y conservación del edificio merecen una revisión aparte. Antes de plantear una reforma, una valoración técnica permite conocer el alcance de las actuaciones y establecer prioridades con más criterio.",
            ],
            [
                "Pensar en distintos momentos de vida",
                "Una estancia que hoy funciona como despacho puede convertirse después en dormitorio. Una distribución flexible ayuda a imaginar distintos usos sin depender de obras complejas. Esa adaptabilidad importa al evaluar una vivienda para un proyecto a largo plazo.",
            ],
            [
                "Construir una visión completa",
                "El precio de entrada es solo una parte del análisis. El presupuesto de adecuación, el mantenimiento y el tiempo disponible también intervienen. Cada inmueble merece un estudio propio, basado en documentación y en el estado real de la vivienda, antes de tomar una decisión.",
            ],
        ],
        layout: 1,
    },
    {
        slug: "comprar-vender",
        category: "Comprar y vender",
        title: "La primera visita: qué mirar más allá de las fotografías",
        dek: "Una guía para observar, preguntar y salir de cada visita con una idea más clara.",
        img: ROOT + "imgs/casa-2.png",
        sections: [
            [
                "Antes de abrir la puerta",
                "Lleva anotadas tres prioridades y tus principales dudas. Revisar la distribución antes de la cita ayuda a orientar la visita. Deja también espacio para descubrir: algunas cualidades, como la sensación de amplitud o la conexión entre estancias, se perciben mejor en persona.",
            ],
            [
                "La luz, en primera persona",
                "Observa cómo entra la luz y qué relación tienen las ventanas con el exterior. Pregunta a qué hora se ha realizado la visita y cómo cambia la iluminación a lo largo del día. Si es posible, volver en otro momento aporta una visión más completa.",
            ],
            [
                "Una casa que funcione contigo",
                "Recorre la vivienda imaginando tus rutinas. Piensa dónde guardarías lo que utilizas a diario, cómo se organizaría la zona de trabajo y si el tamaño de las habitaciones encaja con tus muebles. La utilidad de cada espacio cuenta tanto como su apariencia.",
            ],
            [
                "Preguntar también forma parte de mirar",
                "Consulta el estado de las instalaciones, las actuaciones realizadas y la información disponible sobre el edificio. Anota las respuestas pendientes para revisarlas después. Una visita no tiene que resolverlo todo, pero sí ayudarte a decidir qué necesitas conocer mejor antes de avanzar.",
            ],
        ],
        layout: 2,
    },
    {
        slug: "arquitectura",
        category: "Arquitectura e interiores",
        title: "Materiales que hacen hogar: textura, luz y calma",
        dek: "Maderas, tonos suaves y superficies que invitan a quedarse.",
        img: ROOT + "imgs/casa-3.jpg",
        sections: [
            [
                "El interior comienza con la luz",
                "Antes de elegir una paleta o un material, observa la luz natural. Su dirección y su intensidad modifican cómo se perciben los colores y las texturas. Trabajar con ella permite que el espacio encuentre un equilibrio propio, sin depender de una acumulación de recursos decorativos.",
            ],
            [
                "Una paleta que deja respirar",
                "Los tonos crema, arena y tierra permiten construir continuidad entre estancias. La riqueza puede venir del contraste entre una pared mate, una tela con cuerpo y una superficie de madera. Con pocos materiales bien combinados, el interior gana profundidad sin resultar recargado.",
            ],
            [
                "Lo que se toca también se habita",
                "El tirador de una puerta, el borde de una mesa o la tela de un sofá forman parte de la experiencia cotidiana. Elegir acabados pensando en su uso y mantenimiento ayuda a que la casa siga resultando cómoda con el paso del tiempo.",
            ],
            [
                "Dejar espacio a lo personal",
                "Un interior no necesita estar terminado de una vez. Libros, piezas encontradas y objetos con historia pueden convivir con una base serena. La personalidad aparece cuando la vivienda deja lugar a quien la habita: a sus gustos, a sus recuerdos y a sus cambios.",
            ],
        ],
        layout: 3,
    },
    {
        slug: "estilo-vida",
        category: "Estilo de vida",
        title: "El lujo cotidiano de tener un rincón para parar",
        dek: "Pequeños espacios que cambian la manera de disfrutar una casa.",
        img: ROOT + "imgs/casa-1.jpg",
        sections: [
            [
                "Un lugar sin otra obligación",
                "Puede ser una butaca junto a la ventana, un banco en la terraza o un pequeño escritorio dedicado a escribir. Tener un rincón para detenerse no depende tanto de la superficie como de reservar una intención. Un espacio sencillo puede convertirse en el momento favorito del día.",
            ],
            [
                "Elegir lo esencial",
                "Un asiento cómodo, una luz agradable y una superficie donde apoyar un libro suelen ser un buen comienzo. La elección cambia según tus hábitos: leer, escuchar música o simplemente mirar hacia fuera. Diseñar alrededor de una actividad concreta ayuda a evitar objetos que ocupan sin aportar.",
            ],
            [
                "La casa en distintos horarios",
                "La iluminación puntual permite transformar un mismo espacio cuando termina el día. Una lámpara cerca del asiento o una luz tenue puede dar intimidad a una zona abierta. Conviene probar la posición y la intensidad hasta encontrar una atmósfera cómoda para el uso previsto.",
            ],
            [
                "Vivir mejor lo que ya tienes",
                "A veces basta con mover una pieza, despejar una esquina o acercarse a una ventana. Antes de añadir, mira de nuevo. Pensar la casa desde esos pequeños momentos ayuda a reconocer qué espacios disfrutas y cuáles podrían acompañarte de otra manera.",
            ],
        ],
        layout: 4,
    },
];
const listing = document.getElementById("listing"),
    reader = document.getElementById("reader");
document.querySelectorAll("[data-filter]").forEach(
    (button) =>
        (button.onclick = () => {
            document
                .querySelectorAll("[data-filter]")
                .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
            let n = 0;
            document.querySelectorAll(".story").forEach((card) => {
                card.hidden = button.dataset.filter !== "Todos" && card.dataset.category !== button.dataset.filter;
                if (!card.hidden) n++;
            });
            document.getElementById("count").textContent = n + " " + (n === 1 ? "artículo" : "artículos");
        }),
);

// Each story has its own photographic sequence; existing site assets stay local.
const editorialPhotos = {
    destinos: [
        {
            after: 0,
            type: "pair",
            images: [
                [ROOT + "imgs/casa-1.jpg", "Una mirada al interior"],
                [ROOT + "imgs/casa-2.png", "Espacios para el día a día"],
            ],
        },
        { after: 2, type: "wide", images: [[ROOT + "imgs/img_about.jpg", "El entorno también forma parte de casa"]] },
    ],
    inversiones: [
        {
            after: 1,
            type: "strip",
            images: [
                [ROOT + "imgs/casa-2.png", "Distribución"],
                [ROOT + "imgs/casa-3.jpg", "Materiales"],
                [ROOT + "imgs/casa-1.jpg", "Luz natural"],
            ],
        },
    ],
    "comprar-vender": [
        { after: 0, type: "wide", images: [[ROOT + "imgs/casa-1.jpg", "Observar la vivienda con otra perspectiva"]] },
        {
            after: 2,
            type: "pair",
            images: [
                [ROOT + "imgs/casa-2.png", "La conexión entre estancias"],
                [ROOT + "imgs/casa-3.jpg", "Los detalles de cerca"],
            ],
        },
    ],
    arquitectura: [
        {
            after: 0,
            type: "pair staggered",
            images: [
                [ROOT + "imgs/casa-3.jpg", "Texturas y acabados"],
                [ROOT + "imgs/casa-1.jpg", "Luz y proporción"],
            ],
        },
        {
            after: 2,
            type: "strip",
            images: [
                [ROOT + "imgs/casa-2.png", "Continuidad"],
                [ROOT + "imgs/casa-3.jpg", "Textura"],
                [ROOT + "imgs/casa-1.jpg", "Calma"],
            ],
        },
    ],
    "estilo-vida": [
        { after: 1, type: "wide", images: [[ROOT + "imgs/casa-3.jpg", "Un lugar para hacer una pausa"]] },
        {
            after: 2,
            type: "pair",
            images: [
                [ROOT + "imgs/casa-1.jpg", "Habitar la luz"],
                [ROOT + "imgs/casa-2.png", "Espacios que acompañan"],
            ],
        },
    ],
};
function storyPhotos(a, i) {
    return (editorialPhotos[a.slug] || [])
        .filter((g) => g.after === i)
        .map(
            (g) =>
                `<div class="editorial-gallery ${g.type}"${g.type === "strip" ? ' tabindex="0" role="region" aria-label="Galería de imágenes: desplázate horizontalmente"' : ""}>${g.images.map(([src, caption]) => `<figure><img src="${src}" alt="${caption}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`).join("")}</div>${g.type === "strip" ? '<p class="gallery-hint">Desliza para descubrir más <span aria-hidden="true">↔</span></p>' : ""}`,
        )
        .join("");
}

function route() {
    const a = articles.find((a) => a.slug === location.hash.slice(1));
    listing.hidden = !!a;
    reader.hidden = !a;
    closeMob();
    if (!a) {
        document.title = "Blog – " + BRAND;
        return;
    }
    document.title = a.title + " – " + BRAND;
    reader.innerHTML = `<article class="article editorial"><div class="wrap"><a class="back" href="#">← Volver al blog</a><div class="article-top"><header class="article-heading"><span class="eyebrow">Terra Journal / ${a.category}</span><h1 tabindex="-1">${a.title}</h1><p class="dek">${a.dek}</p><p class="byline">Por Terra Homes · Lectura editorial</p></header><img class="article-photo" src="${a.img}" alt="${a.category}: selección visual de Terra Homes"></div><div class="article-content"><p class="article-label">LA MIRADA TERRA</p>${a.sections.map((s, i) => `<section><h2>${s[0]}</h2><p>${s[1]}</p></section>${storyPhotos(a, i)}${i === 1 ? "<blockquote>" + a.dek + "</blockquote>" : ""}`).join("")}</div><aside class="related"><h2>Seguir descubriendo</h2><div class="related-links">${articles
        .filter((b) => b !== a)
        .slice(0, 2)
        .map((b) => `<a href="#${b.slug}">${b.category}<br>${b.title} ↗</a>`)
        .join(
            "",
        )}</div></aside><aside class="contact-strip"><div><h2>Tu próxima historia empieza aquí</h2><p>Cuéntanos qué buscas. Te ayudamos a encontrar tu lugar.</p></div><a class="terra-btn" href="contacto.html">Hablemos</a></aside></div></article>`;
    window.scrollTo(0, 0);
    reader.querySelector("h1").focus({ preventScroll: true });
}
window.addEventListener("hashchange", route);
route();
