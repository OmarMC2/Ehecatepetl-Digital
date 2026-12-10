// Datos del sitio. Edita aquí y la página se actualiza sola.

// WhatsApp en formato 52 + 10 dígitos.
export const contacto = {
  whatsapp: '525532627476',
  whatsappTexto: '55 3262 7476',
  correo: 'hola@tudominio.mx',
  zona: 'Ecatepec y alrededores, Edo. Méx.',
  horario: 'Lunes a sábado, 10:00 a 19:00',
};

export const waLink = (msg) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(msg)}`;

export const servicios = [
  {
    t: 'Que te encuentren en Google Maps',
    d: 'Creamos o arreglamos tu perfil de negocio: fotos, horarios, servicios y botón de WhatsApp, para que te encuentren quienes buscan "cerca de mí".',
    i: 'pin',
  },
  {
    t: 'Tu página web',
    d: 'Una página rápida, que se ve bien en el celular y que tus clientes pueden mandar por WhatsApp. Con tu menú, servicios, precios y ubicación.',
    i: 'casa',
  },
  {
    t: 'Mejoramos la página que ya tienes',
    d: 'Si tu sitio es lento, se ve mal en el celular o nadie lo encuentra, lo revisamos y lo arreglamos sin empezar de cero.',
    i: 'rayo',
  },
  {
    t: 'Tiendas y sistemas a la medida',
    d: 'Pedidos en línea, agenda de citas, catálogo o inventario. Lo construimos según cómo trabaja tu negocio.',
    i: 'caja',
  },
];

export const paquetes = [
  {
    n: 'Presencia en Google',
    p: '$1,500',
    u: 'pago único',
    para: 'Para negocios que todavía no aparecen en Google Maps.',
    inc: ['Perfil de Google creado u optimizado', 'Fotos, horarios y servicios', 'Botón directo a WhatsApp', 'Estrategia para conseguir reseñas'],
  },
  {
    n: 'Página express',
    p: '$4,500',
    u: 'pago único',
    para: 'Para tener tu página lista en una semana.',
    inc: ['Página de una sección, hecha para celular', 'WhatsApp, mapa y redes sociales', 'Menú, servicios o catálogo corto', 'Dominio y hosting del primer año'],
    top: true,
  },
  {
    n: 'Sitio completo',
    p: '$9,000',
    u: 'desde',
    para: 'Para negocios con varios servicios o sucursales.',
    inc: ['Hasta 5 secciones', 'Panel para que cambies textos y fotos', 'SEO local para aparecer en tu zona', 'Formulario de contacto'],
  },
  {
    n: 'Optimización',
    p: '$2,500',
    u: 'pago único',
    para: 'Para quien ya tiene página y no le da resultados.',
    inc: ['Revisión de velocidad y versión móvil', 'Correcciones de SEO básico', 'Conexión con Google Maps', 'Reporte de lo que se mejoró'],
  },
];

export const mantenimiento = [
  { n: 'Básico', p: '$500', inc: 'Hosting, dominio, respaldos y hasta 1 hora de cambios al mes.' },
  { n: 'Plus', p: '$1,200', inc: 'Lo anterior, más promociones en tu página, actualización de tu perfil de Google y reporte mensual de visitas.' },
];

export const pasos = [
  { t: 'Platicamos', d: 'Vamos a tu negocio o hablamos por WhatsApp. Te escuchamos y te decimos qué te conviene, sin compromiso.' },
  { t: 'Te damos precio cerrado', d: 'Sabes cuánto pagas y qué recibes antes de empezar. 50% de anticipo y 50% al entregar.' },
  { t: 'Lo construimos', d: 'Te mostramos avances para que opines. Una página express queda en unos 7 días.' },
  { t: 'Te acompañamos', d: 'Te enseñamos a usarla y seguimos cerca para cambios, dudas y nuevas ideas.' },
];

export const giros = ['Estéticas y barberías', 'Taquerías y cocinas', 'Consultorios y dentistas', 'Ferreterías y tlapalerías', 'Papelerías', 'Talleres mecánicos', 'Escuelas y guarderías', 'Gimnasios'];

export const faqs = [
  { q: '¿Necesito saber de computación?', a: 'No. Nosotros nos encargamos de todo y te dejamos la página funcionando. Si quieres hacer cambios tú mismo, te enseñamos.' },
  { q: '¿La página es mía?', a: 'Sí. El dominio queda a tu nombre y te entregamos todos los accesos.' },
  { q: '¿Qué pasa después del primer año?', a: 'Renuevas dominio y hosting, o eliges un plan de mantenimiento y nosotros nos ocupamos de todo.' },
  { q: '¿Me sirve si ya tengo Facebook?', a: 'Sí. Facebook ayuda, pero Google es donde la gente busca "cerca de mí". La página y el perfil de Google trabajan juntos con tus redes.' },
  { q: '¿Cómo pago?', a: 'Transferencia, depósito o Mercado Pago. 50% para empezar y 50% al entregar.' },
];

// Nombre de la marca. Cambia aquí y se actualiza todo el sitio.
export const marca = {
  a: 'Ehecatepetl', // primera palabra del logo
  b: 'Digital',  // segunda palabra (en negritas)
  nota: 'Ehecatepetl es el nombre náhuatl de Ecatepec: "cerro del viento".', // frase opcional en el pie, por ejemplo el significado del nombre
};
export const nombreMarca = `${marca.a} ${marca.b}`;

// Portafolio: agrega aquí cada proyecto nuevo.
export const portafolio = [
  {
    n: 'Nadia Cruz, corrección de estilo',
    url: 'https://nadiacruz.com',
    tipo: 'Sitio de servicios profesionales',
    d: 'Sitio para una correctora de estilo académica que atiende a estudiantes e investigadores a distancia.',
    hecho: ['Secciones de servicios, proceso de trabajo y sobre mí', 'Cotización gratis por formulario o WhatsApp con mensaje listo', 'Blog para atraer clientes desde Google', 'Aviso de privacidad'],
  },
];

// Paleta de colores: 'noche' (Noche de cerro) o 'grana' (Grana cochinilla).
export const paleta = 'grana';

// Demos por giro (archivos en public/demos/). Son negocios ficticios.
export const demos = [
  { g: 'Estética', n: 'Estética Magnolia', d: 'Estilo revista de moda, con carta de precios y reservación en 3 pasos.', url: '/demos/estetica/index.html', c: ['#111111', '#f4d4d0', '#b3122e'] },
  { g: 'Consultorio dental', n: 'Clínica Dental Nube', d: 'Tratamientos, urgencias y formulario de cita.', url: '/demos/dental/index.html', c: ['#0d3b66', '#c9f2e7', '#ff6b5b'] },
  { g: 'Farmacia', n: 'Farmacia Cerquita', d: 'Buscador tipo app, pedido a domicilio con receta y turno del consultorio.', url: '/demos/farmacia/index.html', c: ['#00a650', '#ffffff', '#1565c0'] },
  { g: 'Taquería', n: 'Taquería La Lumbre', d: 'Menú donde el cliente arma su pedido y lo manda.', url: '/demos/taqueria/index.html', c: ['#c8102e', '#ffd23f', '#2a9d4b'] },
  { g: 'Ferretería y tlapalería', n: 'Ferretería El Martillo', d: 'Estilo industrial de catálogo, con buscador y cotizador por WhatsApp.', url: '/demos/ferreteria/index.html', c: ['#24282c', '#efeeea', '#f26a1b'] },
  { g: 'Gimnasio', n: 'Gimnasio Fuerza Norte', d: 'Oscuro y de alto impacto, con calculadora de plan y tabla de clases.', url: '/demos/gimnasio/index.html', c: ['#0d0d0f', '#f4f4f5', '#ff2e2e'] },
  { g: 'Tatuajes y piercing', n: 'Tinta del Cerro', d: 'Hoja de flash, cotizador por tamaño y zona, y lista de piercings.', url: '/demos/tatuajes/index.html', c: ['#141210', '#ece4d4', '#c8241b'] },
  { g: 'Despacho jurídico', n: 'Montes Arriaga Abogados', d: 'Sobrio, tipo membrete, con asistente que orienta la primera consulta.', url: '/demos/juridico/index.html', c: ['#ffffff', '#121212', '#9a7b3c'] },
  { g: 'Escuela', n: 'Colegio Ameyalli', d: 'Niveles con cuotas, requisitos y recorridos.', url: '/demos/escuela/index.html', c: ['#2f80ed', '#ffc83d', '#e63946'] },
];
