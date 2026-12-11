/**
 * Prosa del CV, en los dos idiomas.
 *
 * Los DATOS DUROS —nombre, contacto, empresas, periodos, habilidades, formación,
 * idiomas— NO viven aquí: los lee `build.ts` desde `web/src/content/profile.{es,en}.ts`,
 * que es la misma fuente que alimenta la web. Así el CV no puede volver a contradecirla,
 * que es justo lo que pasaba con la versión anterior (fechas y alcance distintos).
 *
 * Aquí va solo lo que el CV necesita y la web no: titular, perfil y viñetas de logros
 * —el formato de CV pide frases cortas, no los bloques Problema/Lo difícil/Resultado—.
 *
 * Las viñetas se emparejan con los proyectos de profile.ts por su `id`.
 *
 * REGLAS DE REDACCIÓN (aplican a todas las viñetas, en los dos idiomas):
 * - Primera persona y pasado, con un verbo de acción al principio. Nada de estilo
 *   nominal («Implementación de…»): un CV lo lee una persona buscando qué hiciste tú.
 * - Cifras en dígitos.
 *
 * REGLA DE VERACIDAD, por encima de cualquier otra. No se le atribuyen a Wilfred:
 * la API de envío (la construyó un compañero), el modelo de scoring (venía del área de
 * riesgo), la segunda etapa de la migración por capas (la hizo el otro desarrollador)
 * ni el apagado de la instancia antigua (lo hizo el responsable de infraestructura).
 */

