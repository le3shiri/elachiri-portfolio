/**
 * Spanish text of every project. Same facts as projects.ts, translated: only the
 * words change here. Stack, links, images and numbers stay in projects.ts.
 */
import { projects, archive, type Project } from './projects';
import type { Lang } from '../i18n/routes';
import { routes } from '../i18n/routes';

type Text = Pick<Project, 'kicker' | 'role' | 'type' | 'summary' | 'intro' | 'built'> & {
  facts?: Project['facts'];
  story?: Project['story'];
  alt: string;
  note?: string;
  repoLabels?: string[];
};

const es: Record<string, Text> = {
  'projecteur-logo-intranet': {
    kicker: 'La plataforma interna que mueve un negocio de proyectores de logo, de la primera llamada al último pago',
    role: 'Full-stack en solitario: modelo de datos, back end, interfaz y despliegue',
    type: 'CRM B2B + intranet de operaciones',
    summary:
      'Una intranet en Laravel 12 para un fabricante marroquí de proyectores LED de logo. Cubre prospección, pedidos, documentos legales bilingües, comisiones de agentes, logística y un catálogo VIP de recompra. La hice yo solo, junto con la tienda pública.',
    intro: [
      'Projecteur LOGO vende proyectores LED que proyectan el logo de una marca en la acera o en la fachada. Detrás de la tienda, el equipo necesitaba un único sitio para seguir cada pedido: primera llamada, anticipo, prueba del logo, taller, transportista y pago final.',
      'Diseñé y construí toda la plataforma yo solo: el modelo de datos, las reglas de negocio, la interfaz y el despliegue en Hostinger. También hice la tienda pública en Next.js que le envía los contactos.',
    ],
    built: [
      { title: 'Ciclo del pedido', text: 'Los pedidos pasan por pendiente, confirmado, en preparación, enviado, entregado y cancelado. La plataforma controla los anticipos en efectivo y por transferencia, el saldo pendiente y el albarán del transportista de cada uno.' },
      { title: 'Estudio de documentos', text: 'Presupuestos, facturas y albaranes con vista previa en directo, líneas editables con impuestos calculados y un interruptor para cada bloque. El árabe sale bien unido en el PDF (ArPHP) y los importes se escriben en letras.' },
      { title: 'Catálogo VIP de recompra', text: 'Un enlace protegido con token para clientes cuyo primer pedido ya se entregó. Tiene un descuento en dos niveles con cuenta atrás, deja elegir un logo para cada proyector y muestra un calculador de ahorro que se actualiza al elegir.' },
      { title: 'Agentes y comisiones', text: 'Las comisiones se calculan solas en cada pedido cerrado. Cada agente solo ve sus pedidos y sus clientes, y una matriz de permisos detallada cubre todos los roles.' },
      { title: 'CRM', text: 'Fichas de cliente con datos de empresa, historial completo de pedidos y los logos archivados para recompras rápidas. Listas de hasta 200 filas por página, con búsqueda y filtros.' },
      { title: 'Portal de proveedor', text: 'Una vista reducida para el taller y el almacén. Da acceso directo al logo en alta resolución para el grabado láser y al albarán, con los estados de logística. No muestra márgenes, ingresos ni comisiones.' },
      { title: 'Marcador de prospección', text: 'Importar listas de contactos (CSV o Excel), asignarlas a campañas o agentes, llamar con botones de acción rápida, calificar cada contacto (nuevo, interesado, volver a llamar, no interesado, número erróneo, convertido) y programar rellamadas.' },
      { title: 'Gastos y rentabilidad', text: 'Los gastos de operación, como publicidad, transporte, material de taller, alquiler y sueldos, cada uno con su recibo y su categoría, alimentan una cifra de rentabilidad neta.' },
      { title: 'Catálogo de productos', text: 'Los seis modelos oficiales en tres gamas, cada uno con stock físico, precio de proveedor para el margen bruto, la comisión del agente y una ficha técnica descargable.' },
      { title: 'Archivo de empresa y formación', text: 'Un sitio central para documentos legales y administrativos y modelos de contrato, más un espacio de formación con guías de venta, respuestas a objeciones y vídeos para los agentes nuevos.' },
    ],
    facts: [
      { value: '11', label: 'módulos en una intranet' },
      { value: '4', label: 'roles con su propia vista' },
      { value: '3', label: 'documentos legales: presupuesto, factura y albarán' },
    ],
    story: {
      problem:
        'El equipo comercial trabajaba con llamadas, WhatsApp y hojas de cálculo. Los seguimientos se perdían, los anticipos y saldos se apuntaban a mano, las facturas se escribían una a una y la dirección no veía en qué punto estaba cada pedido entre el agente, el taller, el transportista y el cliente.',
      approach:
        'Antes de dibujar una pantalla, dibujé el negocio real: los estados reales de un pedido, los roles reales y los documentos que necesitan los clientes marroquíes. Primero el esquema, con pedidos, anticipos, clientes, logos, comisiones y productos. Después, cada página responde a una sola pregunta: quién necesita ver qué y en qué paso.',
      solution:
        'Una intranet en Laravel que sigue cada pedido desde la primera llamada hasta el pago final. Genera los documentos legales, paga a los agentes su comisión, da al taller justo el archivo que necesita para grabar e invita a los clientes ya servidos a volver con un catálogo privado y un descuento por tiempo limitado.',
      flow: ['Llamada al contacto', 'Pedido confirmado + 10 % de anticipo', 'Prueba del logo → lente grabada', 'Envío con albarán', 'Entrega + cobro del saldo', 'Comisión pagada', 'Enlace VIP de recompra'],
      roles: [
        { role: 'Superadministrador', text: 'Todo: finanzas, usuarios, permisos y estadísticas.' },
        { role: 'Agente comercial', text: 'Solo sus clientes, pedidos, comisiones y listas de prospección.' },
        { role: 'Proveedor / almacén', text: 'Solo logística: preparar el proyector y grabar la lente. Márgenes e ingresos ocultos.' },
        { role: 'Responsable de publicidad', text: 'Estadísticas de captación y gasto en anuncios.' },
      ],
      architecture: [
        { layer: 'Back end', tech: 'Laravel 12 · PHP 8.2', text: 'MVC con modelos Eloquent para pedidos, clientes, productos, comisiones, prospectos y gastos. Las reglas de negocio viven en el back end, no en la vista.' },
        { layer: 'Base de datos', tech: 'MySQL 8', text: 'Esquema relacional con integridad referencial e índices para las búsquedas diarias del equipo (código de pedido, nombre del cliente, teléfono, empresa).' },
        { layer: 'Documentos', tech: 'laravel-dompdf · ArPHP', text: 'Presupuestos, facturas y albaranes en PDF. Los nombres y direcciones en árabe pasan por ArPHP antes de generar el PDF para que las letras salgan unidas.' },
        { layer: 'Acceso', tech: 'spatie/laravel-permission', text: 'Cuatro roles y una matriz de permisos detallada. Los datos están separados: cada agente solo consulta sus registros.' },
        { layer: 'Importar / exportar', tech: 'maatwebsite/excel', text: 'Entran listas de prospectos, salen exportaciones financieras.' },
        { layer: 'Interfaz', tech: 'Blade · Tailwind CSS', text: 'Un tema oscuro propio pensado para usarse todo el día, con paginación de 15 a 200 filas y búsqueda instantánea en varios campos.' },
        { layer: 'Hosting', tech: 'Hostinger · cPanel', text: 'Despliegue en producción documentado paso a paso en el repositorio.' },
      ],
      challenges: [
        { challenge: 'El árabe se rompía en los PDF: DomPDF no une las letras árabes por sí solo.', resolution: 'Los nombres, empresas y direcciones en árabe pasan por el modelado de glifos de ArPHP antes de generar el PDF, así las facturas salen bien en las dos escrituras.' },
        { challenge: 'El taller necesita el pedido, pero no puede ver márgenes, ingresos ni comisiones.', resolution: 'Un portal de proveedor aparte con su propio rol. Muestra el logo en alta resolución, el albarán y tres estados de logística, y nada más.' },
        { challenge: 'Los clientes que repetían tenían que volver a enviar su logo para pedir un segundo proyector.', resolution: 'Los logos grabados se guardan en la ficha del cliente. El catálogo VIP ofrece “usar mi logo actual”, que lo toma del historial sin volver a subirlo.' },
        { challenge: 'Los documentos legales marroquíes necesitan bloques concretos: identificadores fiscales, anticipos, el importe en letras, sello y firma.', resolution: 'Un estudio de documentos con un interruptor por bloque, vista previa en directo, impuestos calculados y el total escrito en letras en francés.' },
      ],
      outcomes: [
        'Un único sitio desde la primera llamada hasta el pago final, en lugar de hojas de cálculo y chats.',
        'Documentos legales en segundos, en francés y en árabe.',
        'Cada rol ve exactamente lo que necesita y los márgenes quedan privados.',
        'Los clientes ya servidos tienen un motivo y un camino para pedir un segundo proyector.',
      ],
    },
    alt: 'Intranet de Projecteur LOGO: una factura bilingüe en francés y árabe del estudio de documentos, con el circuito del pedido',
    repoLabels: ['Repositorio de la intranet', 'Repositorio de la tienda'],
  },

  'gobo-africa': {
    kicker: 'Una tienda online bilingüe y el CRM que hay detrás, para un fabricante de proyectores de luz',
    role: 'Full-stack: web, CRM, documentación y despliegue',
    type: 'Tienda online + CRM',
    summary:
      'Una web en Next.js en francés y árabe que vende proyectores gobo LED a tiendas, casas y fábricas, conectada a un CRM en Laravel donde el equipo sigue cada pedido, presupuesto y pago. Las dos aplicaciones viven en un solo repositorio y en un solo plan de Hostinger.',
    intro: [
      'Gobo Africa vende proyectores que dibujan con luz un logo, un motivo o una señal de seguridad en el suelo o en la pared. A la misma marca llegan dos compradores muy distintos: fábricas que necesitan señales de seguridad y un presupuesto, y tiendas, cafeterías y casas que quieren un logo de luz y un precio.',
      'Hice la web pública en Next.js y el CRM en Laravel, escribí la documentación de los dos y los desplegué en hosting compartido. La web envía cada pedido y cada solicitud de presupuesto al CRM, y el equipo cambia los textos y las fotos de la web desde el CRM, sin desarrollador.',
    ],
    built: [
      { title: 'Dos espacios en una web', text: 'Una pantalla de entrada lleva a las fábricas a un espacio solo con solicitudes de presupuesto y sin precios, y a tiendas y casas a un espacio con catálogo y carrito. Es un solo código con un modo, no dos webs.' },
      { title: 'Francés y árabe', text: 'Cada página existe en los dos idiomas. Las páginas en árabe empiezan por /ar y van de derecha a izquierda. El botón de idioma deja al visitante en la misma página.' },
      { title: 'Carrito y pago contra reembolso', text: 'Cada proyector del carrito lleva su propio logo: subido en el momento o enviado después por WhatsApp. El servidor vuelve a leer los precios antes de aceptar un pedido.' },
      { title: 'Pedidos que nunca se pierden', text: 'Cada pedido se escribe primero en disco, después se envía al CRM y se reenvía hasta que el CRM lo acepta. El cliente siempre recibe una referencia, aunque el CRM vaya lento o esté caído.' },
      { title: 'Editor visual', text: 'Desde el CRM, el equipo abre la web en un editor, hace clic en un texto o una foto, lo cambia y publica. Los visitantes no ven nada hasta pulsar “Publier”.' },
      { title: 'El CRM', text: 'Pedidos con anticipos y saldos, clientes, productos, comisiones de agentes, pedidos a proveedores, un marcador de prospección, gastos y un catálogo privado de recompra para clientes ya servidos.' },
      { title: 'Buscadores y redes', text: 'Título, descripción, dirección canónica y enlaces de idioma en cada página, precios de producto enviados a Google, un sitemap con los dos idiomas, cabeceras de seguridad y un 404 real para las páginas que no existen.' },
      { title: 'Preguntar a los datos', text: 'Un conector de solo lectura permite a un administrador hacer preguntas a Claude sobre ventas y clientes, por ejemplo qué ciudades piden más, para planificar anuncios. El acceso se aprueba en el CRM y se puede cortar al momento.' },
    ],
    facts: [
      { value: 'FR + AR', label: 'todas las páginas, el árabe de derecha a izquierda' },
      { value: '2', label: 'aplicaciones en un repositorio: web y CRM' },
      { value: '82', label: 'tests automáticos en el CRM' },
    ],
    story: {
      problem:
        'Una sola página de inicio no podía servir a la vez al jefe de una fábrica que busca señales de seguridad en el suelo y al dueño de una cafetería que quiere su logo en la puerta. Los pedidos llegaban por teléfono y WhatsApp, el CRM estaba en un hosting compartido que puede ir lento y cada cambio de texto o de foto necesitaba un desarrollador.',
      approach:
        'Escribí los dos tipos de comprador y lo que cada uno no debe ver nunca, y después las decisiones que salen de ahí, como registros de decisión cortos: dos espacios en una web, pedidos escritos en disco antes de enviarse, y solo el servidor habla con el CRM. El código siguió esas decisiones.',
      solution:
        'Una web rápida y bilingüe con dos espacios, un carrito donde cada proyector lleva su logo y un circuito de pedidos que insiste hasta que el CRM tiene el pedido. Detrás, un CRM donde el equipo sigue cada venta y edita la web en el sitio.',
      flow: ['El visitante elige fábrica o decoración', 'Presupuesto o carrito', 'Un logo por proyector', 'Pedido guardado y enviado', 'Pedido en el CRM', 'Anticipo y entrega', 'Saldo y comisión'],
      architecture: [
        { layer: 'Web', tech: 'Next.js 16 · React 19 · TypeScript', text: 'Páginas App Router en francés y árabe, server actions para pedidos y presupuestos, y Tailwind CSS 4. Fotos ligeras y sin vídeo, para que vaya rápida en un móvil con mala conexión.' },
        { layer: 'Bandeja de salida', tech: 'Node · archivos en disco', text: 'Pedidos y solicitudes se escriben en una carpeta fuera de la aplicación, se envían y se reintentan. El CRM reconoce los ID que ya tiene, así un reintento nunca duplica nada.' },
        { layer: 'CRM', tech: 'Laravel 12 · PHP 8.2 · MySQL', text: 'Pedidos, pagos, clientes, productos, comisiones, pedidos a proveedores, prospectos y contenido de la web, con roles y una matriz de permisos.' },
        { layer: 'Web ↔ CRM', tech: 'API entre servidores', text: 'Solo el servidor de la web llama al CRM, con una clave compartida. El navegador nunca ve la clave ni la dirección del CRM.' },
        { layer: 'Paquete de marca', tech: 'Una carpeta', text: 'Textos, productos, fotos y ajustes de marca viven en una carpeta que el build copia en su sitio.' },
        { layer: 'Hosting', tech: 'Hostinger · GitHub Actions', text: 'Las dos aplicaciones en un plan de hosting compartido. La CI compila la web y pasa la auditoría y el lint en cada push.' },
      ],
      challenges: [
        { challenge: 'El hosting compartido no tiene servicio de colas ni Redis, y el CRM puede caerse un minuto. Un pedido perdido es una venta perdida.', resolution: 'Una bandeja de salida en disco: escribir primero, enviar y reintentar hasta que se acepte. Los dos extremos son idempotentes, así los reintentos son seguros.' },
        { challenge: 'Los compradores de fábrica no deben ver los precios de la tienda, y los de la tienda no deben perderse entre páginas industriales.', resolution: 'Dos espacios en un solo código. El espacio de fábricas no tiene carrito ni precios, solo un formulario de presupuesto con una foto del lugar.' },
        { challenge: 'El árabe no es una pasada de traducción: el diseño, los números y los formularios van de derecha a izquierda.', resolution: 'Cada página se construyó para las dos direcciones desde el principio, y los mensajes de validación vuelven en el idioma del visitante.' },
        { challenge: 'El equipo quería cambiar textos y fotos sin esperar a un desarrollador, pero sin romper el diseño.', resolution: 'Un editor visual que se abre desde el CRM con un enlace de cinco minutos. Cambian los textos y las fotos, el diseño queda fijo y nada es público hasta que se publica.' },
      ],
      outcomes: [
        'Los pedidos y presupuestos llegan al CRM con referencia, aunque el CRM estuviera caído en ese momento.',
        'Una web sirve a dos compradores muy distintos en dos idiomas.',
        'El equipo actualiza textos, fotos, precios y promociones por su cuenta.',
        'Cada función, decisión y paso de despliegue está documentado en el repositorio.',
      ],
    },
    alt: 'Pantalla de entrada de Gobo Africa: una nave industrial con una señal de seguridad proyectada y una puerta marroquí con un motivo proyectado',
    note: 'En el móvil, el botón de WhatsApp y “enviar mi logo” quedan abajo en cada página de producto.',
  },

  spapos: {
    kicker: 'Punto de venta, reservas e informes para un centro de belleza en Tánger',
    role: 'Desarrollo full-stack y despliegue',
    type: 'TPV + back office',
    summary:
      'Un punto de venta y back office en Laravel para Mariposa Beauty Center SPA, en Tánger. El personal entra con un PIN, vende tratamientos, packs y productos, reserva citas en un calendario, imprime recibos y sigue las cifras. La interfaz está en inglés, neerlandés y darija marroquí.',
    intro: [
      'Un centro de belleza vende dos cosas a la vez: tiempo en una cabina y productos en una estantería. La recepción tiene que tomar una reserva, cobrar una venta e imprimir un recibo en segundos, y la dueña necesita saber por la noche qué ha entrado, qué ha salido y qué tratamientos se venden.',
      'Hice la caja, el calendario de reservas, el catálogo, el stock, los gastos y los informes, con roles para la dueña, la recepción y el administrador, y lo desplegué en Hostinger. Las capturas usan datos de demostración inventados.',
    ],
    built: [
      { title: 'Caja', text: 'Tratamientos, packs y productos en una sola pantalla, con selector de cliente, campo de descuento y pago en efectivo o con tarjeta.' },
      { title: 'Acceso con PIN', text: 'El personal entra con un PIN de cuatro cifras en un teclado, lo bastante rápido para una pantalla compartida en recepción.' },
      { title: 'Recibos y facturas', text: 'Un recibo a la medida de una impresora térmica con el logo del spa, y facturas imprimibles con sus pagos.' },
      { title: 'Reservas', text: 'Citas por cliente, tratamiento y hora, con calendario mensual, semanal y diario y una vista de tabla con filtros.' },
      { title: 'Packs y catálogo', text: 'Tratamientos agrupados en categorías y combinados en packs con su propio precio y duración.' },
      { title: 'Stock', text: 'Productos con movimientos de stock, ajustes manuales e importación y exportación en CSV.' },
      { title: 'Clientes y fidelidad', text: 'Fichas de cliente con sus reservas, el total gastado y puntos de fidelidad.' },
      { title: 'Informes', text: 'Evolución de ingresos, mejores tratamientos, gastos, un informe por empleada de recepción y exportación a CSV.' },
      { title: 'Roles', text: 'Administrador, dueña y recepción, cada uno con su panel y una lista de permisos por rol.' },
      { title: 'Tres idiomas', text: 'Inglés, neerlandés y darija marroquí, que se cambian desde la barra superior.' },
    ],
    facts: [
      { value: '3', label: 'roles con su propio panel' },
      { value: '3', label: 'idiomas de interfaz, darija incluida' },
      { value: '57', label: 'rutas' },
    ],
    alt: 'Panel de administración de SpaPOS con ingresos, reservas y un gráfico de siete días (datos de demostración)',
    note: 'La dueña mira las cifras del día desde el móvil. Todos los nombres y cifras son datos de demostración inventados.',
  },

  uryce: {
    kicker: 'Una plataforma de gestión para agencias de alquiler de coches',
    role: 'Diseño y desarrollo',
    type: 'SaaS para agencias de alquiler',
    summary:
      'Uryce da a las agencias de alquiler un único sitio para reservas, flota, recorrido del cliente y rendimiento de la agencia, preparado para crecer de una agencia a varias.',
    intro: [
      'Las agencias de alquiler suelen trabajar con hojas de cálculo sueltas y comprobaciones a mano, y el precio son las reservas duplicadas. Uryce reúne reservas, flota, páginas de marca de la agencia y finanzas en un solo panel.',
      'Cada paso, desde la primera consulta hasta la devolución de las llaves, queda registrado y actualiza lo que ve todo el equipo. Cuatro pasos sostienen el proceso: recoger la solicitud, comprobar la disponibilidad, confirmar y asignar al equipo, y cerrar con el historial completo.',
    ],
    built: [
      { title: 'Gestión de flota', text: 'Coches, documentos, fotos, disponibilidad, estado y seguimiento del mantenimiento.' },
      { title: 'Motor de reservas', text: 'Reservas sin solapes, validación de fechas y cambios de estado automáticos.' },
      { title: 'Web de la agencia', text: 'Páginas con la marca de la agencia que muestran la flota en directo y aceptan solicitudes de reserva.' },
      { title: 'Análisis financiero', text: 'Gastos, ingresos, suscripciones y rentabilidad.' },
    ],
    alt: 'Página de inicio de Uryce con una tarjeta de panel de operaciones en directo',
  },

  localmarket: {
    kicker: 'Tienda online, pedidos, stock y caja para una tienda de barrio',
    role: 'Desarrollador full-stack',
    type: 'Plataforma de gestión de comercio',
    summary:
      'Una tienda online, mesa de pedidos, almacén de dos canales y caja con códigos de barras para una tienda de barrio en Barcelona. Hecha para la asignatura de Entornos de Desarrollo y respaldada por 341 tests automáticos.',
    intro: [
      'LocalMarket es un proyecto de la asignatura de Entornos de Desarrollo (primer curso de DAM/DAW). El encargo era toda la operación de una tienda real, no una demo: pedidos por web, teléfono y WhatsApp, una tienda física y un canal online que comparten stock.',
      'Los perecederos llevan lotes y fechas de caducidad. Sale primero el lote que caduca antes (FEFO) y los lotes caducados se bloquean para que no se vendan. Las operaciones sensibles van a un registro de auditoría donde cada entrada se encadena con hashes SHA-256, así se detecta cualquier edición o borrado.',
    ],
    built: [
      { title: 'Tienda y pedidos', text: 'Búsqueda, disponibilidad en tiempo real, carrito y pago. El cliente puede repetir un pedido anterior a los precios de hoy y seguir su estado en directo. El personal ve los pedidos de web, teléfono y WhatsApp en un mismo tablero.' },
      { title: 'Almacén de dos canales', text: 'Un stock para la tienda física y otro para online, con un reparto configurable. Entradas, mermas, recuentos y traspasos pasan por un libro de movimientos que también genera listas de reposición.' },
      { title: 'Caja / TPV', text: 'Lectura de códigos EAN-13, artículos por unidad o por peso, IVA desglosado al 4, 10 y 21 %, efectivo con cambio o tarjeta, y ticket imprimible.' },
      { title: 'Informes y exportaciones', text: 'Ventas por día, semana o mes con neto e IVA, y los más vendidos con tendencia. Cada pantalla exporta a CSV y cada exportación queda registrada.' },
      { title: 'Registro de auditoría a prueba de manipulación', text: 'Las operaciones se guardan en un registro encadenado con hashes SHA-256, y las acciones sensibles se marcan.' },
      { title: 'Copias de seguridad y CI', text: 'Copias diarias comprimidas con rotación y una restauración probada. GitHub Actions pasa los tests en SQLite y MariaDB.' },
    ],
    facts: [
      { value: '341', label: 'tests automáticos' },
      { value: '147', label: 'commits' },
      { value: 'SHA-256', label: 'registro de auditoría encadenado' },
    ],
    alt: 'LocalMarket: estados de pedido y un libro de stock, presentados como un ticket impreso',
    repoLabels: ['Repositorio'],
  },

  riskhunter: {
    kicker: 'Un juego web que enseña Prevención de Riesgos Laborales (PRL) en español',
    role: 'Diseño y desarrollo, por encargo',
    type: 'Juego formativo',
    summary:
      'Un juego interactivo en español sobre Prevención de Riesgos Laborales. El jugador inspecciona una oficina, una fábrica o una obra contra reloj, encuentra los peligros y responde una pregunta de prevención por cada uno.',
    intro: [
      'La formación en riesgos laborales suele ser una presentación que nadie recuerda. RiskHunter la convierte en una inspección: un lugar de trabajo ilustrado esconde peligros, como un cable suelto en una zona de paso o una salida de emergencia bloqueada, y el jugador tiene que encontrarlos antes de que acabe el tiempo.',
      'Cada peligro abre una explicación corta y una pregunta tipo test sobre la medida preventiva correcta. El juego se hizo por encargo, en español, con una sección para aprender y un aviso claro de que no sustituye la formación obligatoria de la Ley 31/1995.',
    ],
    built: [
      { title: 'Tres lugares de trabajo', text: 'Oficina, fábrica y obra, cada uno dibujado como una escena con sus propios peligros.' },
      { title: 'Tres niveles', text: 'Fácil, medio y difícil: 5, 7 o 10 peligros ocultos en 60, 90 o 120 segundos.' },
      { title: 'Puntuación', text: '100 puntos por peligro encontrado, 50 por respuesta correcta y 200 de bonus por encontrarlos todos antes de que acabe el tiempo.' },
      { title: 'Una pregunta por peligro', text: 'Cada peligro explica el riesgo y pide la medida preventiva correcta entre cuatro respuestas.' },
      { title: 'Aprender y reglas', text: 'Una sección de prevención para leer antes de jugar, el reglamento completo y un historial de partidas.' },
      { title: 'Un solo archivo', text: 'Todo el juego se entrega como un único archivo HTML, con sonido y modo pantalla completa, así cualquier hosting estático puede servirlo.' },
    ],
    facts: [
      { value: '3', label: 'lugares de trabajo para inspeccionar' },
      { value: '3', label: 'niveles de dificultad' },
      { value: '1', label: 'archivo HTML, sin servidor' },
    ],
    alt: 'Escena de oficina de RiskHunter con peligros por encontrar: un cable suelto, suelo mojado y una salida bloqueada',
    note: 'El juego también funciona en el móvil, para una partida rápida entre dos sesiones de un curso.',
  },

  'luxe-beauty-lounge': {
    kicker: 'Web y reservas para un spa en Tánger',
    role: 'Diseño y desarrollo',
    type: 'Web de marca',
    summary:
      'Una web oscura con detalles dorados para un spa de bienestar en Tánger: páginas de servicios, packs, reservas, galería, carta de precios y una página de administración.',
    intro: [
      'El spa quería una web tan tranquila como sus cabinas. Usa marcos de imagen en arco, una paleta contenida y una serif editorial, con animaciones en Framer Motion.',
      'Detrás de las páginas de marca hay una página dinámica por servicio, packs, un flujo de reserva, una galería, una carta de precios, vistas privadas de precios pensadas para Instagram y una página de administración.',
    ],
    built: [
      { title: 'Catálogo de servicios', text: 'Cada tratamiento tiene su propia ruta dinámica, además de los packs y una carta de precios completa.' },
      { title: 'Reservas', text: 'Una página de reserva enlazada desde cada servicio.' },
      { title: 'Precios para redes', text: 'Páginas privadas de carta y precios con formato para compartir en Instagram.' },
    ],
    alt: 'Inicio de Luxe Beauty Lounge con tres fotos en arco del spa',
    repoLabels: ['Repositorio'],
  },

  'la-aguja-de-oro': {
    kicker: 'Web con SEO local para un taller de costura en Avilés',
    role: 'Diseño y desarrollo',
    type: 'Web de negocio local',
    summary:
      'Una web rápida en Next.js, pensada primero para el SEO, para un maestro sastre de Avilés (Asturias): páginas de servicios, galería de antes y después, preguntas frecuentes y contacto directo por WhatsApp.',
    intro: [
      'Un taller de costura con más de 30 años de oficio vive de la gente que pasa y de la búsqueda local. La web hace una sola promesa en la primera pantalla, presupuesto al momento y sin cita, y todos los caminos llevan a WhatsApp.',
      'Cada servicio tiene su propia ruta estática. El sitemap, el robots, el manifest y la imagen Open Graph se generan en el código.',
    ],
    built: [
      { title: 'Rutas por servicio', text: 'Una página para cada arreglo, generada desde una sola fuente de datos.' },
      { title: 'SEO generado', text: 'sitemap.ts, robots.ts, manifest.ts y una imagen Open Graph generada.' },
      { title: 'Antes y después', text: 'Una galería que enseña el trabajo en sí.' },
    ],
    alt: 'Inicio de La Aguja de Oro con el sastre trabajando',
    repoLabels: ['Repositorio'],
  },
};

