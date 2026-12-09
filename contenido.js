/* ============================================================
   CONTENIDO DEL PORTAFOLIO  (edita solo este archivo)
   Imágenes en assets/img/   ·   Videos en assets/video/
   Cada video necesita: nombre.mp4, nombre-mini.mp4 (sin audio) y nombre.webp
   ============================================================ */
window.PORTAFOLIO = {

  persona: {
    nombre: "Jhordan", apellido: "David", completo: "Jhordan David Moyano Cartuche",
    roles: ["Diseñador gráfico", "Motion designer", "Videógrafo", "Fotógrafo"],
    frase: "Hace seis años empecé diseñando por curiosidad. Hoy diseño, animo, grabo y fotografío marcas para que la gente se detenga, entienda y se acuerde.",
    sobre: "Soy diseñador gráfico y multimedia de Loja. Me formé como tecnólogo en Diseño Gráfico y como licenciado en Comunicación, y aprendí lo demás trabajando: dos años creando el contenido de Velocity en Ecuador y Perú, piezas para Banco de Loja y motion para Talo Studio. Me gusta llevar una marca de principio a fin: la idea, el diseño, el movimiento, la cámara y la edición.",
    datos: [
      ["Edad", "22 años"],
      ["Ciudad", "Loja, Ecuador"],
      ["Correo", "jhordandavid789@gmail.com"],
      ["WhatsApp", "+593 95 870 6838"],
      ["Instagram", "@jhordan_david_"],
      ["Fotografía", "jhordandavid.com"]
    ]
  },
  contacto: {
    correo: "jhordandavid789@gmail.com", whatsapp: "593958706838", instagram: "jhordan_david_", web: "https://jhordandavid.com",
    mensaje: "Hola Jhordan, vi tu portafolio y quiero contarte de mi marca."
  },

  /* ---------- CV ---------- */
  /* Tus títulos: imagen del registro oficial (sin número de cédula) */
  titulos: [
    { img: "p/titulo-1.webp", titulo: "Licenciado en Comunicación, Universidad Nacional de Loja" },
    { img: "p/titulo-2.webp", titulo: "Tecnólogo Superior en Diseño Gráfico, ISTDAB" }
  ],
  emprendedor: "Además de diseñar para otras marcas, tengo la mía: Jhordan David Fotografía, un estudio de foto y video en Loja para bodas, quince años, sesiones, eventos y conciertos. La manejo de principio a fin: la marca, la web, el Instagram, las sesiones y la edición.",
  /* Herramientas: el icono se dibuja solo (ps, ai, pr, ae, davinci, claude, chatgpt, meta) */
  herramientas: [
    { id: "ps", nombre: "Photoshop", uso: "Retoque y fotomontaje" },
    { id: "ai", nombre: "Illustrator", uso: "Logos e ilustración" },
    { id: "pr", nombre: "Premiere Pro", uso: "Edición de video" },
    { id: "ae", nombre: "After Effects", uso: "Motion graphics" },
    { id: "davinci", nombre: "DaVinci Resolve", uso: "Color y edición" },
    { id: "meta", nombre: "Meta Ads", uso: "Pauta en redes" },
    { id: "claude", nombre: "Claude", uso: "Ideas, guiones y código" },
    { id: "chatgpt", nombre: "ChatGPT", uso: "Ideas y textos" }
  ],
  /* Nivel de 0 a 100 en cada habilidad (cámbialo si no estás de acuerdo) */
  niveles: [
    ["Diseño gráfico", 95], ["Edición y postproducción", 90], ["Fotografía profesional", 90], ["Motion graphics", 85],
    ["Cámaras DSLR y mirrorless", 85], ["Iluminación", 75], ["Estabilizadores", 70]
  ],
  habilidades: ["Diseño gráfico", "Identidad visual", "Motion graphics", "Edición y postproducción", "Fotografía profesional", "Cámaras DSLR y mirrorless", "Iluminación", "Estabilizadores"],

  /* Servicios: una foto por servicio con un color encima */
  servicios: [
    { nombre: "Branding",     foto: "p/quince-2.webp",    color: "#5b21ff", frase: "Una marca que se reconoce sin leer el nombre.", incluye: ["Logotipo y versiones", "Colores, tipografía e ilustración", "Papelería, rótulos y uniformes"] },
    { nombre: "Social media", foto: "p/concierto-4.webp", color: "#0047ff", frase: "Contenido con una idea detrás de cada post.",  incluye: ["Posts sueltos y carruseles", "Campañas y lanzamientos", "Historias, portadas y volantes"] },
    { nombre: "Motion",       foto: "p/concierto-2.webp", color: "#d4148c", frase: "Logos, textos y productos en movimiento.",     incluye: ["Animación de logotipo", "Publicitarios animados", "Tipografía en movimiento"] },
    { nombre: "Video",        foto: "p/pareja-1.webp",    color: "#ff5a1f", frase: "Reels para vender, explicar y entretener.",    incluye: ["Grabación con estabilizador", "Edición, color y sonido", "Anuncios para pauta"] },
    { nombre: "Fotografía",   foto: "p/concierto-6.webp", color: "#00a86b", frase: "Conciertos, retratos, parejas y producto.",    incluye: ["Cobertura de eventos", "Sesiones en estudio y exterior", "Producto y recorte"] }
  ],

  proyectos: [
    { id: "velocity", nombre: "Velocity", lugar: "Internet y televisión por fibra, Ecuador", cats: ["Social media", "Motion"], fondo: "#0050c8", tinta: "#ffffff", acento: "#6fd3ff", portada: "manos.webp",
      texto: "Dos años como diseñador de la marca. Un astronauta como cara de Velocity: baja a las ferias, vuela con un router y se toma la fiesta de Loja.",
      bloques: [
        { tipo: "posts", items: [["manos.webp", "Tu conectividad está en tus manos"], ["p/v-fest.webp", "Velocity Fest, Zapotillo"], ["p/v-feria.webp", "La conexión aterriza en la Feria de Loja"], ["p/v-gale.webp", "Diego y su Grupo Galé"], ["p/v-conecta.webp", "Conecta y nunca te cortes"]] },
        { tipo: "cine", v: "motion-60", titulo: "Publicitario animado de 60 s" },
        { tipo: "clips", items: [["motion-15", "Y si todo estuviera conectado"], ["motion-mueve", "Hay cosas que nos mueven"], ["motion-feue", "FEUE x Velocity"]] }
      ] },
    { id: "peru", nombre: "Velocity Perú", lugar: "Internet y televisión por fibra, Perú", cats: ["Social media", "Video"], fondo: "#8213c9", tinta: "#ffffff", acento: "#ffb26b", portada: "p/pe-mexico.webp",
      texto: "La misma marca, otro país y otro color. Fútbol, promos y reels con gráficos hechos para vender.",
      bloques: [
        { tipo: "posts", items: [["p/pe-mexico.webp", "Todos somos Perú"], ["tu-hogar.webp", "Tu hogar, tu conexión"], ["p/pe-instala.webp", "Instalación gratis"]] },
        { tipo: "reels", items: [["pe-lento", "¿Internet lento?"]], lado: "Reel con gráficos, tipografía y cortes al ritmo de la voz." }
      ] },
    { id: "yogurt", nombre: "Yogurt Fruit", lugar: "Heladería y cafetería, Loja", cats: ["Branding", "Social media", "Fotografía", "Video"], fondo: "#ffffff", tinta: "#0aa3d9", acento: "#f05aa8", portada: "p/yf-colada.webp", logo: "logos/yogurt.webp",
      texto: "Producto recortado uno por uno, ilustraciones propias, posts con hambre y reels que se antojan. Arrastra los helados.",
      bloques: [
        { tipo: "orbita", items: [["ring-01", "Choco bolitas"], ["ring-02", "Cono mixto"], ["ring-03", "Piña con fresa"], ["ring-04", "Choco maní"], ["ring-05", "Vaso mixto"], ["ring-06", "Choco chispas"], ["ring-07", "Cono maracuyá"], ["ring-08", "Choco coco"], ["ring-09", "Mixto en vaso"], ["ring-10", "Choco Oreo"], ["ring-11", "Piña"], ["ring-12", "Cono vainilla"]] },
        { tipo: "foto", img: "p/yf-portada.webp", titulo: "Sistema de ilustración", baja: true },
        { tipo: "posts", items: [["p/yf-colada.webp", "Colada morada"], ["yf-combo.webp", "El combo perfecto"], ["yf-motepillo.webp", "Así empieza un buen día"]] },
        { tipo: "reels", items: [["venta-combo", "Yogurt con pan de yuca"], ["venta-frutas", "Yogurt con frutas"], ["venta-mote", "Mote sucio"]] }
      ] },
    { id: "yomi", nombre: "Yomi Muñoz", lugar: "Escuela de maquillaje", cats: ["Social media", "Video"], fondo: "#15110e", tinta: "#f6ead6", acento: "#d9bb8c", portada: "p/ym-carrera.webp",
      texto: "Belleza con aire: fondos limpios, una serif con carácter y el oro solo donde hace falta. En video, la misma voz con ritmo de anuncio.",
      bloques: [
        { tipo: "reels", items: [["yomi-1", "A veces pensamos"], ["yomi-2", "Si te gusta maquillar"], ["yomi-3", "Y si te digo que…"]] },
        { tipo: "posts", items: [["p/ym-carrera.webp", "Carrera de maquillaje profesional"], ["p/ym-206.webp", "206 años de independencia de Loja"], ["autonails.webp", "AutoNails 101"], ["yomi-promo.webp", "Promoción de pestañas"]] }
      ] },
    { id: "odontica", nombre: "Odontica", lugar: "Clínica dental, Cuenca", cats: ["Social media", "Video"], fondo: "#0a7a86", tinta: "#ffffff", acento: "#bfe34a", portada: "odontica-1.webp",
      texto: "Un carrusel continuo: las ilustraciones empiezan en una lámina y terminan en la siguiente.",
      bloques: [
        { tipo: "tira", items: [["odontica-1.webp", "Si tienes diabetes"], ["odontica-2.webp", "Encías inflamadas"], ["odontica-3.webp", "Señales de alerta"], ["odontica-4.webp", "La buena noticia"], ["odontica-5.webp", "Cómo cuidarlas"], ["odontica-6.webp", "Cuida tus encías"]] },
        { tipo: "reels", items: [["odontica-tomas", "Detrás de cada video perfecto"]], img: ["p/od-post.webp", "Tu hijo copia tu forma de cepillarte"] }
      ] },
    { id: "hera", nombre: "Hera", lugar: "Clínica dental, Loja", cats: ["Social media", "Video"], fondo: "#1a1a1c", tinta: "#ffffff", acento: "#ffffff", portada: "hera-4.webp",
      texto: "Casos clínicos contados como un reportaje: blanco y negro, una idea por lámina y la tensión puesta en el hallazgo.",
      bloques: [
        { tipo: "tira", items: [["hera-1.webp", "Una segunda oportunidad"], ["hera-2.webp", "Dentro del conducto"], ["hera-3.webp", "Llegar a ellos"], ["hera-4.webp", "Después, los sujetamos"], ["hera-5.webp", "Los fragmentos"], ["hera-6.webp", "Su diente natural"]] },
        { tipo: "reels", items: [["hera-sonido", "Ese sonido"], ["hera-pov", "Lo que ves vs. la realidad"], ["sonrisa", "Una nueva sonrisa"]] }
      ] },
    { id: "utpl", nombre: "UTPL", lugar: "Universidad Técnica Particular de Loja", cats: ["Video", "Motion"], fondo: "#00376b", tinta: "#ffffff", acento: "#f7b500", portada: "utpl-adn.webp",
      texto: "Ciencia explicada en vertical: selva, laboratorio y datos que se mueven.",
      bloques: [ { tipo: "reels", items: [["utpl-selva", "Ciencia y comunidades en Puyo"], ["utpl-aguacate", "Esto no es basura"], ["utpl-adn", "Propiedad intelectual"]] } ] },
    { id: "banco", nombre: "Banco de Loja", lugar: "Diseñador gráfico y multimedia, 5 meses", cats: ["Video"], fondo: "#2b7a10", tinta: "#ffffff", acento: "#c6f26a", portada: "banco-loja.webp",
      texto: "Un homenaje a Carlos Carrión Figueroa, contado con calma y con la ciudad de fondo.",
      bloques: [ { tipo: "reels", items: [["banco-loja", "Carlos Carrión Figueroa"]], lado: "Video homenaje para redes." } ] },
    { id: "talo", nombre: "Talo Studio", lugar: "Motion graphics y videografía, 4 meses", cats: ["Video", "Motion"], fondo: "#0b1f5c", tinta: "#ffffff", acento: "#ff7a1a", portada: "talo.webp",
      texto: "Una entrevista que ocurre en un ascensor: cada piso es una pregunta.",
      bloques: [ { tipo: "reels", items: [["talo", "Próxima parada, Talo"]], lado: "Serie de entrevistas, episodio 1." } ] },
    { id: "identidad", nombre: "Identidades", lugar: "Logotipos de marcas con las que trabajo", cats: ["Branding"], fondo: "#ecebff", tinta: "#120a3a", acento: "#4a1fff", portada: "logos/serenna.webp",
      texto: "Cada logo sobre blanco o sobre su color de marca.",
      bloques: [ { tipo: "logos", items: [
        { img: "logos/serenna.webp", titulo: "Serenna", fondo: "#ffffff", ancho: 38 }, { img: "logos/hera.webp", titulo: "Hera", fondo: "#000000", ancho: 52 },
        { img: "logos/nova.webp", titulo: "Nova Studio", fondo: "#ffffff", ancho: 56 }, { img: "logos/jhordan.webp", titulo: "Jhordan David", fondo: "#000000", ancho: 60, claro: true },
        { img: "logos/yogurt.webp", titulo: "Yogurt Fruit", fondo: "#ffffff", ancho: 58 }, { img: "logos/odontica.webp", titulo: "Odontica", fondo: "#ffffff", ancho: 42 } ] } ] },
    { id: "foto", nombre: "Fotografía", lugar: "Conciertos, parejas, estudio", cats: ["Fotografía"], fondo: "#07060f", tinta: "#ffffff", acento: "#9b6bff", portada: "p/concierto-6.webp",
      texto: "Conciertos con fuego y confeti, parejas, bodas, maternidad, quince años y grados.",
      bloques: [
        { tipo: "foto", img: "p/concierto-3.webp", titulo: "Concierto" },
        { tipo: "muro", items: [["p/concierto-1.webp", "Concierto", 1400, 922], ["p/concierto-2.webp", "Concierto", 1400, 922], ["p/concierto-6.webp", "Concierto", 1900, 1135], ["p/concierto-7.webp", "Concierto", 1400, 922], ["p/pareja-2.webp", "Parejas", 933, 1400], ["p/quince-2.webp", "Quince años", 933, 1400], ["p/pareja-1.webp", "Parejas", 1400, 948], ["p/boda-2.webp", "Bodas", 933, 1400], ["p/mater-2.webp", "Maternidad", 933, 1400], ["p/concierto-5.webp", "Concierto", 1400, 836], ["p/grado-1.webp", "Grados", 972, 1400], ["p/mater-1.webp", "Maternidad", 933, 1400], ["p/pareja-3.webp", "Pedida de mano", 1400, 963], ["p/quince-1.webp", "Quince años", 933, 1400], ["p/mater-3.webp", "Maternidad", 933, 1400], ["p/boda-1.webp", "Bodas", 1400, 933]] }
      ] }
  ],

  /* Marcas: img = logo en una tinta; sin img se escribe el nombre */
  marcas: [
    { nombre: "Velocity", img: "logos/velocity-tinta.webp", alto: 66 }, { nombre: "Yogurt Fruit", img: "logos/yogurt-tinta.webp", alto: 108 },
    { nombre: "Yomi Muñoz", img: "logos/yomi-tinta.webp", alto: 54 }, { nombre: "Odontica", img: "logos/odontica-tinta.webp", alto: 108 },
    { nombre: "Hera", img: "logos/hera-tinta.webp", alto: 100 }, { nombre: "Serenna", img: "logos/serenna-h-tinta.webp", alto: 66 },
    { nombre: "Nova Studio", img: "logos/nova-tinta.webp", alto: 76 }
  ]
};