export const TEXT = {
  es: {
    lang: 'es',
    docTitle: 'Wilfred Morales · Desarrollador backend',
    /* Sin el dominio en el titular: el nicho es la prueba, no la identidad. Aparece una
       vez en el perfil y con todo su detalle en la experiencia, que es donde un
       reclutador de fintech lo busca; en el titular solo cierra puertas fuera del
       sector. */
    headline: 'Desarrollador backend | PHP · Laravel · PostgreSQL · Python | Automatización y DevOps',
    /* Línea de palabras clave bajo el perfil: el reclutador que escanea salta del
       titular a buscar tecnologías, y la sección Habilidades cae en la página 2. Seis,
       no doce: es un ancla de escaneo, no un inventario. */
    /* GCP sale y «APIs REST» entra: un filtro de palabras clave busca REST en casi toda
       vacante backend, y GCP en muy pocas. Siguen siendo seis. */
    stackLine: 'Laravel · PHP · PostgreSQL · APIs REST · Python · Docker',
    /* Encabezados canónicos, no editoriales. Un extractor de CV reconoce las secciones
       por su literal contra una lista de sinónimos; lo que no reconoce lo tira a «otros»
       y deja de contarlo como experiencia o como formación. «Perfil» y «Formación» son
       correctos en español pero están más abajo en esas listas que «Resumen profesional»
       y «Educación», y no ganamos nada eligiendo el sinónimo minoritario. */
    sections: {
      summary: 'Resumen profesional',
      experience: 'Experiencia profesional',
      projects: 'Proyectos',
      skills: 'Habilidades técnicas',
      education: 'Educación',
      languages: 'Idiomas y certificaciones',
    },
    present: 'actualidad',
    /** Modalidad buscada, en la línea de contacto. */
    remote: 'Remoto o presencial',
    /* Nombre del archivo descargado. «cv-es.pdf» no dice nada en la carpeta de un
       reclutador que guarda doscientos; con el nombre delante, el archivo se identifica
       y se encuentra al buscar. */
    fileName: 'Wilfred-Morales-Desarrollador-Backend',
    /* Un solo párrafo: sin fechas (ya están en la experiencia), sin repetir el cargo
       (está en el titular) y sin logística (está en el encabezado).
       Tampoco resume los logros: están en los bullets, cuatro líneas más abajo, y
       repetirlos aquí gasta la única frase que enmarca la lectura. Lo que hace este
       párrafo es abrir: categorías de problema —configurable, integraciones, lotes,
       accesos, contenedores— que existen en cualquier sector y que el lector va a
       reconocer una por una al llegar a la experiencia.
       Sin duración («en diez meses»): caduca y hay que mantenerla en dos idiomas, y las
       fechas ya están en la entrada de empleo. Sin adjetivos de valor. */
    summary: [
      'Desarrollador backend en PHP, Laravel y Python, sobre PostgreSQL, con práctica en automatización y DevOps. Trabajo en lógica de negocio configurable, APIs REST, integraciones con servicios externos, procesos por lotes, optimización de consultas y control de accesos, y en su despliegue con Docker, Google Cloud y GitHub Actions. Tengo experiencia de producción en una fintech de crédito y como freelance.',
    ],
    bullets: {
      'rules-engine': [
        'Modelé los datos y traduje las reglas de negocio a un esquema de políticas en PostgreSQL: elegibilidad, embargos, límites de plazo y requisitos laborales y financieros por pagaduría. El área de negocio ajusta parámetros sin desplegar código.',
        'Implementé la evaluación completa: cálculo de capacidad de endeudamiento según la Ley 1527 (libranzas) y la Ley 50 para activos y pensionados, criterios de decisión, reglas especiales y reevaluación de solicitudes.',
        'Construí el portal público de solicitudes y el módulo de parámetros, con validación en front-end y back-end, trazabilidad por asesor y reCAPTCHA Enterprise. Amplié la API REST de envío de solicitudes.',
      ],
      esignature: [
        'Construí desde cero el módulo de firma electrónica que sustituyó a uno legacy en desuso: un documento de 24 páginas que se llenaba a mano ahora se genera desde plantillas, una por producto.',
        'Diseñé el flujo como una máquina de estados sobre las respuestas asíncronas del proveedor: el asesor aprueba un borrador, se validan los datos del cliente contra TransUnion y la identidad se verifica por OTP o KBA.',
        'Integré la API REST del proveedor y el envío por correo del borrador y del firmado con Jobs de Laravel. Trámite de unos 20 minutos, con hash y respaldo en AWS S3.',
      ],
      scoring: [
        'Llevé a producción como proceso ETL en Python un modelo de riesgo que vivía en un script del área de riesgo: contenedor Docker con cron mensual que extrae de PostgreSQL, puntúa y guarda los resultados.',
        'Procesé más de 320.000 personas distintas por corrida, con carga en bloques de 5.000, proceso idempotente y reanudable, y descarte de filas inválidas sin abortar la carga.',
      ],
      normalization: [
        'Normalicé una tabla plana de 159 columnas en un modelo relacional: 137 columnas descartadas, cada una con su motivo, miles de códigos agrupados en un catálogo único con expresiones regulares, IA y revisión manual, y tres fuentes reunidas en una tabla. Análisis, modelo y scripts de migración propios.',
      ],
      'query-optimization': [
        'Reduje de 39 a 5 segundos una consulta masiva que procesaba todos los datos antes de responder: limité el alcance antes de consultar, creé índices para cruces y filtros y paginé la respuesta.',
      ],
      'access-control': [
        'Construí el árbol de permisos de la plataforma sobre 17 módulos, con permisos a nivel de opción y de subproceso, blindé ruta a ruta y migré los usuarios y roles existentes sin interrumpir la operación. Implementé MFA por correo.',
      ],
      /* Antes era un solo bullet de 62 palabras con tres atenuaciones encadenadas: en la
         web eran bloques respirados, comprimidos aquí la densidad de disculpas se
         disparaba. Se conserva la que delimita autoría —la revisión del líder técnico,
         que es la única evidencia de que el código pasó por code review— y se retiran
         las que justifican el contexto. */
      'layered-migration': [
        'Participé en la primera etapa de la migración de una plataforma con seis años de código a una arquitectura por capas: saqué el SQL en crudo de los controladores y validé cada módulo con code review del líder técnico, durante tres meses.',
      ],
      infrastructure: [
        'Aproveché la actualización del sistema operativo de la máquina virtual de GCP para dockerizar la aplicación, que se instalaba directamente sobre el sistema, y la desplegué en una instancia nueva con nginx como proxy inverso.',
        'Migré en paralelo: validé la instancia nueva con la anterior aún en producción, configuré el DNS y emití los certificados con Certbot hasta operar solo sobre HTTPS, sin cortar el servicio. Trabajé en los workflows de GitHub Actions: despliegue por SSH y análisis con Snyk y Gitleaks.',
      ],
      gestienda: [
        'Desarrollo La Libreta, una PWA en React y Supabase para pequeños comercios: ventas a crédito, cobros e inventario, en producción con un cliente real y con modo sin conexión que envía las operaciones en orden al volver la red, sin duplicarlas.',
        'Llevé las reglas de saldo, límite de crédito y stock a PostgreSQL: el saldo lo calcula un trigger, el libro de movimientos es de solo inserción y cada comercio accede solo a sus datos (RLS). Migraciones en producción con respaldo previo y saldos verificados.',
      ],
      'portfolio-agent': [
        'Construí el agente de IA de mi portafolio: un backend en FastAPI sobre Vercel que responde con la API de DeepSeek desde un contexto en markdown y agenda llamadas en Google Calendar.',
      ],
      'cristal-lumired': [
        'Desarrollo el sitio y el cotizador de una vidriería chilena: una API en FastAPI, serverless en Vercel, que calcula los precios a partir de la planilla del cliente sin exponer la lista, y el sitio en Vue y Tailwind CSS.',
      ],
    },
  },

  en: {
    lang: 'en',
    docTitle: 'Wilfred Morales · Backend Developer',
    headline: 'Backend Developer | PHP · Laravel · PostgreSQL · Python | Automation & DevOps',
    stackLine: 'Laravel · PHP · PostgreSQL · REST APIs · Python · Docker',
    sections: {
      summary: 'Professional summary',
      experience: 'Professional experience',
      projects: 'Projects',
      skills: 'Technical skills',
      education: 'Education',
      languages: 'Languages and certifications',
    },
    present: 'Present',
    remote: 'Remote or on-site',
    fileName: 'Wilfred-Morales-Backend-Developer',
    summary: [
      'Backend developer working with PHP, Laravel and Python on PostgreSQL, with hands-on automation and DevOps. I work on configurable business logic, REST APIs, integrations with external services, batch processing, query optimisation and access control, and on deploying it with Docker, Google Cloud and GitHub Actions. My production experience comes from a credit fintech and from freelance work.',
    ],
    bullets: {
      'rules-engine': [
        'Modelled the data and translated business policy into a rules schema in PostgreSQL: eligibility, garnishments, term limits, and employment and financial requirements per payer. The business team now adjusts parameters without a deployment.',
        'Implemented the full evaluation logic: borrowing-capacity calculation under Law 1527 (payroll-deduction lending) and Law 50 for active employees and pensioners, decision criteria, special rules, and application re-evaluation.',
        'Built the public application portal and the parameters module, with front-end and back-end validation, per-advisor traceability and reCAPTCHA Enterprise. Extended the application submission REST API.',
      ],
      esignature: [
        'Built the electronic signature module from scratch, replacing a disused legacy one: a 24-page document once filled in by hand is now generated from templates, one per product.',
        'Designed the flow as a state machine over the asynchronous responses from the provider: an advisor approves a draft, customer data is validated against TransUnion, and identity is verified by OTP or KBA.',
        'Integrated the provider REST API and email delivery of the draft and signed document with Laravel Jobs. About 20 minutes end to end, with hash and a copy in AWS S3.',
      ],
      scoring: [
        'Took a risk model living in a script owned by the risk team to production as a Python ETL job: a Docker container on a monthly cron that extracts from PostgreSQL, scores and stores the results.',
        'Processed over 320,000 distinct people per run, loading in batches of 5,000, with an idempotent and resumable process and invalid-row handling that does not abort the load.',
      ],
      normalization: [
        'Normalised a flat 159-column table into a relational model: 137 columns discarded, each with its reason, thousands of codes grouped into a single catalogue with regular expressions, AI and manual review, and three sources merged into one table. Analysis, model and migration scripts are my own.',
      ],
      'query-optimization': [
        'Cut a heavy query that processed all the data before responding from 39 to 5 seconds: limited the scope before querying, added indexes for joins and filters and paginated the response.',
      ],
      'access-control': [
        'Built the platform permission tree across 17 modules, with permissions down to the option and sub-process level, locked down every route, and migrated existing users and roles without interrupting operations. Implemented email-based MFA for new devices.',
      ],
      'layered-migration': [
        'Took part in the first stage of migrating a platform with six years of code to a layered architecture: removed raw SQL from controllers and validated each module with code review by the tech lead, over three months.',
      ],
      infrastructure: [
        'Used an operating system upgrade on the GCP virtual machine to containerise the application, which had been installed directly on the system, and deployed it on a new instance with nginx as a reverse proxy.',
        'Migrated in parallel: validated the new instance while the old one was still in production, configured DNS and issued certificates with Certbot until it ran fully over HTTPS, with no downtime. Worked on the GitHub Actions workflows: SSH deployment and scanning with Snyk and Gitleaks.',
      ],
      gestienda: [
        'I build La Libreta, a React and Supabase PWA for small businesses: credit sales, payments and inventory, in production with a real client, with an offline mode that sends operations in order when the network returns, without duplicates.',
        'Moved the balance, credit limit and stock rules into PostgreSQL: a trigger computes the balance, the ledger is insert only and each business can only reach its own data (RLS). Production migrations with a prior backup and verified balances.',
      ],
      'portfolio-agent': [
        'Built the AI agent on my portfolio: a FastAPI backend on Vercel that answers with the DeepSeek API from a markdown context and books calls against real Google Calendar availability.',
      ],
      'cristal-lumired': [
        'I build the website and quoter for a Chilean glass company: a FastAPI API, serverless on Vercel, that prices from the client\'s workbook without exposing the list, and the site in Vue and Tailwind CSS.',
      ],
    },
  },
};

