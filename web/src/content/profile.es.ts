import type { Profile } from './types';

/* `facts` se lee por POSICIÓN desde tools/cv/src/build.ts, no por etiqueta: reordenar
   este array cambia lo que sale impreso en el CV. */
export const es = {

  name: 'Wilfred Morales',
  role: 'Desarrollador backend',
  stack: 'PHP · Laravel · PostgreSQL · Python',
  credential:
    'Lógica de negocio configurable, integraciones con servicios externos y procesos por lotes, en producción.',
  availability: 'Desarrollador backend freelance · Abierto a empleo o contratos, en remoto o en Bogotá',
  trajectory: 'Bogotá, Colombia · Remoto, híbrido o presencial (GMT-5)',
  heroSlogan: { start: 'Ideas', link: 'hechas', end: 'Producto' },
  location: 'Bogotá, Colombia',
  email: 'wilfred3019@gmail.com',
  phone: '+57 322 310 3476',
  repoUrl: 'https://github.com/wilfred524/portfolio',
  siteUrl: 'https://portfolio-wilfred524.vercel.app',
  cv: { label: 'Descargar CV', url: '/Wilfred-Morales-Desarrollador-Backend.pdf' },
  colophon:
    'React y TypeScript, sin librería de animación: el campo de partículas es canvas 2D y muestrea la tipografía del propio documento para formar cada titular. Un único archivo de perfil surte la página, el CV en PDF y lo que el asistente sabe. El asistente corre en Python sobre funciones serverless. El código está público.',
  facts: [
    {
      id: 'education',
      label: 'Formación',
      value:
        'Ingeniería Informática, Universidad Nacional Experimental del Táchira (UNET), en curso.',
    },
    {
      id: 'languages',
      label: 'Idiomas y certificaciones',
      value:
        'Español nativo · Inglés B2 (EF SET) · Google Cloud Fundamentals y Claude Code · Preparando Google Cloud ACE',
    },
    {
      id: 'mode',
      label: 'Modalidad',
      value:
        'Remoto, híbrido o presencial en Bogotá · GMT-5 · Contratación local en Colombia o internacional.',
    },
    {
      id: 'domain',
      label: 'Dominio',
      value:
        'Crédito por libranza: préstamos con descuento directo de nómina, un sector regulado en Colombia (Ley 1527).',
    },
  ],
  skillGroups: [
    {
      area: 'Backend',
      items: [
        'PHP',
        'Laravel',
        'Eloquent ORM',
        'Laravel Queues',
        'Composer',
        'APIs REST',
        'Python',
        'FastAPI',
        'Node.js',
        'Arquitectura por capas',
      ],
    },
    {
      area: 'Bases de datos',
      items: [
        'PostgreSQL',
        'MySQL',
        'SQL',
        'Supabase',
        'Modelado de datos y migraciones',
        'Optimización de consultas e índices',
      ],
    },
    {
      area: 'Seguridad y control de accesos',
      items: [
        'Spatie Laravel Permission',
        'RBAC',
        'MFA',
        'Gestión de sesiones',
        'Row Level Security (RLS)',
        'Snyk',
        'Gitleaks',
        'reCAPTCHA Enterprise',
      ],
    },
    {
      area: 'Automatización e IA',
      items: ['Desarrollo asistido por IA', 'OpenAI API', 'API de DeepSeek', 'n8n', 'Webhooks'],
    },
    {
      area: 'Frontend',
      items: ['Vue.js 3', 'Inertia.js', 'Blade', 'Tailwind CSS', 'Vite'],
    },
    {
      area: 'Infraestructura y nube',
      items: [
        'Docker',
        'Docker Compose',
        'Linux',
        'Bash',
        'Nginx',
        'Google Cloud (GCP)',
        'AWS',
        'AWS S3',
        'Vercel',
        'Certbot',
      ],
    },
    {
      area: 'Proceso',
      items: ['Git', 'GitHub', 'Pull requests', 'GitHub Actions', 'CI/CD', 'PHPUnit', 'Scrum', 'Metodologías ágiles'],
    },
  ],
  employments: [
    {
      id: 'freelance',
      employer: 'Freelance',
      tagline:
        'Desarrollo por encargo, en remoto.',
      role: 'Desarrollador backend',
      period: 'Ago 2026 – actualidad',
      mode: 'Remoto',
    },
    {
      id: 'gaf',
      employer: 'GAF Technology Solutions',
      tagline:
        'Fintech de crédito por libranza. Equipo de tecnología de 4 personas. Flujo con Git por ramas y pull requests, en sprints (Scrum). Además del backend, construí el frontend de mis módulos en Vue.js e Inertia.js, y casi todo el de CK Comercializadora, empresa del mismo grupo.',
      role: 'Desarrollador backend',
      period: 'Oct 2025 – Jul 2026',
      mode: 'Contrato por obra o labor · Remoto, Colombia',
    },
  ],
  projectGroups: [
    {
      category: 'Plataforma GAF',
      employmentId: 'gaf',
      items: [
        {
          id: 'rules-engine',
          diagram: 'rules-engine.html',
          title: 'Motor de reglas de crédito',
          summary:
            'Las políticas de crédito viven como datos en PostgreSQL, no como código: negocio ajusta un límite de plazo sin esperar un despliegue.',
          body: {
            problem:
              'Cambiar una política de crédito exigía un despliegue: el área de negocio no podía ajustar un límite de plazo o una condición de embargo sin pasar por desarrollo.',
            hard:
              'Modelé los datos y traduje las reglas de negocio a un esquema de políticas en PostgreSQL (elegibilidad, embargos, límites de plazo, requisitos laborales y financieros por pagaduría), de modo que el código no sabe cuáles son las reglas, solo cómo aplicarlas. Sobre esa base implementé la evaluación completa: cálculo de capacidad de endeudamiento según la Ley 1527 (libranzas) y la Ley 50 para activos y pensionados, criterios de decisión, reglas especiales, reevaluación de solicitudes y las validaciones de front-end y back-end.',
            result:
              'El área de negocio ajusta parámetros sin tocar código ni esperar despliegue, y cada solicitud queda trazada al asesor que la originó. La API REST de envío la construyó un compañero; reestructuré el cuerpo de sus peticiones varias veces conforme cambiaba el modelo.',
          },
          tags: ['Laravel', 'Vue.js', 'Inertia.js', 'PostgreSQL'],
        },
        {
          id: 'scoring',
          diagram: 'scoring.html',
          title: 'Proceso mensual de puntaje crediticio',
          summary:
            'Un contenedor con cron mensual saca los datos de PostgreSQL, ejecuta el modelo de riesgo y carga los resultados sin intervención manual.',
          metrics: [
            { value: '320.000+', label: 'personas por corrida' },
            { value: '5.000', label: 'filas por bloque' },
          ],
          body: {
            problem:
              'Un modelo de riesgo vivía en un script del área de riesgo, sin forma de llegar a producción.',
            hard:
              'Lo empaqueté en un contenedor con cron mensual: extrae de PostgreSQL, ejecuta el modelo, comprueba que el artefacto se haya regenerado antes de seguir adelante y carga en bloques de 5.000 para acotar el tamaño de cada sentencia. El proceso es idempotente y reanudable, y descarta las filas inválidas sin abortar la carga entera.',
            result:
              'El modelo no es mío; la tubería que lo pone en producción sí. Más de 320.000 personas distintas quedan puntuadas en cada corrida, sin intervención manual.',
          },
          tags: ['Python', 'PostgreSQL', 'Docker', 'Laravel'],
        },
        {
          id: 'query-optimization',
          diagram: 'query-optimization.html',
          title: 'Optimización de consultas en producción',
          summary:
            'Una consulta que tardaba entre 20 y 30 segundos y acababa en timeout, resuelta con filtros previos, índices y paginación.',
          metrics: [
            { value: '3-6 s', label: 'antes 20-30 s' },
            { value: '0', label: 'timeouts' },
          ],
          body: {
            problem:
              'Una consulta que cruzaba varias tablas tardaba entre 20 y 30 segundos en devolver los datos, y con volúmenes altos terminaba en timeout: la pantalla que dependía de ella quedaba inservible justo cuando más registros había.',
            hard:
              'No reescribí la consulta entera: separé las tres causas y ataqué cada una. Apliqué filtros previos para que el cruce no partiera del conjunto completo, creé índices sobre los campos que participaban en los cruces y en los filtros, y paginé la respuesta para que la carga dejara de traerlo todo de golpe.',
            result:
              'Los tiempos bajaron a entre 3 y 6 segundos según el tamaño de la respuesta, y los timeouts desaparecieron.',
          },
          tags: ['PostgreSQL', 'SQL', 'Laravel', 'Eloquent ORM'],
        },
        {
          id: 'esignature',
          diagram: 'esignature.html',
          title: 'Firma electrónica con validación de identidad',
          summary:
            'Un documento de 24 páginas que se llenaba a mano, ahora generado desde plantillas y firmado tras verificar la identidad del cliente.',
          metrics: [
            { value: '24', label: 'páginas antes a mano' },
            { value: '20 min', label: 'trámite completo' },
          ],
          body: {
            problem:
              'El módulo anterior estaba en desuso y el documento, de 24 páginas, se llenaba a mano. Construí el módulo desde cero: ahora se genera automáticamente desde plantillas, con una plantilla distinta por producto.',
            hard:
              'Lo difícil no es firmar: es que todo encaje antes de firmar. El asesor aprueba un borrador, se validan los datos del cliente contra TransUnion y la identidad se verifica por OTP o KBA. Diseñé el flujo como una máquina de estados sobre las respuestas asíncronas de la API REST del proveedor, para que un proceso largo termine siempre en un documento válido o en un error que el usuario pueda resolver.',
            result:
              'El proveedor devuelve el documento firmado con su hash, queda la trazabilidad de la transacción y el respaldo en S3. El trámite completo se cierra en unos 20 minutos, frente a un llenado manual de 24 páginas.',
          },
          tags: ['Laravel', 'Vue.js', 'Python', 'TransUnion', 'AWS S3'],
        },
        {
          id: 'access-control',
          diagram: 'access-control.html',
          title: 'Control de accesos y permisos',
          summary:
            'Árbol de permisos sobre 17 módulos, hasta el nivel de opción y subproceso, con los usuarios y roles existentes migrados sin parar la operación.',
          metrics: [{ value: '17', label: 'módulos cubiertos' }],
          brief:
            'Construí el árbol de permisos de la plataforma sobre 17 módulos, con permisos a nivel de opción y de subproceso, blindé ruta a ruta y migré los usuarios y roles existentes al esquema nuevo sin interrumpir la operación. También implementé el MFA: al entrar desde un equipo nuevo se pide un código de un solo uso por correo, que expira en 15 minutos, y la confianza queda recordada por usuario y equipo.',
          tags: ['Spatie Permission', 'MFA', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'layered-migration',
          diagram: 'layered-migration.html',
          title: 'Migración a arquitectura por capas',
          summary:
            'Primera etapa de la migración de seis años de código, módulo a módulo, hasta dejar los controladores sin una sola consulta SQL en crudo.',
          metrics: [
            { value: '6 años', label: 'de código heredado' },
            { value: '3 meses', label: 'de trabajo' },
          ],
          brief:
            'Participé en la primera etapa de la migración de la plataforma, con seis años de código, hacia una arquitectura por capas, verificando módulo a módulo cada cambio antes de continuar y eliminando por completo las consultas SQL en crudo de los controladores. Tres meses de trabajo, con revisión del líder técnico en cada paso.',
          tags: ['Arquitectura por capas', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'infrastructure',
          diagram: 'infrastructure.html',
          title: 'Infraestructura y despliegue',
          summary:
            'La aplicación pasó de correr nativa a un contenedor en una instancia nueva de GCP, con nginx delante y migración en paralelo, sin cortar el servicio.',
          body: {
            problem:
              'La aplicación corría de forma nativa sobre la máquina, sin aislamiento entre el entorno y el código.',
            hard:
              'Dockericé la aplicación y la desplegué en una instancia nueva de GCP, con nginx como proxy inverso entre los contenedores y el host.',
            result:
              'Ejecuté la migración en paralelo: levanté y validé la instancia nueva con la anterior aún en producción, configuré el DNS del dominio y emití los certificados con Certbot hasta dejar la aplicación operando íntegramente sobre HTTPS. Sin interrupción del servicio.',
          },
          tags: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot'],
        },
      ],
    },
    {
      category: 'Proyectos freelance',
      employmentId: 'freelance',
      items: [
        {
          id: 'gestienda',
          diagram: 'gestienda.html',
          title: 'Gestienda',
          role: 'Proyecto freelance',
          period: 'Nov 2026 – actualidad',
          summary:
            'Plataforma para pequeños comercios: ventas a crédito, cobros e inventario, también sin conexión. En producción con un cliente real.',
          metrics: [{ value: 'Sin cuadernos', label: 'fiados, cobranzas y ventas en una pantalla' }],
          body: {
            problem:
              'El cliente llevaba todas sus cuentas en cuadernos: los fiados y las cobranzas eran lentos de seguir y propensos a errores, porque un abono o un límite pasado por alto no lo avisaba nadie.',
            hard:
              'Construí una PWA en React sobre Supabase con dos pilares: fiados (créditos con abonos y límites) y ventas con inventario de mostrador. Las reglas de saldo, límite y stock viven en PostgreSQL: un trigger calcula el saldo, el libro de movimientos es de solo inserción y se escribe únicamente por funciones con permisos por tienda. Sin conexión, cada operación se guarda en una cola local con un identificador único y se envía en orden al volver la red; reenviarla no la duplica.',
            result:
              'El cliente vende, cobra y revisa el estado diario de la tienda desde una sola pantalla, en una herramienta que lleva consigo: se instala en Android como app. Las migraciones de esquema se aplicaron en producción con respaldo previo y verificación de cada saldo antes y después.',
          },
          tags: ['React', 'JavaScript', 'PostgreSQL', 'Supabase', 'PWA'],
        },
        {
          id: 'cristal-lumired',
          diagram: 'cristal-lumired.html',
          title: 'Sitio web y cotizador para una vidriería (en desarrollo)',
          role: 'Proyecto freelance',
          period: 'Ago 2026 – actualidad',
          summary:
            'El cliente calculaba sus precios de ventanas, puertas y mamparas en un Excel. El cotizador reproduce esa planilla y da un precio sin dejar ver la lista.',
          metrics: [{ value: '898', label: 'celdas del Excel reproducidas' }],
          brief:
            'Construí el cotizador de una vidriería chilena a partir de la planilla de precios que el cliente mantenía. La extraje una sola vez a JSON, desplegando cada fórmula hasta dejarla escrita sobre medidas y costos fijos, y el motor, en Python y FastAPI, reproduce las 898 celdas que Excel había calculado. La landing y el cotizador, en Vue y Tailwind, están diseñados para ser públicos: salen prerenderizados y su API devuelve solo la combinación pedida, porque enviar la grilla habría entregado la lista de precios a cualquiera que abriera las herramientas del navegador.',
          tags: ['Python', 'FastAPI', 'Vue.js', 'Tailwind CSS', 'Vercel'],
        },
      ],
    },
  ],
  social: [
    { label: 'GitHub', url: 'https://github.com/wilfred524' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/wilfred-morales' },
  ],
  ui: {
    sections: {
      experience: 'Experiencia',
      skills: 'Habilidades',
      contact: 'Contacto',
      colophon: 'Cómo está hecho este sitio',
      profile: 'Perfil',
    },
    planes: {
      ariaLabel: 'Planos',
      previous: 'Plano anterior',
      next: 'Plano siguiente',
      threshold: 'Inicio',
      context: 'Contexto',
      data: 'Datos y decisión',
      platform: 'Plataforma',
      own: 'Proyectos freelance',
      stack: 'Stack',
      contact: 'Contacto',
      enter: 'Empezar',
      skipToWork: 'Ir al trabajo',
      documentMode: 'Modo documento',
      observatoryMode: 'Modo observatorio',
      skipToContent: 'Saltar al contenido',
      position: 'Vista {n} de {total}',
    },
    blocks: { problem: 'Problema', hard: 'Lo difícil', result: 'Resultado' },
    project: {
      open: 'Ver detalle',
      close: 'Cerrar',
      metrics: 'Cifras',
      stack: 'Tecnologías',
      visit: 'Ver el repositorio',
      diagram: 'Arquitectura',
      diagramHint:
        'Dentro del diagrama las flechas mueven la vista y + y − acercan. Pulsa Tab para volver a la página.',
      diagramOpen: 'Abrir el diagrama',
    },
    viewCode: 'Ver el código',
    chat: {
      title: 'Pregunta lo que la página no cuenta',
      intro:
        'Por qué tomó cada decisión, cómo trabaja y qué hay detrás de cada proyecto.',
      placeholder: 'Escribe tu pregunta',
      send: 'Enviar',
      thinking: 'Pensando',
      error: 'No he podido responder. Escríbele directamente a wilfred3019@gmail.com.',
      logLabel: 'Conversación con el agente',
      disclaimer: 'Responde un agente, no Wilfred. Puede equivocarse.',
      launcher: 'Pregunta al agente',
      closeLabel: 'Cerrar el chat',
      invite: '¿Algo que la página no cuenta? Pregúntamelo.',
      inviteDismiss: 'Descartar',
    },
  },
  site: {
    locale: 'es-CO',
    nav: {
      label: 'Principal',
      skip: 'Saltar al contenido',
      cases: 'Casos',
      more: 'Más trabajo',
      stack: 'Stack',
      agent: 'Agente',
      cv: 'CV en PDF',
      toDark: 'Cambiar a tema oscuro',
      toLight: 'Cambiar a tema claro',
    },
    hero: {
      status: 'Disponible: remoto, híbrido o presencial en Bogotá',
      techLabel: 'Tecnologías principales',
      tech: ['PHP', 'Laravel', 'PostgreSQL', 'Python'],
      primary: 'Ver los casos',
      secondary: 'Preguntar al agente',
    },
    figures: {
      title: 'En cifras',
      items: [
        {
          id: 'puntaje',
          display: '320.000+',
          to: 320000,
          suffix: '+',
          label: 'personas a las que un proceso automático recalcula el puntaje cada mes',
          source: 'Proceso de puntaje',
          href: '#trabajo',
        },
        {
          id: 'consultas',
          display: '39 s → 5 s',
          from: 39,
          to: 5,
          prefix: '39 s → ',
          suffix: ' s',
          label: 'de respuesta en una consulta que cruzaba grandes volúmenes de datos',
          source: 'Optimización de consultas',
          href: '#trabajo',
        },
        {
          id: 'firma',
          display: '24 → 0',
          from: 24,
          to: 0,
          prefix: '24 → ',
          label: 'páginas que se llenaban a mano en cada trámite de firma, y ahora ninguna',
          source: 'Firma electrónica',
          href: '#caso-firma',
        },
        {
          id: 'normalizacion',
          display: '137',
          to: 137,
          label: 'columnas descartadas, de 159, al normalizar una tabla plana',
          source: 'Normalización',
          href: '#caso-normalizacion',
        },
        {
          id: 'cotizador',
          display: '898',
          to: 898,
          label: 'celdas de Excel que el cotizador reproduce sin exponer la lista de precios',
          source: 'Cotizador',
          href: '#trabajo',
        },
      ],
    },
    cases: {
      label: 'Casos',
      stepLabel: 'Paso {n} de {total}',
      firma: {
        id: 'caso-firma',
        context: 'GAF Technology Solutions',
        title: 'Firma electrónica con validación de identidad',
        summary:
          'Un documento de 24 páginas que se llenaba a mano, ahora generado desde plantillas y firmado tras verificar la identidad del cliente.',
        steps: [
          {
            title: 'El problema',
            body: 'El módulo anterior había quedado en desuso, y el documento de 24 páginas se llenaba a mano en cada trámite.',
          },
          {
            title: 'Plantillas por producto',
            body: 'Construí el módulo desde cero: el documento se genera solo, con una plantilla distinta por producto, y una persona del equipo revisa y aprueba el borrador.',
          },
          {
            title: 'Lo difícil: que todo encaje antes de firmar',
            body: 'Los datos se contrastan con un proveedor externo de verificación y la identidad se confirma con un código de un solo uso o con preguntas que solo el titular sabe responder. Diseñé el flujo como una máquina de estados sobre las respuestas asíncronas del proveedor: termina siempre en un documento válido o en un error que el usuario puede resolver.',
          },
          {
            title: 'El resultado',
            body: 'El proveedor devuelve el documento firmado con una huella que prueba que no se alteró; cada paso queda registrado y una copia se respalda en S3. El trámite completo se cierra en unos 20 minutos.',
          },
        ],
        tags: ['Laravel', 'Vue.js', 'Python', 'TransUnion', 'AWS S3'],
        caption: 'Flujo de la firma',
        diagram: {
          aria: 'Diagrama: de 24 páginas a mano a un flujo de plantilla, borrador aprobado, verificación de datos e identidad, firma y respaldo',
          hojas: { cifra: '24', nota: 'páginas a mano' },
          plantilla: { titulo: 'Plantilla', sub: 'una por producto' },
          borrador: { titulo: 'Borrador', sub: 'revisado y aprobado' },
          verificacion: { titulo: 'Verificación', sub: 'proveedor externo' },
          identidad: { titulo: 'Identidad', sub: 'código o preguntas' },
          error: { titulo: 'Error resoluble', sub: 'vuelve al paso que falló' },
          firmado: { titulo: 'Firmado', sub: 'sellado, sin alterar' },
          respaldo: { titulo: 'AWS S3', sub: 'respaldo y registro' },
          tiempo: { cifra: '≈20 min', nota: 'el trámite completo' },
        },
      },
      normalizacion: {
        id: 'caso-normalizacion',
        context: 'GAF Technology Solutions',
        title: 'Normalización de la base de datos',
        summary:
          'Tablas planas y desordenadas convertidas en un modelo relacional, con un catálogo único y sin datos repetidos.',
        steps: [
          {
            title: 'El desorden',
            body: 'Una tabla plana con 159 columnas: el mismo dato guardado varias veces con otro nombre, columnas vacías y metadatos del sistema anterior.',
          },
          {
            title: 'Una decisión por columna',
            body: 'Revisé cada columna y le di un destino justificado: se migra, se fusiona o se descarta. 137 no pasaron al modelo nuevo; las que estaban vacías las rastreé hasta su fuente real.',
          },
          {
            title: 'Un catálogo único',
            body: 'Miles de códigos tenían varias descripciones distintas para lo mismo. Agrupé las variantes con expresiones regulares y con IA, y cada agrupación se aprobó con revisión manual antes de entrar al catálogo único: cada código, un solo concepto.',
          },
          {
            title: 'Tres fuentes, una tabla',
            body: 'Tres fuentes que guardaban movimientos de distinto tipo por separado confluyen en una sola tabla, que distingue cada tipo y se enlaza al resto del modelo por claves. El análisis, el modelo y los scripts de migración son míos.',
          },
        ],
        tags: ['PostgreSQL', 'SQL', 'Modelado de datos', 'Migraciones'],
        caption: 'De la tabla plana al modelo',
        diagram: {
          aria: 'Diagrama: una tabla plana de 159 columnas se clasifica, los códigos con varias descripciones se reducen a un catálogo único y tres fuentes confluyen en una sola tabla enlazada por claves',
          tablaNota: '159 columnas en una sola tabla plana',
          grupos: { conservan: 'se migran o fusionan', redundantes: 'redundantes', vacias: 'vacías o sin uso' },
          descartadas: { cifra: '137', nota: 'columnas descartadas, cada una con su motivo' },
          variantesNota: 'un mismo código, varias descripciones',
          conceptoNota: 'un código, un concepto',
          metodo: {
            nota: 'cómo se agruparon las variantes',
            regex: 'expresiones regulares',
            ia: 'IA',
            revision: 'revisión',
            aprobacion: 'cada agrupación, aprobada a mano',
          },
          fuentesNota: 'tres fuentes distintas',
          tabla: { titulo: 'Una sola tabla', sub: 'sin datos repetidos' },
          clavesNota: 'enlazada al resto del modelo por claves',
        },
      },
      reglas: {
        id: 'caso-reglas',
        context: 'GAF Technology Solutions y CK Comercializadora',
        title: 'Motor de reglas para las solicitudes de crédito',
        summary:
          'Las solicitudes dejaron de depender de la oficina: un formulario valida en vivo con reglas configurables y entrega los datos a GAF por API.',
        steps: [
          {
            title: 'El punto de partida',
            body: 'Las solicitudes solo se recibían en la oficina, y la información no estaba centralizada.',
          },
          {
            title: 'Reglas como datos',
            body: 'Construí desde cero un motor de reglas: quién puede solicitar, qué límites aplican y qué documentos se exigen en cada caso viven en PostgreSQL. El código no sabe cuáles son las reglas, solo cómo aplicarlas, y el formulario valida con ellas mientras se llena. El formulario también es mío, de la interfaz a las validaciones.',
          },
          {
            title: 'Entrega por API',
            body: 'Los datos llegan a GAF ya validados. La API de envío la creó un compañero; yo la hice crecer con el modelo: cambié el payload, añadí parámetros y la adapté cada vez que cambiaban las reglas.',
          },
          {
            title: 'El área de negocio decide sin desplegar',
            body: 'Los parámetros se editan en un módulo de GAF que también construí. Un cambio de límite llega al formulario sin tocar código ni esperar un despliegue.',
          },
        ],
        tags: ['Laravel', 'PostgreSQL', 'APIs REST', 'Vue.js', 'Inertia.js'],
        caption: 'Del formulario a GAF',
        diagram: {
          aria: 'Diagrama: de la ventanilla a un formulario que valida con un motor de reglas, envía los datos por API a GAF y aplica los parámetros que edita el área de negocio',
          ventanilla: { titulo: 'Ventanilla', sub: 'solicitudes solo en la oficina' },
          formulario: 'Formulario',
          checks: ['puede solicitar', 'dentro del límite', 'documentos completos'],
          motor: { titulo: 'Motor de reglas', sub: 'reglas como datos' },
          envio: 'POST validada',
          gaf: { titulo: 'GAF', sub: 'solicitud registrada' },
          parametros: { titulo: 'Módulo de parámetros', sub: 'lo edita el área de negocio' },
          sinDespliegue: 'sin despliegue',
          efecto: 'un límite cambia y el formulario lo aplica',
        },
      },
    },
    more: {
      title: 'Más trabajo',
      intro: 'Elige un proyecto para ver cómo está construido.',
      listLabel: 'Proyectos',
      projects: [
        {
          id: 'puntaje',
          name: 'Proceso de puntaje',
          figure: '320.000+',
          figureLabel: 'personas con el puntaje recalculado cada mes',
          line: 'Un modelo de puntaje llevado a producción con ejecución mensual y carga en bloques de 5.000.',
          body: 'El modelo que calcula el puntaje vivía en un script de otra área. Lo empaqueté en un contenedor que se ejecuta cada mes: extrae los datos, comprueba que el modelo se regeneró y carga los resultados en bloques. Es idempotente y reanudable: si falla a mitad, se relanza sin duplicar nada, y las filas inválidas se descartan sin detener la carga. El modelo no es mío; la tubería que lo pone en producción sí.',
          nodes: [
            { titulo: 'PostgreSQL', sub: 'datos de origen' },
            { titulo: 'Contenedor', sub: 'ejecución mensual' },
            { titulo: 'Modelo', sub: 'regenerado y verificado' },
            { titulo: 'Carga', sub: 'bloques de 5.000' },
            { titulo: 'PostgreSQL', sub: 'puntajes' },
          ],
          tags: ['Python', 'PostgreSQL', 'Docker', 'Laravel'],
        },
        {
          id: 'consultas',
          name: 'Optimización de consultas',
          figure: '39 s → 5 s',
          figureLabel: 'de respuesta, en el caso medido',
          line: 'Una consulta masiva dejó de procesar todos los datos antes de responder.',
          body: 'La consulta procesaba todos los datos antes de entregar el primer resultado. Limité el alcance a lo que se pedía antes de consultar, creé índices para los cruces y filtros, y la respuesta sale paginada.',
          nodes: [
            { titulo: 'Consulta', sub: 'búsqueda masiva' },
            { titulo: 'Alcance', sub: 'solo lo pedido' },
            { titulo: 'Índices', sub: 'cruces y filtros' },
            { titulo: 'Base de datos', sub: 'vista consolidada' },
            { titulo: 'Respuesta', sub: 'paginada' },
          ],
          tags: ['PostgreSQL', 'SQL', 'Laravel', 'Eloquent ORM'],
        },
        {
          id: 'accesos',
          name: 'Control de accesos',
          figure: '17 módulos',
          figureLabel: 'con permisos',
          line: 'Árbol de permisos hasta el nivel de opción, MFA por correo y migración sin parar la operación.',
          body: 'Árbol de permisos sobre 17 módulos, a nivel de opción y subproceso, con los usuarios y roles existentes migrados sin interrumpir la operación. MFA por correo al entrar desde un equipo nuevo.',
          nodes: [
            { titulo: 'Usuario', sub: 'equipo nuevo' },
            { titulo: 'MFA', sub: 'código por correo' },
            { titulo: 'Rol', sub: 'migrado' },
            { titulo: 'Permisos', sub: 'opción y subproceso' },
            { titulo: 'Módulos', sub: '17 cubiertos' },
          ],
          tags: ['Spatie Permission', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'capas',
          name: 'Arquitectura por capas',
          figure: '6 años',
          figureLabel: 'de código heredado',
          line: 'Primera etapa de la migración del código heredado, sin SQL en crudo en los controladores.',
          body: 'Primera etapa de la migración de seis años de código a una arquitectura por capas, módulo a módulo y con revisión del líder técnico en cada entrega, hasta dejar los controladores sin SQL en crudo.',
          nodes: [
            { titulo: 'Controlador', sub: 'sin SQL en crudo' },
            { titulo: 'Servicio', sub: 'lógica de negocio' },
            { titulo: 'Repositorio', sub: 'acceso a datos' },
            { titulo: 'PostgreSQL', sub: 'consultas ordenadas' },
          ],
          tags: ['Arquitectura por capas', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'infra',
          name: 'Infraestructura',
          figure: '0 cortes',
          figureLabel: 'de servicio durante la migración',
          line: 'Actualización del sistema operativo del servidor en GCP, aprovechada para pasar la aplicación a contenedores.',
          body: 'La máquina virtual de GCP tenía que pasar a una versión nueva del sistema operativo. Se aprovechó el cambio para dockerizar la aplicación, que hasta entonces se instalaba directamente sobre el sistema: la llevé a contenedores en una instancia nueva, configurada según la versión nueva, con nginx delante y HTTPS con Certbot. La instancia nueva se validó con la anterior aún en producción, y trabajé en los flujos de despliegue con GitHub Actions. El apagado de la instancia anterior lo hizo el responsable de infraestructura.',
          nodes: [
            { titulo: 'Máquina anterior', sub: 'sin contenedores' },
            { titulo: 'Máquina nueva', sub: 'sistema actualizado' },
            { titulo: 'Docker', sub: 'contenedores' },
            { titulo: 'Nginx', sub: 'proxy y HTTPS' },
            { titulo: 'DNS', sub: 'cambio en paralelo' },
          ],
          tags: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot', 'GitHub Actions'],
        },
        {
          id: 'gestienda',
          name: 'Gestienda',
          figure: 'en producción',
          figureLabel: 'con un cliente real',
          line: 'Ventas a crédito e inventario para pequeños comercios, también sin conexión.',
          body: 'Ventas a crédito, cobros e inventario para pequeños comercios. Las reglas de saldo y límite viven en PostgreSQL; sin conexión, cada operación espera en una cola local y se envía en orden sin duplicarse. Las migraciones en producción se hacen con respaldo y verificación de cada saldo.',
          nodes: [
            { titulo: 'App', sub: 'también sin conexión' },
            { titulo: 'Cola local', sub: 'id único por operación' },
            { titulo: 'Supabase', sub: 'permisos por tienda' },
            { titulo: 'PostgreSQL', sub: 'saldo por trigger' },
          ],
          tags: ['React', 'JavaScript', 'PostgreSQL', 'Supabase', 'PWA'],
        },
        {
          id: 'cotizador',
          name: 'Cotizador',
          figure: '898 celdas',
          figureLabel: 'del Excel reproducidas',
          line: 'Reproduce la planilla de precios de una vidriería sin entregar la lista.',
          body: 'La planilla de precios de una vidriería, extraída una vez a JSON. El motor reproduce las 898 celdas y la API devuelve solo la combinación pedida, sin entregar la lista de precios.',
          nodes: [
            { titulo: 'Excel', sub: 'del cliente' },
            { titulo: 'Extracción', sub: 'una vez, a JSON' },
            { titulo: 'Motor', sub: 'Python y FastAPI' },
            { titulo: 'API', sub: 'solo lo pedido' },
            { titulo: 'Sitio', sub: 'prerenderizado' },
          ],
          tags: ['Python', 'FastAPI', 'Vue.js', 'Tailwind CSS', 'Vercel'],
        },
      ],
    },
    stack: {
      title: 'Stack',
      intro:
        'Toca o pasa el cursor por una tecnología para ver en qué proyectos la usé, o por un proyecto para ver con qué lo construí.',
      projectsTitle: 'Proyectos',
      areas: [
        { area: 'Backend', items: ['PHP', 'Laravel', 'Eloquent', 'Colas y Jobs de Laravel', 'Python', 'FastAPI', 'APIs REST'] },
        { area: 'Datos', items: ['PostgreSQL', 'SQL', 'Modelado de datos', 'Supabase'] },
        { area: 'Seguridad', items: ['Spatie Permission', 'MFA', 'reCAPTCHA Enterprise', 'Snyk', 'Gitleaks'] },
        { area: 'Integraciones', items: ['TransUnion', 'AWS S3'] },
        { area: 'Infraestructura', items: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot', 'GitHub Actions', 'Vercel'] },
        { area: 'Frontend', items: ['Vue.js', 'Inertia.js', 'React', 'JavaScript', 'Tailwind CSS', 'PWA'] },
      ],
      projects: [
        { id: 'firma', name: 'Firma electrónica', items: ['Laravel', 'PHP', 'Colas y Jobs de Laravel', 'Vue.js', 'Python', 'TransUnion', 'AWS S3'] },
        { id: 'normalizacion', name: 'Normalización', items: ['PostgreSQL', 'SQL', 'Modelado de datos'] },
        { id: 'reglas', name: 'Motor de reglas', items: ['Laravel', 'PHP', 'PostgreSQL', 'APIs REST', 'Vue.js', 'Inertia.js', 'reCAPTCHA Enterprise'] },
        { id: 'puntaje', name: 'Proceso de puntaje', items: ['Python', 'PostgreSQL', 'Docker', 'Laravel', 'PHP'] },
        { id: 'consultas', name: 'Optimización de consultas', items: ['PostgreSQL', 'SQL', 'Laravel', 'PHP', 'Eloquent'] },
        { id: 'accesos', name: 'Control de accesos', items: ['Laravel', 'PHP', 'Spatie Permission', 'MFA', 'PostgreSQL'] },
        { id: 'capas', name: 'Arquitectura por capas', items: ['Laravel', 'PHP', 'PostgreSQL'] },
        { id: 'infra', name: 'Infraestructura', items: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot', 'GitHub Actions', 'Snyk', 'Gitleaks'] },
        { id: 'gestienda', name: 'Gestienda', items: ['PostgreSQL', 'Supabase', 'React', 'JavaScript', 'PWA'] },
        { id: 'cotizador', name: 'Cotizador', items: ['Python', 'FastAPI', 'Vue.js', 'Tailwind CSS', 'Vercel'] },
      ],
      howIWork: {
        label: 'Forma de trabajo:',
        text: 'Git con ramas y pull requests, revisión de código, sprints (Scrum), PHPUnit.',
      },
    },
    agent: {
      title: 'Pregúntale a mi agente',
      intro:
        'Responde con lo que sabe de mi trabajo: por qué tomé cada decisión, cómo trabajo y qué hay detrás de cada proyecto. También puede agendar una llamada.',
      placeholder: 'Escribe tu pregunta',
      fieldLabel: 'Tu pregunta para el agente',
      send: 'Preguntar',
      suggestions: [
        '¿Por qué las reglas del motor viven en la base de datos y no en el código?',
        '¿Cómo decidiste qué columnas descartar?',
        '¿Qué pasa si falla la verificación de identidad?',
        '¿Podemos agendar una llamada?',
      ],
      disclaimer: 'Responde un agente, no Wilfred. Puede equivocarse.',
      cv: 'Descargar CV',
    },
    footer: {
      rights: '© 2026 Wilfred Morales.',
      code: 'El código de este sitio es público.',
    },
  },
} satisfies Profile;