const archiveTypes: Record<string, string> = {
  'Projecteur LOGO Storefront': 'Tienda en árabe RTL (Next.js)',
  'iRide Morocco': 'Blog editorial de motos',
  'Fluxence / IBC': 'Panel de un marketplace B2B',
  'Vintage Tanger': 'Carta de cafetería y restaurante',
  'Ladrissi Com': 'Visitas virtuales 360°, en equipo (Next.js + Supabase)',
};

/** Projects in the given language, same order and data as projects.ts. */
export function getProjects(lang: Lang): Project[] {
  if (lang === 'en') return projects;
  return projects.map((p) => {
    const t = es[p.slug];
    if (!t) return p;
    const { alt, note, repoLabels, ...text } = t;
    return {
      ...p,
      ...text,
      visual: p.visual.kind === 'shot' ? { ...p.visual, alt, note: note ?? p.visual.note } : { ...p.visual, alt },
      repos: p.repos.map((r, i) => ({ ...r, label: repoLabels?.[i] ?? r.label })),
    };
  });
}

/** Archive rows in the given language; case studies point to the page in that language. */
export function getArchive(lang: Lang) {
  if (lang === 'en') return archive;
  const list = getProjects(lang);
  return archive.map((a) => {
    const p = list.find((x) => a.href === `/work/${x.slug}`);
    if (p) return { ...a, type: p.type, href: routes.es.caseStudy(p.slug) };
    return { ...a, type: archiveTypes[a.title] ?? a.type };
  });
}
