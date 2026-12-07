/*
  datos.js — TODO el contenido editable de la web del Centro de Conciliación Llave de la Justicia.

  Cómo se usa
  - Para añadir, quitar o cambiar un servicio, edite la lista `servicios.lista`: la tarjeta, la
    diapositiva de la portada y la opción del formulario salen solas.
  - Para cambiar un texto, edite el valor entre comillas. No toque index.html ni script.js.
  - Un dato que vale `null` no se muestra en la página. Cuando tenga el teléfono, el correo,
    la dirección o el horario, escríbalos en `contacto` y `sedes` y aparecerán solos.
  - Guarde el archivo y recargue la página (F5).

  IMPORTANTE: los servicios, los pasos, la biografía de la directora y las reseñas son una
  PROPUESTA INICIAL escrita sin datos del centro. Revíselos antes de publicar.
  Las fotos están en la carpeta imagenes/web/.
*/
window.DATOS = {

  /* ---------- El centro ---------- */
  centro: {
    nombre: "Centro de Conciliación Llave de la Justicia",
    nombreCorto: "Llave de la Justicia",
    descriptor: "Centro de conciliación",
    ciudad: "Lima",
    creditoFotos: "Fotografías: Pexels e iStock."
  },

  /* ---------- Menú (texto y sección a la que lleva). Una sección que no exista no aparece. ---------- */
  navegacion: [
    { texto: "Servicios", destino: "#servicios" },
    { texto: "Proceso", destino: "#como-funciona" },
    { texto: "Nosotros", destino: "#nosotros" },
    { texto: "Equipo", destino: "#equipo" },
    { texto: "Valores", destino: "#valores" },
    { texto: "Sedes", destino: "#sedes" },
    { texto: "Reseñas", destino: "#resenas" },
    { texto: "Contacto", destino: "#contacto" }
  ],

  /* ---------- Portada ---------- */
  portada: {
    titulo1: "Centro de",
    destacado: "conciliación",
    titulo2: "en Lima",
    texto: "Resolvemos su conflicto con diálogo y un acuerdo justo, sin el desgaste de un juicio largo. Somos un estudio jurídico con sede en Lima, especializado en conciliación.",
    botonPrincipal: "Solicitar conciliación",
    botonWhatsApp: "Escribir por WhatsApp",
    /* Frase de la franja negra bajo la portada */
    frase: "Dialogar para resolver, con reserva y compromiso.",
    /* Tres datos con cifra. `valor` cuenta desde 0; `prefijo` va delante. {areas} = número de servicios. */
    datos: [
      { valor: 1, texto: "sede en Lima" },
      { valor: 20, prefijo: "+", texto: "años de experiencia de nuestra directora" },
      { valor: "{areas}", texto: "áreas de atención" }
    ],
    /* Primera diapositiva del carrusel (las demás salen de la lista de servicios) */
    imagen: {
      src: "imagenes/web/conciliacion-acuerdo.jpg", ancho: 1798, alto: 1200,
      alt: "Dos personas se dan la mano sobre un escritorio, tras llegar a un acuerdo",
      posicion: "56% 30%"
    },
    tituloDiapositiva: "Conciliación y asesoría jurídica",
    textoDiapositiva: "Acuerdos justos y duraderos, con un trato cercano, claro y confidencial.",
    enlaceDiapositiva: "Solicitar conciliación"
  },

  /* ---------- Servicios ("productos") ---------- */
  servicios: {
    titulo: "Nuestros servicios",
    intro: "Atendemos conflictos de familia, civiles, laborales y comerciales. Si su caso es distinto, cuéntenoslo.",
    lista: [
      {
        id: "familiar",
        nombre: "Conciliación familiar",
        resumen: "Acuerdos sobre la vida de la familia, poniendo primero el bienestar de los hijos.",
        puntos: ["Pensión de alimentos", "Tenencia y custodia", "Régimen de visitas"],
        imagen: { src: "imagenes/web/familiar-papel.jpg", ancho: 612, alto: 400, alt: "Siluetas de papel de una familia junto a un mazo de juez sobre un libro", posicion: "50% 50%" }
      },
      {
        id: "civil",
        nombre: "Conciliación civil y patrimonial",
        resumen: "Soluciones dialogadas para conflictos entre particulares, sin entrar en un proceso largo.",
        puntos: ["Deudas y pagos pendientes", "Incumplimiento de contratos", "Alquileres y arrendamientos"],
        imagen: { src: "imagenes/web/civil-documentos.jpg", ancho: 1200, alto: 1800, alt: "Manos revisando documentos sobre una mesa, junto a una estatuilla de la justicia", posicion: "50% 38%" }
      },
      {
        id: "laboral",
        nombre: "Conciliación laboral",
        resumen: "Acuerdos entre trabajadores y empleadores que cuidan la relación y cierran el conflicto.",
        puntos: ["Pagos y beneficios pendientes", "Liquidaciones", "Diferencias con el empleador"],
        imagen: { src: "imagenes/web/laboral-contrato.jpg", ancho: 1200, alto: 1798, alt: "Abogado firmando documentos en su escritorio, junto a una estatuilla de la justicia", posicion: "50% 42%" }
      },
      {
        id: "comercial",
        nombre: "Conciliación comercial y empresarial",
        resumen: "Acuerdos entre empresas, socios y proveedores para mantener el negocio y evitar un litigio.",
        puntos: ["Contratos comerciales", "Cobranzas entre empresas", "Diferencias entre socios"],
        imagen: { src: "imagenes/web/corporativo-apreton.jpg", ancho: 1800, alto: 1200, alt: "Dos ejecutivos se dan la mano en una oficina, junto a una estatuilla de la justicia", posicion: "50% 40%" }
      },
      {
        id: "asesoria",
        nombre: "Asesoría jurídica",
        resumen: "Orientación legal clara para conocer sus opciones antes de decidir cómo resolver su caso.",
        puntos: ["Revisión de su caso", "Orientación sobre sus opciones", "Acompañamiento en la conciliación"],
        imagen: { src: "imagenes/web/hero-justicia.jpg", ancho: 1200, alto: 1800, alt: "Estatuilla de la justicia sobre una mesa, frente a una biblioteca", posicion: "50% 55%" }
      }
    ],
    /* Última tarjeta (fondo azul): para quien no encuentra su caso */
    otraConsulta: {
      nombre: "¿No encuentra su caso?",
      texto: "Cuéntenos su situación y le diremos si la conciliación puede ayudarle.",
      enlace: "Escribirnos"
    }
  },

  /* ---------- Cómo funciona (pasos) ---------- */
  pasos: {
    titulo: "Cómo funciona la conciliación",
    intro: "Un camino claro, en cuatro pasos, para llegar a un acuerdo.",
    imagen: {
      src: "imagenes/web/penal-mazo.jpg", ancho: 1800, alto: 1200,
      alt: "Una persona firma un documento sobre un escritorio de madera, junto a un mazo",
      posicion: "35% 50%"
    },
    lista: [
      { titulo: "Consulta de su caso", texto: "Nos explica la situación y le indicamos si la conciliación es el camino adecuado." },
      { titulo: "Invitación a la otra parte", texto: "Nos comunicamos con la otra persona o empresa para proponerle el diálogo." },
      { titulo: "Audiencia de conciliación", texto: "Un conciliador imparcial conduce la conversación para que ambas partes se escuchen y propongan soluciones." },
      { titulo: "Acuerdo por escrito", texto: "Si llegan a un acuerdo, queda en un acta firmada por las partes." }
    ]
  },

  /* ---------- Quiénes somos, misión, visión ---------- */
  nosotros: {
    titulo: "Quiénes somos",
    parrafos: [
      "En el Centro de Conciliación Llave de la Justicia creemos que no todo conflicto tiene que terminar en un juicio. Detrás de cada desacuerdo hay personas que merecen ser escuchadas, y muchas veces la mejor solución se construye entre las partes, con diálogo y respeto.",
      "Somos un estudio jurídico con sede en Lima y nuestra especialidad es la conciliación. De ahí nuestro nombre: queremos ser la llave que abre la puerta al entendimiento."
    ],
    imagen: {
      src: "imagenes/web/nosotros-escritorio.jpg", ancho: 1200, alto: 1798,
      alt: "Escritorio de una abogada con documentos y una estatuilla de la justicia",
      posicion: "50% 50%"
    },
    mision: {
      titulo: "Misión",
      texto: "Ayudar a las personas a resolver sus conflictos de manera justa y duradera, con un trato cercano, claro y confidencial."
    },
    vision: {
      titulo: "Visión",
      texto: "Ser un centro de conciliación de confianza en Lima, donde el diálogo sea la primera opción para resolver un conflicto."
    }
  },

  /* ---------- Nuestro equipo ----------
     BIOGRAFÍA: es una propuesta que usa solo lo que se sabe (nombre, cargo y más de 20 años de experiencia
     en conciliación). Complétela con su formación, colegiatura, certificaciones y trayectoria reales.
     FOTO: mientras `foto` valga null se muestra un monograma con las iniciales. Para poner la foto,
     copie el archivo a la carpeta imagenes/ y escriba su ruta, por ejemplo "imagenes/esther.jpg". */
  equipo: {
    titulo: "Nuestro equipo",
    intro: "Detrás de cada acuerdo hay personas que escuchan. Conozca a quien dirige el centro.",
    miembros: [
      {
        nombre: "Esther N. Mauricio Folentino",
        cargo: "Directora",
        iniciales: "EM",
        foto: null,
        alt: "Retrato de Esther N. Mauricio Folentino, directora del centro",
        datos: ["Más de 20 años de experiencia en conciliación"],
        enfoque: ["Escucha atenta", "Imparcialidad", "Acuerdos duraderos"],
        biografia: [
          "Esther N. Mauricio Folentino dirige el Centro de Conciliación Llave de la Justicia y reúne más de 20 años de experiencia en conciliación. A lo largo de su trayectoria ha acompañado a personas, familias y empresas a resolver sus desacuerdos mediante el diálogo, con la convicción de que un acuerdo bien construido protege las relaciones y ahorra el desgaste de un proceso largo.",
          "Su forma de trabajar combina escucha atenta, imparcialidad y claridad. Ayuda a cada parte a expresar lo que necesita, ordena la conversación y abre caminos que ambas puedan aceptar. Para ella, conciliar no es ceder: es encontrar una solución justa y duradera.",
          "Hoy dirige el centro con una idea simple: que cada persona que llega se sienta escuchada y salga con un camino claro."
        ]
      }
    ]
  },

  /* ---------- Valores ---------- */
  valores: {
    titulo: "Nuestros valores",
    intro: "Así atendemos a cada persona que llega al centro.",
    imagen: {
      src: "imagenes/web/conciliacion-acuerdo.jpg", ancho: 1798, alto: 1200,
      alt: "Un apretón de manos que cierra un acuerdo, sobre un escritorio luminoso",
      posicion: "62% 38%"
    },
    lista: [
      { nombre: "Diálogo", texto: "Creemos que hablar con respeto abre más puertas que enfrentarse." },
      { nombre: "Imparcialidad", texto: "Conducimos cada conciliación con equilibrio, sin tomar partido." },
      { nombre: "Confidencialidad", texto: "Lo que se conversa con nosotros se queda con nosotros." },
      { nombre: "Empatía", texto: "Escuchamos primero y comprendemos antes de proponer." },
      { nombre: "Integridad", texto: "Actuamos con honestidad y transparencia en cada caso." },
      { nombre: "Compromiso", texto: "Acompañamos a cada persona hasta alcanzar una solución." }
    ]
  },

  /* ---------- Sedes ----------
     El centro tiene una sede en Lima. Cuando conozca la dirección, escríbala en `direccion` y `distrito`:
     el mapa se ajusta solo. Para añadir otra sede, copie el bloque y péguelo debajo. */
  sedes: {
    intro: "Elija una sede para ver su ubicación en el mapa.",
    avisoTitulo: "¿Quiere visitarnos?",
    avisoTexto: "Escríbanos y coordinamos su visita.",
    lista: [
      { nombre: "Sede Lima", direccion: null, distrito: null, telefono: null, horario: null }
    ]
  },

  /* ---------- Reseñas ----------
     ATENCIÓN: estas reseñas son DE EJEMPLO. Las redactó Claude para mostrar el diseño; no son de clientes
     reales. Presentarlas como reales puede ser publicidad engañosa. Antes de publicar, reemplácelas por
     testimonios reales (con permiso de cada cliente) o ponga `visible: false` para ocultar la sección.
     `nombre` = nombre e inicial del apellido; `area` = `id` de un servicio. */
  resenas: {
    visible: true,
    titulo: "Lo que dicen nuestros clientes",
    intro: "La confianza de quienes nos han elegido para acompañarlos.",
    items: [
      { nombre: "Carolina M.", area: "familiar", texto: "Pasé por un momento muy difícil y encontré en el centro un trato humano y respetuoso. Me explicaron cada paso con claridad y siempre me sentí acompañada." },
      { nombre: "Jorge R.", area: "civil", texto: "Teníamos un desacuerdo que parecía no tener salida. Con calma y orden, la conciliación nos permitió conversar y avanzar sin tensiones." },
      { nombre: "Patricia L.", area: "laboral", texto: "Me sentí escuchada desde la primera consulta. Todo se explicó en un lenguaje sencillo y con mucha reserva." },
      { nombre: "Luis A.", area: "comercial", texto: "Para mi empresa era importante cuidar la relación con un proveedor. El proceso fue ordenado, serio y respetuoso con ambas partes." },
      { nombre: "Rosa M.", area: "familiar", texto: "Agradezco la paciencia y la claridad. Sabía en todo momento qué venía después y por qué." },
      { nombre: "Miguel T.", area: "asesoria", texto: "Quería entender mis opciones antes de decidir. La orientación fue clara, honesta y sin presiones." }
    ]
  },

  /* ---------- Contacto ----------
     Todo lo que valga null NO se muestra. Complételo cuando tenga los datos reales.
       whatsapp        número con código de país, solo dígitos (para Perú empieza con 51)
       whatsappEnlace  enlace de mensaje de WhatsApp Business; si existe, manda sobre el número
       email, telefono, horario
     (la dirección de la sede va en `sedes.lista`)                                              */
  contacto: {
    titulo: "Cuéntenos su caso",
    intro: "Déjenos sus datos y una breve descripción. Le contactaremos para orientarle sobre el siguiente paso.",
    telefono: null,
    whatsapp: null,
    whatsappEnlace: null,
    whatsappMensaje: "Hola, quisiera información sobre una conciliación.",
    email: null,
    horario: null
  },

  /* ---------- Envío del formulario ----------
     Mientras `url` valga null el formulario funciona en MODO DEMOSTRACIÓN: no envía nada y lo avisa.
     Para activarlo: cree un formulario gratis en formspree.io, copie su dirección
     (https://formspree.io/f/xxxxxxxx) y péguela en `url`.                                      */
  envio: {
    url: null,
    extra: {},
    tiempoMax: 12000
  }
};