/**
 * VARIANTES DEL CV, para enviar por los portales. NO se publican.
 *
 * Un CV que dice «backend PHP/Laravel y Python» puntúa peor en las dos búsquedas que uno
 * enfocado en cada una: el filtro de la vacante de Laravel ve la mitad del documento
 * hablando de otra cosa, y el de Python lo mismo al revés. Estas variantes cambian solo
 * el titular, la línea de palabras clave, el resumen y el ORDEN de las habilidades. La
 * experiencia no se toca: es la misma en todas, porque es la que es.
 *
 * Se generan a `tools/cv/out/<variante>/` y no a `web/public/`, así que no llegan al
 * despliegue ni son alcanzables por URL directa: la página pública sigue ofreciendo un
 * solo CV por idioma. El NOMBRE del archivo es idéntico en las tres, a propósito — lo
 * que cambia es la carpeta, para que el PDF adjunto nunca delate al reclutador que
 * existe una versión distinta para otra vacante.
 *
 *   npm run build:cv                      → la general, a web/public/
 *   npm run build:cv -- --variante=laravel
 *   npm run build:cv -- --variante=datos
 *
 * `skillOrder` reordena `profile.skillGroups` por el nombre del área; los grupos que no
 * se nombren van al final en su orden original, así que añadir un grupo nuevo a
 * `profile.*.ts` no rompe nada ni obliga a tocar este archivo.
 */
