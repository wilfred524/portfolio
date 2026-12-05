import type { Profile } from './types';

/* `facts` se lee por POSICIÓN desde tools/cv/src/build.ts, no por etiqueta: reordenar
   este array cambia lo que sale impreso en el CV. */
export const en = {
  name: 'Wilfred Morales',
  role: 'Backend developer',
  stack: 'PHP · Laravel · PostgreSQL · Python',
  credential:
    'Configurable business logic, external service integrations and batch processing, shipped to production.',
  availability: 'Freelance backend developer · Open to roles or contracts, remote or in Bogotá',
  trajectory: 'Bogotá, Colombia · Remote, hybrid or on-site (GMT-5)',
  heroSlogan: { start: 'Ideas', link: 'into', end: 'Product' },
  location: 'Bogotá, Colombia',
  email: 'wilfred3019@gmail.com',
  phone: '+57 322 310 3476',
  repoUrl: 'https://github.com/wilfred524/portfolio',
  siteUrl: 'https://portfolio-wilfred524.vercel.app',
  cv: { label: 'Download CV', url: '/Wilfred-Morales-Backend-Developer.pdf' },
  colophon:
    'React and TypeScript, no animation library: the particle field is 2D canvas and samples the typography of the document itself to form each heading. A single profile file feeds the page, the PDF CV and what the assistant knows. The assistant itself runs on Python in serverless functions. The code is public.',
  facts: [
    {
      id: 'education',
      label: 'Education',
      value: 'Computer Engineering, Universidad Nacional Experimental del Táchira (UNET), in progress.',
    },
    {
      id: 'languages',
      label: 'Languages and certifications',
      value:
        'Spanish (native) · English B2 (EF SET) · Google Cloud Fundamentals and Claude Code · Preparing for Google Cloud ACE',
    },
    {
      id: 'mode',
      label: 'Work mode',
      value:
        'Remote, hybrid or on-site in Bogotá · GMT-5 · Local employment in Colombia or international contracting.',
    },
    {
      id: 'domain',
      label: 'Domain',
      value:
        'Payroll-deduction lending: loans repaid through automatic salary deductions, a regulated sector in Colombia (Law 1527).',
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
        'REST APIs',
        'Python',
        'FastAPI',
        'Node.js',
        'Layered architecture',
      ],
    },
    {
      area: 'Databases',
      items: [
        'PostgreSQL',
        'MySQL',
        'SQL',
        'Supabase',
        'Data modelling and migrations',
        'Query and index optimisation',
      ],
    },
    {
      area: 'Security and access control',
      items: [
        'Spatie Laravel Permission',
        'RBAC',
        'MFA',
        'Session management',
        'Row Level Security (RLS)',
        'Snyk',
        'Gitleaks',
        'reCAPTCHA Enterprise',
      ],
    },
    {
      area: 'Automation & AI',
      items: ['AI-assisted development', 'OpenAI API', 'DeepSeek API', 'n8n', 'Webhooks'],
    },
    {
      area: 'Frontend',
      items: ['Vue.js 3', 'Inertia.js', 'Blade', 'Tailwind CSS', 'Vite'],
    },
    {
      area: 'Infrastructure and cloud',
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
      area: 'Process',
      items: ['Git', 'GitHub', 'Pull requests', 'GitHub Actions', 'CI/CD', 'PHPUnit', 'Scrum', 'Agile methodologies'],
    },
  ],
  employments: [
    {
      id: 'freelance',
      employer: 'Freelance',
      tagline:
        'Commissioned work, remote.',
      role: 'Backend Developer',
      period: 'Aug 2026 – Present',
      mode: 'Remote',
    },
    {
      id: 'gaf',
      employer: 'GAF Technology Solutions',
      tagline:
        'Payroll-deduction lending fintech. Technology team of 4. Git workflow with feature branches and pull requests, in sprints (Scrum). Besides the backend, I built the frontend of my modules in Vue.js and Inertia.js, and nearly all of the frontend at CK Comercializadora, a company in the same group.',
      role: 'Backend Developer',
      period: 'Oct 2025 – Jul 2026',
      mode: 'Fixed-term project contract · Remote, Colombia',
    },
  ],
  projectGroups: [
    {
      category: 'GAF platform',
      employmentId: 'gaf',
      items: [
        {
          id: 'rules-engine',
          diagram: 'rules-engine.html',
          title: 'Credit rules engine',
          summary:
            'Credit policy lives as data in PostgreSQL, not as code: the business team adjusts a term limit without waiting for a deployment.',
          body: {
            problem:
              'Changing a credit policy meant a deployment: the business team could not adjust a term limit or a garnishment condition without going through development.',
            hard:
              'I modelled the data and translated business policy into a rules schema in PostgreSQL (eligibility, garnishments, term limits, employment and financial requirements per paying entity), so the code does not know what the rules are, only how to apply them. On top of that I implemented the full evaluation: borrowing-capacity calculation under Law 1527 (payroll-deduction lending) and Law 50 for active employees and pensioners, decision criteria, special rules, application re-evaluation, and the front-end and back-end validation.',
            result:
              'The business team adjusts parameters without touching code or waiting for a deployment, and every application is traced back to the advisor who filed it. A colleague built the submission REST API; I restructured its request body several times as the model changed.',
          },
          tags: ['Laravel', 'Vue.js', 'Inertia.js', 'PostgreSQL'],
        },
        {
          id: 'scoring',
          diagram: 'scoring.html',
          title: 'Monthly credit scoring process',
          summary:
            'A container on a monthly cron pulls the data from PostgreSQL, runs the risk model and loads the results with no manual step.',
          metrics: [
            { value: '320,000+', label: 'people per run' },
            { value: '5,000', label: 'rows per batch' },
          ],
          body: {
            problem:
              'A risk model lived in a script owned by the risk team, with no way to reach production.',
            hard:
              'I packaged it into a container with a monthly cron: it reads from PostgreSQL, runs the model, checks the artifact has been regenerated before going further, and loads in batches of 5,000 to bound each statement. The process is idempotent and resumable, and discards invalid rows without aborting the whole load.',
            result:
              'The model is not mine; the plumbing that puts it in production is. Over 320,000 distinct people are scored on every run, with no manual step.',
          },
          tags: ['Python', 'PostgreSQL', 'Docker', 'Laravel'],
        },
        {
          id: 'query-optimization',
          diagram: 'query-optimization.html',
          title: 'Query optimisation in production',
          summary:
            'A query that took 20 to 30 seconds and ended in timeouts, fixed with upfront filters, indexes and pagination.',
          metrics: [
            { value: '3-6 s', label: 'previously 20-30 s' },
            { value: '0', label: 'timeouts' },
          ],
          body: {
            problem:
              'A query joining several tables took between 20 and 30 seconds to return, and timed out under high volume: the screen that depended on it was unusable exactly when there were most records to show.',
            hard:
              'I did not rewrite the whole query: I separated the three causes and went after each one. I applied filters upfront so the join would not start from the full set, added indexes on the fields taking part in the joins and the filters, and paginated the response so the page stopped loading everything at once.',
            result:
              'Response times dropped to between 3 and 6 seconds depending on the size of the result, and the timeouts were gone.',
          },
          tags: ['PostgreSQL', 'SQL', 'Laravel', 'Eloquent ORM'],
        },
        {
          id: 'esignature',
          diagram: 'esignature.html',
          title: 'Electronic signature with identity validation',
          summary:
            'A 24-page document that used to be filled in by hand, now generated from templates and signed once the customer identity checks out.',
          metrics: [
            { value: '24', label: 'pages previously by hand' },
            { value: '20 min', label: 'full procedure' },
          ],
          body: {
            problem:
              'The previous module was disused and the document, 24 pages long, was filled in by hand. I built the module from scratch: it is now generated automatically from templates, with a different template per product.',
            hard:
              'The hard part is not signing, it is getting everything to line up before signing. An advisor approves a draft, customer data is validated against TransUnion, and identity is verified by OTP or KBA. I designed the flow as a state machine over the asynchronous responses from the provider REST API, so a long process always ends in a valid document, or in an error the user can act on.',
            result:
              'The provider returns the signed document with its hash, the transaction is fully traceable, and a copy is kept in S3. The whole procedure closes in about 20 minutes, against a manual fill-in of 24 pages.',
          },
          tags: ['Laravel', 'Vue.js', 'Python', 'TransUnion', 'AWS S3'],
        },
        {
          id: 'access-control',
          diagram: 'access-control.html',
          title: 'Access control and permissions',
          summary:
            'A permission tree across 17 modules, down to the option and sub-process level, with existing users and roles migrated without stopping operations.',
          metrics: [{ value: '17', label: 'modules covered' }],
          brief:
            'I built the platform permission tree across 17 modules, with permissions down to the option and sub-process level, locked down every route, and migrated existing users and roles to the new schema without interrupting operations. I also implemented MFA: signing in from a new device asks for a one-time code by email that expires in 15 minutes, and trust is remembered per user and device.',
          tags: ['Spatie Permission', 'MFA', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'layered-migration',
          diagram: 'layered-migration.html',
          title: 'Migration to a layered architecture',
          summary:
            'First stage of migrating six years of code, module by module, until controllers held no raw SQL at all.',
          metrics: [
            { value: '6 years', label: 'of legacy code' },
            { value: '3 months', label: 'of work' },
          ],
          brief:
            'I took part in the first stage of migrating the platform, six years of code, to a layered architecture, verifying every change module by module before moving on and removing raw SQL queries from controllers entirely. Three months of work, reviewed by the tech lead at each step.',
          tags: ['Layered architecture', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'infrastructure',
          diagram: 'infrastructure.html',
          title: 'Infrastructure and deployment',
          summary:
            'The application went from running natively to a container on a new GCP instance, with nginx in front and a parallel migration, with no downtime.',
          body: {
            problem:
              'The application ran natively on the machine, with no isolation between environment and code.',
            hard:
              'I containerised the application with Docker and deployed it on a new GCP instance, with nginx as a reverse proxy between the containers and the host.',
            result:
              'I ran the migration in parallel: I brought up and validated the new instance while the old one was still in production, configured the domain DNS and issued the certificates with Certbot until the application ran entirely over HTTPS. No service interruption.',
          },
          tags: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot'],
        },
      ],
    },
    {
      category: 'Freelance projects',
      employmentId: 'freelance',
      items: [
        {
          id: 'gestienda',
          diagram: 'gestienda.html',
          title: 'Gestienda',
          role: 'Freelance project',
          period: 'Nov 2026 – Present',
          summary:
            'A platform for small businesses: credit sales, payments and inventory, offline too. In production with a real client.',
          metrics: [{ value: 'No notebooks', label: 'credit, collections and sales on one screen' }],
          body: {
            problem:
              'The client kept every account in notebooks: store credit and collections were slow to follow and error-prone, because nobody flagged a missed payment or an exceeded limit.',
            hard:
              'I built a React PWA on Supabase with two pillars: store credit (accounts with payments and limits) and counter sales with inventory. The balance, limit and stock rules live in PostgreSQL: a trigger computes the balance, the ledger is insert only and is written solely through functions with per store permissions. Offline, every operation is saved in a local queue with a unique identifier and sent in order once the network returns; resending it does not duplicate it.',
            result:
              'The client sells, collects and checks the daily state of the shop from a single screen, on a tool they carry around: it installs on Android as an app. Schema migrations were applied in production with a prior backup and every balance checked before and after.',
          },
          tags: ['React', 'JavaScript', 'PostgreSQL', 'Supabase', 'PWA'],
        },
        {
          id: 'cristal-lumired',
          diagram: 'cristal-lumired.html',
          title: 'Website and quoter for a glass shop (in progress)',
          role: 'Freelance project',
          period: 'Aug 2026 – Present',
          summary:
            'The client priced windows, doors and shower screens in an Excel workbook. The quoter reproduces that workbook and returns a price without exposing the list.',
          metrics: [{ value: '898', label: 'Excel cells reproduced' }],
          brief:
            'I built the quoter for a Chilean glass shop from the price workbook the client maintained. I extracted it once to JSON, unfolding every formula until it was written over measurements and fixed costs, and the engine, in Python and FastAPI, reproduces the 898 cells Excel had computed. The landing page and quoter, in Vue and Tailwind, are designed to be public: they are prerendered and their API returns only the requested combination, because sending the grid would have handed the price list to anyone who opened the browser tools.',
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
      experience: 'Experience',
      skills: 'Skills',
      contact: 'Contact',
      colophon: 'How this site is built',
      profile: 'Profile',
    },
    planes: {
      ariaLabel: 'Views',
      previous: 'Previous view',
      next: 'Next view',
      threshold: 'Start',
      context: 'Context',
      data: 'Data and decisions',
      platform: 'The platform',
      own: 'Freelance projects',
      stack: 'Stack',
      contact: 'Contact',
      enter: 'Begin',
      skipToWork: 'Skip to the work',
      documentMode: 'Document view',
      observatoryMode: 'Observatory view',
      skipToContent: 'Skip to content',
      position: 'View {n} of {total}',
    },
    blocks: { problem: 'Problem', hard: 'The hard part', result: 'Outcome' },
    project: {
      open: 'View detail',
      close: 'Close',
      metrics: 'Numbers',
      stack: 'Stack',
      visit: 'View the repository',
      diagram: 'Architecture',
      diagramHint:
        'Inside the diagram, arrows pan and + and − zoom. Press Tab to come back to the page.',
      diagramOpen: 'Open the diagram',
    },
    viewCode: 'View the code',
    chat: {
      title: 'Ask what the page leaves out',
      intro: 'Why he made each decision, how he works, and what sits behind each project.',
      placeholder: 'Type your question',
      send: 'Send',
      thinking: 'Thinking',
      error: "I couldn't answer. Write to wilfred3019@gmail.com instead.",
      logLabel: 'Conversation with the agent',
      disclaimer: "You're talking to an agent, not to Wilfred. It can be wrong.",
      launcher: 'Ask the agent',
      closeLabel: 'Close the chat',
      invite: "Something the page doesn't cover? Ask me.",
      inviteDismiss: 'Dismiss',
    },
  },
  site: {
    locale: 'en-US',
    nav: {
      label: 'Main',
      skip: 'Skip to content',
      cases: 'Case studies',
      more: 'More work',
      stack: 'Stack',
      agent: 'Agent',
      cv: 'CV (PDF)',
      toDark: 'Switch to dark theme',
      toLight: 'Switch to light theme',
    },
    hero: {
      status: 'Available: remote, hybrid or on-site in Bogotá',
      techLabel: 'Main technologies',
      tech: ['PHP', 'Laravel', 'PostgreSQL', 'Python'],
      primary: 'See the case studies',
      secondary: 'Ask my agent',
    },
    figures: {
      title: 'In numbers',
      items: [
        {
          id: 'puntaje',
          display: '320,000+',
          to: 320000,
          suffix: '+',
          label: 'people whose score an automated process recalculates every month',
          source: 'Scoring pipeline',
          href: '#trabajo',
        },
        {
          id: 'consultas',
          display: '39 s → 5 s',
          from: 39,
          to: 5,
          prefix: '39 s → ',
          suffix: ' s',
          label: 'response time on a query that joined large volumes of data',
          source: 'Query optimisation',
          href: '#trabajo',
        },
        {
          id: 'firma',
          display: '24 → 0',
          from: 24,
          to: 0,
          prefix: '24 → ',
          label: 'pages filled in by hand for each signing process, now none',
          source: 'Electronic signature',
          href: '#caso-firma',
        },
        {
          id: 'normalizacion',
          display: '137',
          to: 137,
          label: 'columns discarded, out of 159, when normalising a flat table',
          source: 'Normalisation',
          href: '#caso-normalizacion',
        },
        {
          id: 'cotizador',
          display: '898',
          to: 898,
          label: 'Excel cells the quote calculator reproduces without exposing the price list',
          source: 'Quote calculator',
          href: '#trabajo',
        },
      ],
    },
    cases: {
      label: 'Case studies',
      stepLabel: 'Step {n} of {total}',
      firma: {
        id: 'caso-firma',
        context: 'GAF Technology Solutions',
        title: 'Electronic signature with identity verification',
        summary:
          "A 24-page document that used to be filled in by hand, now generated from templates and signed after verifying the client's identity.",
        steps: [
          {
            title: 'The problem',
            body: 'The previous module had fallen out of use, and the 24-page document was filled in by hand for each process.',
          },
          {
            title: 'Templates per product',
            body: 'I built the module from scratch: the document generates itself, with a different template for each product, and a team member reviews and approves the draft.',
          },
          {
            title: 'The hard part: everything has to fit before signing',
            body: "The data is checked with an external verification provider, and identity is confirmed with a one-time code or with questions only the holder can answer. I designed the flow as a state machine over the provider's asynchronous responses: it always ends in a valid document or in an error the user can fix.",
          },
          {
            title: 'The result',
            body: 'The provider returns the signed document with a fingerprint that proves it was not altered; every step is recorded and a copy is backed up in S3. The whole process takes about 20 minutes.',
          },
        ],
        tags: ['Laravel', 'Vue.js', 'Python', 'TransUnion', 'AWS S3'],
        caption: 'Signing flow',
        diagram: {
          aria: 'Diagram: from 24 pages filled in by hand to a flow of template, approved draft, data and identity verification, signature and backup',
          hojas: { cifra: '24', nota: 'pages by hand' },
          plantilla: { titulo: 'Template', sub: 'one per product' },
          borrador: { titulo: 'Draft', sub: 'reviewed and approved' },
          verificacion: { titulo: 'Verification', sub: 'external provider' },
          identidad: { titulo: 'Identity', sub: 'code or questions' },
          error: { titulo: 'Fixable error', sub: 'back to the failed step' },
          firmado: { titulo: 'Signed', sub: 'sealed, unaltered' },
          respaldo: { titulo: 'AWS S3', sub: 'backup and record' },
          tiempo: { cifra: '≈20 min', nota: 'the whole process' },
        },
      },
      normalizacion: {
        id: 'caso-normalizacion',
        context: 'GAF Technology Solutions',
        title: 'Database normalisation',
        summary:
          'Flat, disorganised tables turned into a relational model, with a single catalogue and no duplicated data.',
        steps: [
          {
            title: 'The mess',
            body: 'A flat table with 159 columns: the same data stored several times under different names, empty columns and metadata from the previous system.',
          },
          {
            title: 'One decision per column',
            body: 'I reviewed every column and gave it a justified destination: migrate, merge or discard. 137 did not make it into the new model; the empty ones I traced back to their real source.',
          },
          {
            title: 'A single catalogue',
            body: 'Thousands of codes had several different descriptions for the same thing. I grouped the variants with regular expressions and with AI, and each grouping was approved by manual review before entering the single catalogue: one code, one concept.',
          },
          {
            title: 'Three sources, one table',
            body: 'Three sources that stored different kinds of movements separately now flow into a single table, which tells each kind apart and links to the rest of the model through keys. The analysis, the model and the migration scripts are mine.',
          },
        ],
        tags: ['PostgreSQL', 'SQL', 'Data modelling', 'Migrations'],
        caption: 'From flat table to model',
        diagram: {
          aria: 'Diagram: a flat table of 159 columns is classified, codes with several descriptions are reduced to a single catalogue and three sources flow into one table linked by keys',
          tablaNota: '159 columns in a single flat table',
          grupos: { conservan: 'migrated or merged', redundantes: 'redundant', vacias: 'empty or unused' },
          descartadas: { cifra: '137', nota: 'columns discarded, each with its reason' },
          variantesNota: 'one code, several descriptions',
          conceptoNota: 'one code, one concept',
          metodo: {
            nota: 'how the variants were grouped',
            regex: 'regular expressions',
            ia: 'AI',
            revision: 'review',
            aprobacion: 'each grouping, approved by hand',
          },
          fuentesNota: 'three different sources',
          tabla: { titulo: 'A single table', sub: 'no duplicated data' },
          clavesNota: 'linked to the rest of the model by keys',
        },
      },
      reglas: {
        id: 'caso-reglas',
        context: 'GAF Technology Solutions and CK Comercializadora',
        title: 'Rules engine for credit applications',
        summary:
          'Applications no longer depend on the office: a form validates live against configurable rules and delivers the data to GAF through an API.',
        steps: [
          {
            title: 'The starting point',
            body: 'Applications were only taken at the office, and the information was not centralised.',
          },
          {
            title: 'Rules as data',
            body: 'I built a rules engine from scratch: who can apply, which limits apply and which documents are required in each case live in PostgreSQL. The code does not know what the rules are, only how to apply them, and the form validates against them as it is filled in. The form is mine too, from the interface to the validations.',
          },
          {
            title: 'Delivery through an API',
            body: 'The data reaches GAF already validated. A colleague created the submission API; I grew it with the model: I changed the payload, added parameters and adapted it every time the rules changed.',
          },
          {
            title: 'The business team decides without a deploy',
            body: 'The parameters are edited in a GAF module I also built. A change of limit reaches the form without touching code or waiting for a deploy.',
          },
        ],
        tags: ['Laravel', 'PostgreSQL', 'REST APIs', 'Vue.js', 'Inertia.js'],
        caption: 'From the form to GAF',
        diagram: {
          aria: 'Diagram: from the office counter to a form that validates with a rules engine, sends the data to GAF through an API and applies the parameters the business team edits',
          ventanilla: { titulo: 'Office counter', sub: 'applications only in person' },
          formulario: 'Form',
          checks: ['can apply', 'within the limit', 'documents complete'],
          motor: { titulo: 'Rules engine', sub: 'rules as data' },
          envio: 'validated POST',
          gaf: { titulo: 'GAF', sub: 'application recorded' },
          parametros: { titulo: 'Parameters module', sub: 'edited by the business team' },
          sinDespliegue: 'no deploy',
          efecto: 'a limit changes and the form applies it',
        },
      },
    },
    more: {
      title: 'More work',
      intro: 'Pick a project to see how it is built.',
      listLabel: 'Projects',
      projects: [
        {
          id: 'puntaje',
          name: 'Scoring pipeline',
          figure: '320,000+',
          figureLabel: 'people whose score is recalculated every month',
          line: 'A scoring model taken to production with a monthly run and loading in batches of 5,000.',
          body: 'The model that calculates the score lived in a script owned by another team. I packaged it in a container that runs every month: it extracts the data, checks that the model was regenerated and loads the results in batches. It is idempotent and resumable: if it fails halfway, it is rerun without duplicating anything, and invalid rows are discarded without stopping the load. The model is not mine; the pipeline that puts it into production is.',
          nodes: [
            { titulo: 'PostgreSQL', sub: 'source data' },
            { titulo: 'Container', sub: 'monthly run' },
            { titulo: 'Model', sub: 'regenerated and checked' },
            { titulo: 'Load', sub: 'batches of 5,000' },
            { titulo: 'PostgreSQL', sub: 'scores' },
          ],
          tags: ['Python', 'PostgreSQL', 'Docker', 'Laravel'],
        },
        {
          id: 'consultas',
          name: 'Query optimisation',
          figure: '39 s → 5 s',
          figureLabel: 'response time, in the measured case',
          line: 'A heavy query stopped processing all the data before responding.',
          body: 'The query processed all the data before returning the first result. I limited the scope to what was requested before querying, created indexes for the joins and filters, and the response is paginated.',
          nodes: [
            { titulo: 'Query', sub: 'heavy search' },
            { titulo: 'Scope', sub: 'only what is asked' },
            { titulo: 'Indexes', sub: 'joins and filters' },
            { titulo: 'Database', sub: 'consolidated view' },
            { titulo: 'Response', sub: 'paginated' },
          ],
          tags: ['PostgreSQL', 'SQL', 'Laravel', 'Eloquent ORM'],
        },
        {
          id: 'accesos',
          name: 'Access control',
          figure: '17 modules',
          figureLabel: 'with permissions',
          line: 'Permission tree down to the option level, email MFA and a migration that never stopped operations.',
          body: 'Permission tree across 17 modules, down to option and sub-process level, with existing users and roles migrated without interrupting operations. Email MFA when signing in from a new device.',
          nodes: [
            { titulo: 'User', sub: 'new device' },
            { titulo: 'MFA', sub: 'code by email' },
            { titulo: 'Role', sub: 'migrated' },
            { titulo: 'Permissions', sub: 'option and sub-process' },
            { titulo: 'Modules', sub: '17 covered' },
          ],
          tags: ['Spatie Permission', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'capas',
          name: 'Layered architecture',
          figure: '6 years',
          figureLabel: 'of legacy code',
          line: 'First stage of the legacy code migration, with no raw SQL left in the controllers.',
          body: 'First stage of migrating six years of code to a layered architecture, module by module with a review by the tech lead on every delivery, until no raw SQL was left in the controllers.',
          nodes: [
            { titulo: 'Controller', sub: 'no raw SQL' },
            { titulo: 'Service', sub: 'business logic' },
            { titulo: 'Repository', sub: 'data access' },
            { titulo: 'PostgreSQL', sub: 'organised queries' },
          ],
          tags: ['Layered architecture', 'Laravel', 'PostgreSQL'],
        },
        {
          id: 'infra',
          name: 'Infrastructure',
          figure: '0 outages',
          figureLabel: 'of service during the migration',
          line: 'An operating system upgrade on the GCP server, used to move the application to containers.',
          body: 'The GCP virtual machine had to move to a new operating system version. The change was used to dockerise the application, which until then was installed directly on the system: I moved it to containers on a new instance, configured for the new version, with nginx in front and HTTPS through Certbot. The new instance was validated while the old one was still in production, and I worked on the deployment workflows with GitHub Actions. Shutting down the old instance was done by the infrastructure lead.',
          nodes: [
            { titulo: 'Old machine', sub: 'no containers' },
            { titulo: 'New machine', sub: 'upgraded system' },
            { titulo: 'Docker', sub: 'containers' },
            { titulo: 'Nginx', sub: 'proxy and HTTPS' },
            { titulo: 'DNS', sub: 'switched in parallel' },
          ],
          tags: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot', 'GitHub Actions'],
        },
        {
          id: 'gestienda',
          name: 'Gestienda',
          figure: 'in production',
          figureLabel: 'with a real client',
          line: 'Credit sales and inventory for small businesses, offline too.',
          body: 'Credit sales, collections and inventory for small businesses. The balance and limit rules live in PostgreSQL; offline, each operation waits in a local queue and is sent in order without duplicates. Production migrations are done with a backup and a check of every balance.',
          nodes: [
            { titulo: 'App', sub: 'offline too' },
            { titulo: 'Local queue', sub: 'unique id per operation' },
            { titulo: 'Supabase', sub: 'permissions per store' },
            { titulo: 'PostgreSQL', sub: 'balance by trigger' },
          ],
          tags: ['React', 'JavaScript', 'PostgreSQL', 'Supabase', 'PWA'],
        },
        {
          id: 'cotizador',
          name: 'Quote calculator',
          figure: '898 cells',
          figureLabel: 'of the Excel sheet reproduced',
          line: "Reproduces a glazier's price sheet without handing over the list.",
          body: "A glazier's price sheet, extracted once to JSON. The engine reproduces all 898 cells and the API returns only the requested combination, without handing over the price list.",
          nodes: [
            { titulo: 'Excel', sub: "the client's" },
            { titulo: 'Extraction', sub: 'once, to JSON' },
            { titulo: 'Engine', sub: 'Python and FastAPI' },
            { titulo: 'API', sub: 'only what is asked' },
            { titulo: 'Site', sub: 'prerendered' },
          ],
          tags: ['Python', 'FastAPI', 'Vue.js', 'Tailwind CSS', 'Vercel'],
        },
      ],
    },
    stack: {
      title: 'Stack',
      intro:
        'Tap or hover over a technology to see which projects used it, or over a project to see what it was built with.',
      projectsTitle: 'Projects',
      areas: [
        { area: 'Backend', items: ['PHP', 'Laravel', 'Eloquent', 'Laravel queues and jobs', 'Python', 'FastAPI', 'REST APIs'] },
        { area: 'Data', items: ['PostgreSQL', 'SQL', 'Data modelling', 'Supabase'] },
        { area: 'Security', items: ['Spatie Permission', 'MFA', 'reCAPTCHA Enterprise', 'Snyk', 'Gitleaks'] },
        { area: 'Integrations', items: ['TransUnion', 'AWS S3'] },
        { area: 'Infrastructure', items: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot', 'GitHub Actions', 'Vercel'] },
        { area: 'Frontend', items: ['Vue.js', 'Inertia.js', 'React', 'JavaScript', 'Tailwind CSS', 'PWA'] },
      ],
      projects: [
        { id: 'firma', name: 'Electronic signature', items: ['Laravel', 'PHP', 'Laravel queues and jobs', 'Vue.js', 'Python', 'TransUnion', 'AWS S3'] },
        { id: 'normalizacion', name: 'Normalisation', items: ['PostgreSQL', 'SQL', 'Data modelling'] },
        { id: 'reglas', name: 'Rules engine', items: ['Laravel', 'PHP', 'PostgreSQL', 'REST APIs', 'Vue.js', 'Inertia.js', 'reCAPTCHA Enterprise'] },
        { id: 'puntaje', name: 'Scoring pipeline', items: ['Python', 'PostgreSQL', 'Docker', 'Laravel', 'PHP'] },
        { id: 'consultas', name: 'Query optimisation', items: ['PostgreSQL', 'SQL', 'Laravel', 'PHP', 'Eloquent'] },
        { id: 'accesos', name: 'Access control', items: ['Laravel', 'PHP', 'Spatie Permission', 'MFA', 'PostgreSQL'] },
        { id: 'capas', name: 'Layered architecture', items: ['Laravel', 'PHP', 'PostgreSQL'] },
        { id: 'infra', name: 'Infrastructure', items: ['Docker', 'Linux', 'Nginx', 'GCP', 'Certbot', 'GitHub Actions', 'Snyk', 'Gitleaks'] },
        { id: 'gestienda', name: 'Gestienda', items: ['PostgreSQL', 'Supabase', 'React', 'JavaScript', 'PWA'] },
        { id: 'cotizador', name: 'Quote calculator', items: ['Python', 'FastAPI', 'Vue.js', 'Tailwind CSS', 'Vercel'] },
      ],
      howIWork: {
        label: 'How I work:',
        text: 'Git with branches and pull requests, code review, sprints (Scrum), PHPUnit.',
      },
    },
    agent: {
      title: 'Ask my agent',
      intro:
        'It answers with what it knows about my work: why I made each decision, how I work and what is behind each project. It can also book a call.',
      placeholder: 'Type your question',
      fieldLabel: 'Your question for the agent',
      send: 'Ask',
      suggestions: [
        "Why do the engine's rules live in the database and not in the code?",
        'How did you decide which columns to discard?',
        'What happens if identity verification fails?',
        'Can we book a call?',
      ],
      disclaimer: 'An agent answers, not Wilfred. It can make mistakes.',
      cv: 'Download CV',
    },
    footer: {
      rights: '© 2026 Wilfred Morales.',
      code: "This site's code is public.",
    },
  },
} satisfies Profile;
