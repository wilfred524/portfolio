
export interface Employment {
  id: string;
  employer: string;
  tagline?: string;
  role: string;
  period: string;
  mode?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  role?: string;
  period?: string;
  metrics?: { value: string; label: string }[];
  body?: {
    problem: string;
    hard: string;
    result: string;
  };
  brief?: string;
  tags: string[];
  url?: string;
  diagram?: string;
}

export interface ProjectGroup {
  category: string;
  employmentId?: string;
  note?: string;
  items: ProjectItem[];
}

export interface Fact {
  id: 'education' | 'languages' | 'mode' | 'domain';
  label: string;
  value: string;
  href?: string;
  hrefLabel?: string;
}

export interface SkillGroup {
  area: string;
  items: string[];
}

export interface UiStrings {
  sections: {
    experience: string;
    skills: string;
    contact: string;
    colophon: string;
    profile: string;
  };
  blocks: { problem: string; hard: string; result: string };
  project: {
    open: string;
    close: string;
    metrics: string;
    stack: string;
    visit: string;
    diagram: string;
    diagramHint: string;
    diagramOpen: string;
  };
  viewCode: string;
  planes: {
    ariaLabel: string;
    previous: string;
    next: string;
    threshold: string;
    context: string;
    data: string;
    platform: string;
    own: string;
    stack: string;
    contact: string;
    enter: string;
    skipToWork: string;
    documentMode: string;
    observatoryMode: string;
    skipToContent: string;
    position: string;
  };
  chat: {
    title: string;
    intro: string;
    placeholder: string;
    send: string;
    thinking: string;
    error: string;
    logLabel: string;
    disclaimer: string;
    launcher: string;
    closeLabel: string;
    invite: string;
    inviteDismiss: string;
  };
}

export interface Nodo {
  titulo: string;
  sub: string;
}

export interface Paso {
  title: string;
  body: string;
}

export interface CaseStudy<D> {
  id: string;
  context: string;
  title: string;
  summary: string;
  steps: Paso[];
  tags: string[];
  caption: string;
  diagram: D;
}

export interface DiagramaFirma {
  aria: string;
  hojas: { cifra: string; nota: string };
  plantilla: Nodo;
  borrador: Nodo;
  verificacion: Nodo;
  identidad: Nodo;
  error: Nodo;
  firmado: Nodo;
  respaldo: Nodo;
  tiempo: { cifra: string; nota: string };
}

export interface DiagramaNormalizacion {
  aria: string;
  tablaNota: string;
  grupos: { conservan: string; redundantes: string; vacias: string };
  descartadas: { cifra: string; nota: string };
  variantesNota: string;
  conceptoNota: string;
  metodo: { nota: string; regex: string; ia: string; revision: string; aprobacion: string };
  fuentesNota: string;
  tabla: Nodo;
  clavesNota: string;
}

export interface DiagramaReglas {
  aria: string;
  ventanilla: Nodo;
  formulario: string;
  checks: [string, string, string];
  motor: Nodo;
  envio: string;
  gaf: Nodo;
  parametros: Nodo;
  sinDespliegue: string;
  efecto: string;
}

export interface Cifra {
  id: string;
  display: string;
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  source: string;
  href: string;
}

export interface Obra {
  id: string;
  name: string;
  figure: string;
  figureLabel: string;
  line: string;
  body: string;
  nodes: Nodo[];
  tags: string[];
}

export interface SiteCopy {
  locale: string;
  nav: {
    label: string;
    skip: string;
    cases: string;
    more: string;
    stack: string;
    agent: string;
    cv: string;
    toDark: string;
    toLight: string;
  };
  hero: {
    status: string;
    techLabel: string;
    tech: string[];
    primary: string;
    secondary: string;
  };
  figures: { title: string; items: Cifra[] };
  cases: {
    label: string;
    stepLabel: string;
    firma: CaseStudy<DiagramaFirma>;
    normalizacion: CaseStudy<DiagramaNormalizacion>;
    reglas: CaseStudy<DiagramaReglas>;
  };
  more: { title: string; intro: string; listLabel: string; projects: Obra[] };
  stack: {
    title: string;
    intro: string;
    projectsTitle: string;
    areas: SkillGroup[];
    projects: { id: string; name: string; items: string[] }[];
    howIWork: { label: string; text: string };
  };
  agent: {
    title: string;
    intro: string;
    placeholder: string;
    fieldLabel: string;
    send: string;
    suggestions: string[];
    disclaimer: string;
    cv: string;
  };
  footer: { rights: string; code: string };
}

export interface Profile {
  name: string;
  role: string;
  stack: string;
  credential: string;
  availability: string;
  trajectory: string;
  heroSlogan: { start: string; link: string; end: string };
  location: string;
  email: string;
  phone: string;
  repoUrl: string;
  siteUrl: string;
  cv: { label: string; url: string };
  colophon: string;
  facts: Fact[];
  skillGroups: SkillGroup[];
  employments: Employment[];
  projectGroups: ProjectGroup[];
  social: { label: string; url: string }[];
  ui: UiStrings;
  site: SiteCopy;
}