export const VARIANTS = {
  laravel: {
    es: {
      headline: 'Desarrollador backend | PHP · Laravel · PostgreSQL · APIs REST',
      stackLine: 'PHP · Laravel · PostgreSQL · APIs REST · Eloquent ORM · Docker',
      summary: [
        'Desarrollador backend en PHP y Laravel, sobre PostgreSQL y MySQL. Trabajo en lógica de negocio configurable, APIs REST, integraciones con servicios externos, colas, optimización de consultas, control de accesos con Spatie y despliegue con Docker y GitHub Actions sobre Linux. Tengo experiencia de producción en una fintech de crédito y en proyectos freelance para pequeños comercios.',
      ],
      skillOrder: ['Backend', 'Bases de datos', 'Seguridad y control de accesos', 'Proceso'],
    },
    en: {
      headline: 'Backend Developer | PHP · Laravel · PostgreSQL · REST APIs',
      stackLine: 'PHP · Laravel · PostgreSQL · REST APIs · Eloquent ORM · Docker',
      summary: [
        'Backend developer working with PHP and Laravel on PostgreSQL and MySQL. I work on configurable business logic, REST APIs, integrations with external services, queues, query optimisation, access control with Spatie, and deployment with Docker and GitHub Actions on Linux. My production experience comes from a credit fintech and from freelance projects for small businesses.',
      ],
      skillOrder: ['Backend', 'Databases', 'Security and access control', 'Process'],
    },
  },
  datos: {
    es: {
      headline: 'Desarrollador backend | Automatización de procesos y datos',
      stackLine: 'Python · PostgreSQL · SQL · Docker · APIs REST · Linux',
      summary: [
        'Desarrollador backend centrado en procesos por lotes, integraciones y automatización, sobre PostgreSQL. Llevé a producción una tubería mensual en Python sin intervención manual y normalicé una tabla plana de 159 columnas en un modelo relacional. Trabajo en APIs REST, optimización de consultas y despliegue con Docker y GitHub Actions. Experiencia de producción en una fintech de crédito y como freelance.',
      ],
      skillOrder: ['Bases de datos', 'Backend', 'Infraestructura y nube', 'Automatización e IA', 'Proceso'],
    },
    en: {
      headline: 'Backend Developer | Process automation and data',
      stackLine: 'Python · PostgreSQL · SQL · Docker · REST APIs · Linux',
      summary: [
        'Backend developer focused on batch processing, integrations and automation, on PostgreSQL. I took a monthly Python pipeline to production with no manual step and normalised a flat 159-column table into a relational model. I work on REST APIs, query optimisation and deployment with Docker and GitHub Actions. Production experience at a credit fintech and as a freelancer.',
      ],
      skillOrder: ['Databases', 'Backend', 'Infrastructure and cloud', 'Automation & AI', 'Process'],
    },
  },
  /* Postulaciones concretas (dic 2026). Solo se nombra lo que ya está en profile.*.ts:
     nada de Rust, TypeScript, NoSQL ni Clean Architecture mientras no se confirme. */
  axiskey: {
    es: {
      headline: 'Desarrollador full stack | Python · FastAPI · PostgreSQL · Vue.js',
      stackLine: 'Python · FastAPI · PostgreSQL · SQL · APIs REST · Vue.js · GitHub Actions',
      summary: [
        'Desarrollador con base en backend que trabaja de punta a punta: Python con FastAPI, PHP y Laravel sobre PostgreSQL, y Vue.js 3 con Vite en el frontend. Diseño APIs REST, optimizo SQL, integro servicios externos y despliego con Docker y CI/CD en GitHub Actions. Trabajo a diario con agentes de IA como Claude Code y verifico lo que producen. Experiencia de producción en una fintech de crédito y como freelance.',
      ],
      skillOrder: ['Backend', 'Bases de datos', 'Proceso', 'Automatización e IA', 'Frontend', 'Infraestructura y nube'],
    },
    en: {
      headline: 'Full Stack Developer | Python · FastAPI · PostgreSQL · Vue.js',
      stackLine: 'Python · FastAPI · PostgreSQL · SQL · REST APIs · Vue.js · GitHub Actions',
      summary: [
        'Backend-leaning developer who works end to end: Python with FastAPI, PHP and Laravel on PostgreSQL, and Vue.js 3 with Vite on the frontend. I design REST APIs, optimise SQL, integrate external services and ship with Docker and CI/CD on GitHub Actions. I work daily with AI coding agents such as Claude Code and verify what they produce. Production experience at a credit fintech and as a freelancer.',
      ],
      skillOrder: ['Backend', 'Databases', 'Process', 'Automation & AI', 'Frontend', 'Infrastructure and cloud'],
    },
  },
  outbound: {
    es: {
      headline: 'Desarrollador con IA | Claude Code · Python · Supabase (PostgreSQL) · Automatización',
      stackLine: 'Claude Code · Python · PostgreSQL · Supabase · APIs REST · Webhooks · Vercel',
      summary: [
        'Desarrollador que construye y despliega sistemas con Claude Code. En una fintech de crédito llevé a producción un motor de reglas en PostgreSQL, firma electrónica con validación de identidad y una tubería mensual en Python sobre 320.000 personas. Como freelance mantengo una aplicación en Supabase y Vercel con un cliente real. Verifico lo que produce la IA con pruebas y control de datos.',
      ],
      skillOrder: ['Automatización e IA', 'Backend', 'Bases de datos', 'Infraestructura y nube', 'Proceso'],
    },
    en: {
      headline: 'AI Developer | Claude Code · Python · Supabase (Postgres) · Automation',
      stackLine: 'Claude Code · Python · PostgreSQL · Supabase · REST APIs · Webhooks · Vercel',
      summary: [
        'Developer who builds and ships with Claude Code, from scope to production. At a credit fintech I took to production a PostgreSQL rules engine, an e-signature module with identity verification and a monthly Python pipeline over 320,000+ people. As a freelancer I maintain an app on Supabase and Vercel, in production with a real client. I verify what AI produces with tests and before-and-after data checks.',
      ],
      skillOrder: ['Automation & AI', 'Backend', 'Databases', 'Infrastructure and cloud', 'Process'],
    },
  },
  spinning: {
    es: {
      headline: 'Automatización con IA y datos | Claude Code · Python · SQL · Integraciones',
      stackLine: 'Claude Code · Python · SQL · PostgreSQL · APIs REST · Webhooks · Automatización',
      summary: [
        'Construyo automatizaciones y herramientas con IA a diario, con Claude Code, sobre los sistemas que ya usa una empresa. Llevé a producción el portal de solicitudes de crédito de una empresa de libranzas, que hoy usa el área de negocio para cambiar sus reglas sin depender de un desarrollador, y una tubería mensual en Python que procesa más de 320.000 personas. Trabajo con datos: limpieza, cruces y normalización de bases, como una tabla de 159 columnas convertida en un modelo ordenado.',
      ],
      skillOrder: ['Automatización e IA', 'Bases de datos', 'Backend', 'Infraestructura y nube', 'Proceso'],
    },
    en: {
      headline: 'AI Automation and Data | Claude Code · Python · SQL · Integrations',
      stackLine: 'Claude Code · Python · SQL · PostgreSQL · REST APIs · Webhooks · Automation',
      summary: [
        'I build automations and AI tools every day with Claude Code, on top of the systems a company already uses. I took to production the credit-application portal of a payroll-lending company, which the business team now uses to change its rules without a developer, and a monthly Python pipeline that processes over 320,000 people. I work with data: cleaning, cross-checking and normalising databases, such as a 159-column table turned into a clean model.',
      ],
      skillOrder: ['Automation & AI', 'Databases', 'Backend', 'Infrastructure and cloud', 'Process'],
    },
  },
  masiv: {
    es: {
      headline: 'Desarrollador backend | PHP · Laravel · Python · PostgreSQL | Cloud y DevOps',
      stackLine: 'APIs REST · PostgreSQL · Docker · Google Cloud · AWS · GitHub Actions · Vue.js',
      summary: [
        'Desarrollador backend en PHP, Laravel y Python, sobre PostgreSQL y MySQL, con práctica en cloud y DevOps. Trabajo en APIs REST, arquitectura por capas, integraciones con servicios externos y optimización de consultas, y despliego con Docker en Google Cloud y CI/CD en GitHub Actions. Migré una aplicación en producción a contenedores sin cortar el servicio. Experiencia de producción en una fintech de crédito y como freelance.',
      ],
      skillOrder: ['Backend', 'Infraestructura y nube', 'Bases de datos', 'Proceso', 'Frontend'],
    },
    en: {
      headline: 'Backend Developer | PHP · Laravel · Python · PostgreSQL | Cloud & DevOps',
      stackLine: 'REST APIs · PostgreSQL · Docker · Google Cloud · AWS · GitHub Actions · Vue.js',
      summary: [
        'Backend developer working with PHP, Laravel and Python on PostgreSQL and MySQL, with hands-on cloud infrastructure and DevOps. I work on REST APIs, layered architecture, integrations with external services, query optimisation and access control, and deploy with Docker on Google Cloud with CI/CD on GitHub Actions. I migrated a production application to containers on a new instance with no downtime. On the frontend I work with Vue.js 3. Production experience at a credit fintech and as a freelancer.',
      ],
      skillOrder: ['Backend', 'Infrastructure and cloud', 'Databases', 'Process', 'Frontend'],
    },
  },
};

export type VariantName = keyof typeof VARIANTS;
