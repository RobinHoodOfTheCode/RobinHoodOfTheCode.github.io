// Todo el texto del sitio, en español y en inglés.
// Para sumar un proyecto, agregue un objeto a `proyectos` y corra `npm run build`.

export const perfil = {
  nombre: 'Rafael Calix',
  sitio: 'https://robinhoodofthecode.github.io/',
  github: 'https://github.com/RobinHoodOfTheCode',
  // Se muestran en Contacto solo si tienen valor.
  correo: '',
  linkedin: '',
};

// Categorías, en el orden de los filtros.
export const categorias = ['banca', 'salud', 'gobierno', 'empresa', 'infra'];

// Gráfica de la portada: commits propios por proyecto en 2026, de mayor a menor
// (git log de cada repositorio; VGIL suma su API y su web).
export const commits = [
  { valor: 266, es: 'Back-office BANADESA', en: 'Bank back office' },
  { valor: 193, es: 'Sistema de clínica CMSA', en: 'CMSA clinic system' },
  { valor: 164, es: 'VGIL, monitoreo del core', en: 'VGIL core monitoring' },
  { valor: 99, es: 'Plataforma DevOps', en: 'DevOps platform' },
  { valor: 92, es: 'Solicitudes de Crédito', en: 'Credit applications' },
  { valor: 84, es: 'Control Legal', en: 'Legal case management' },
];

export const textos = {
  es: {
    lang: 'es',
    locale: 'es_HN',
    titulo: 'Rafael Calix · Ingeniero en Sistemas y Ciberseguridad',
    descripcion:
      'Portafolio de Rafael Calix: sistemas para banca, salud y sector público hechos en Honduras con .NET, React y PostgreSQL, con la seguridad desde el diseño.',
    saltar: 'Saltar al contenido',
    nav: { proyectos: 'Proyectos', trayectoria: 'Trayectoria', habilidades: 'Habilidades', contacto: 'Contacto' },
    idioma: 'Idioma',
    tema: 'Cambiar entre tema claro y oscuro',
    hero: {
      antetitulo: 'Ingeniero en Sistemas · Ciberseguridad · Full-stack',
      titulo: 'Construyo software que se usa todos los días, con la seguridad desde el diseño.',
      resalte: 'con la seguridad desde el diseño',
      entrada:
        'Soy Rafael Calix, de Tegucigalpa, Honduras. Diseño, programo y pongo en marcha sistemas para banca, salud y sector público: la banca en línea y el crédito de un banco estatal, la operación de una clínica y su laboratorio, y el archivo digital de 53,871 contratos docentes.',
      verProyectos: 'Ver proyectos',
    },
    grafica: {
      titulo: 'Commits propios por proyecto',
      nota: '2026 · los seis proyectos con más trabajo',
      unidad: 'commits',
    },
    cifras: [
      { valor: '20', texto: 'sistemas construidos' },
      { valor: '1,300+', texto: 'commits propios en 2026' },
      { valor: '53,871', texto: 'contratos docentes digitalizados' },
      { valor: '4', texto: 'sectores: banca, salud, gobierno y empresas' },
    ],
    proyectos: {
      antetitulo: 'Proyectos',
      titulo: 'Lo que he construido',
      entrada:
        'Sistemas en producción, en pruebas y en desarrollo. Los repositorios son privados porque pertenecen a clientes y al banco; las descripciones omiten detalles de infraestructura.',
      filtros: 'Filtrar proyectos por sector',
      todos: 'Todos',
      mostrando: (n) => `Mostrando ${n} ${n === 1 ? 'proyecto' : 'proyectos'}`,
      rol: 'Rol',
      detalles: 'Ver detalles',
      menos: 'Ocultar detalles',
      privado: 'Código privado',
    },
    categorias: {
      banca: 'Banca',
      salud: 'Salud',
      gobierno: 'Sector público',
      empresa: 'Empresas',
      infra: 'Infraestructura',
    },
    trayectoria: {
      antetitulo: 'Trayectoria',
      titulo: 'Dónde he trabajado',
      items: [
        {
          fecha: 'Actualidad',
          lugar: 'BANADESA · Gerencia de Tecnología',
          cargo: 'Desarrollo de sistemas y ciberseguridad',
          texto:
            'Desarrollo los sistemas de la nueva arquitectura del banco: back-office, crédito, control legal, identidad con Active Directory, banca en línea web y móvil, monitoreo del core y la plataforma DevOps de los ambientes de desarrollo, pruebas y producción.',
        },
        {
          fecha: '2026',
          lugar: 'Proyectos independientes',
          cargo: 'Desarrollo a la medida',
          texto:
            'Sistemas para una clínica, un laboratorio clínico, una productora audiovisual y una escuela de computación, desde el levantamiento de requisitos hasta el despliegue y la capacitación del personal.',
        },
        {
          fecha: '2023',
          lugar: 'Secretaría de Educación · PROHECO',
          cargo: 'Práctica profesional',
          texto:
            'Construí en equipo, en tres meses, el gestor documental que digitalizó el archivo de contratos docentes del programa. Sigue en producción.',
        },
      ],
    },
    habilidades: {
      antetitulo: 'Habilidades',
      titulo: 'Con qué trabajo',
      grupos: [
        { titulo: 'Backend', items: ['C# / .NET 10', 'ASP.NET Core', 'Clean Architecture', 'Dapper', 'Node.js', 'Express', 'Python'] },
        { titulo: 'Frontend y móvil', items: ['React 19', 'Next.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Native', 'Expo'] },
        { titulo: 'Datos', items: ['SQL Server', 'PostgreSQL', 'Oracle', 'Procedimientos almacenados', 'Prisma', 'Drizzle ORM'] },
        { titulo: 'DevOps', items: ['Docker', 'Docker Compose', 'Kubernetes (k3s)', 'Helm', 'GitHub Actions', 'nginx', 'Linux'] },
        { titulo: 'Seguridad', items: ['Active Directory / LDAP', 'JWT', '2FA con TOTP', 'Argon2id', 'CSP', 'Bitácoras auditables', 'Palo Alto', 'Cisco', 'Fortinet'] },
        { titulo: 'Normativa y método', items: ['CNBS y BCH', 'ISO/IEC 27001', 'NIST CSF', 'Pruebas automatizadas', 'Desarrollo asistido por IA'] },
      ],
    },
    metodo: {
      antetitulo: 'Método',
      titulo: 'Cómo trabajo',
      items: [
        { titulo: 'Seguridad desde el diseño', texto: 'Autenticación fuerte, permisos mínimos por rol y bitácoras que no se pueden alterar sin dejar rastro.' },
        { titulo: 'Pruebas contra la base real', texto: 'Pruebas automatizadas contra la base de datos de verdad, no contra simulaciones, e integración continua en cada cambio.' },
        { titulo: 'Documentación que se usa', texto: 'Manuales, runbooks y guías de capacitación escritos para quien opera el sistema, no para archivarlos.' },
        { titulo: 'IA con criterio', texto: 'Agentes de IA para acelerar el desarrollo y la revisión, siempre con revisión humana y reglas claras.' },
      ],
    },
    contacto: {
      antetitulo: 'Contacto',
      titulo: '¿Un proyecto o una vacante? Conversemos.',
      texto: 'Estoy abierto a proyectos a la medida y a oportunidades en desarrollo de software y ciberseguridad.',
      correo: 'Escribir un correo',
    },
    pie: 'Hecho a mano con HTML, CSS y un poco de JavaScript.',
  },

  en: {
    lang: 'en',
    locale: 'en_US',
    titulo: 'Rafael Calix · Systems Engineer and Cybersecurity',
    descripcion:
      'Portfolio of Rafael Calix: banking, healthcare and public-sector systems built in Honduras with .NET, React and PostgreSQL, with security designed in from the start.',
    saltar: 'Skip to content',
    nav: { proyectos: 'Projects', trayectoria: 'Experience', habilidades: 'Skills', contacto: 'Contact' },
    idioma: 'Language',
    tema: 'Switch between light and dark theme',
    hero: {
      antetitulo: 'Systems Engineer · Cybersecurity · Full-stack',
      titulo: 'I build software people rely on every day, with security designed in from the start.',
      resalte: 'with security designed in from the start',
      entrada:
        "I'm Rafael Calix, based in Tegucigalpa, Honduras. I design, build and ship systems for banking, healthcare and the public sector: online banking and lending for a state-owned bank, operations for a clinic and its lab, and the digital archive of 53,871 teacher contracts.",
      verProyectos: 'See projects',
    },
    grafica: {
      titulo: 'Commits authored per project',
      nota: '2026 · the six projects with the most work',
      unidad: 'commits',
    },
    cifras: [
      { valor: '20', texto: 'systems built' },
      { valor: '1,300+', texto: 'commits authored in 2026' },
      { valor: '53,871', texto: 'teacher contracts digitized' },
      { valor: '4', texto: 'sectors: banking, healthcare, government and business' },
    ],
    proyectos: {
      antetitulo: 'Projects',
      titulo: "What I've built",
      entrada:
        'Systems in production, in testing and in development. The repositories are private because they belong to clients and to the bank; descriptions leave out infrastructure details.',
      filtros: 'Filter projects by sector',
      todos: 'All',
      mostrando: (n) => `Showing ${n} ${n === 1 ? 'project' : 'projects'}`,
      rol: 'Role',
      detalles: 'Show details',
      menos: 'Hide details',
      privado: 'Private code',
    },
    categorias: {
      banca: 'Banking',
      salud: 'Healthcare',
      gobierno: 'Public sector',
      empresa: 'Business',
      infra: 'Infrastructure',
    },
    trayectoria: {
      antetitulo: 'Experience',
      titulo: "Where I've worked",
      items: [
        {
          fecha: 'Present',
          lugar: 'BANADESA · Technology Department',
          cargo: 'Software development and cybersecurity',
          texto:
            "I build the systems of the bank's new architecture: back office, lending, legal case management, Active Directory identity, web and mobile online banking, core monitoring, and the DevOps platform for the development, testing and production environments.",
        },
        {
          fecha: '2026',
          lugar: 'Independent projects',
          cargo: 'Custom software',
          texto:
            'Systems for a clinic, a clinical lab, an audiovisual production company and a computer school, from requirements gathering to deployment and staff training.',
        },
        {
          fecha: '2023',
          lugar: 'Ministry of Education · PROHECO',
          cargo: 'Professional internship',
          texto:
            "Built, as part of a team and in three months, the document management system that digitized the program's archive of teacher contracts. It is still in production.",
        },
      ],
    },
    habilidades: {
      antetitulo: 'Skills',
      titulo: 'What I work with',
      grupos: [
        { titulo: 'Backend', items: ['C# / .NET 10', 'ASP.NET Core', 'Clean Architecture', 'Dapper', 'Node.js', 'Express', 'Python'] },
        { titulo: 'Frontend and mobile', items: ['React 19', 'Next.js', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Native', 'Expo'] },
        { titulo: 'Data', items: ['SQL Server', 'PostgreSQL', 'Oracle', 'Stored procedures', 'Prisma', 'Drizzle ORM'] },
        { titulo: 'DevOps', items: ['Docker', 'Docker Compose', 'Kubernetes (k3s)', 'Helm', 'GitHub Actions', 'nginx', 'Linux'] },
        { titulo: 'Security', items: ['Active Directory / LDAP', 'JWT', 'TOTP 2FA', 'Argon2id', 'CSP', 'Audit logging', 'Palo Alto', 'Cisco', 'Fortinet'] },
        { titulo: 'Compliance and practice', items: ['CNBS and BCH regulation', 'ISO/IEC 27001', 'NIST CSF', 'Automated testing', 'AI-assisted development'] },
      ],
    },
    metodo: {
      antetitulo: 'Approach',
      titulo: 'How I work',
      items: [
        { titulo: 'Security by design', texto: 'Strong authentication, least privilege per role, and audit logs that cannot be altered without leaving a trace.' },
        { titulo: 'Tests against the real database', texto: 'Automated tests run against the actual database, not mocks, with continuous integration on every change.' },
        { titulo: 'Documentation people use', texto: 'Manuals, runbooks and training guides written for the people who operate the system, not for a shelf.' },
        { titulo: 'AI with judgment', texto: 'AI agents to speed up development and review, always with human review and clear rules.' },
      ],
    },
    contacto: {
      antetitulo: 'Contact',
      titulo: "A project or an opening? Let's talk.",
      texto: "I'm open to custom software projects and to roles in software development and cybersecurity.",
      correo: 'Send an email',
    },
    pie: 'Hand-built with HTML, CSS and a little JavaScript.',
  },
};

// Proyectos. `destacado: true` los muestra grandes y con los detalles abiertos.
// El orden de esta lista es el orden en la página.
export const proyectos = [
  {
    id: 'backoffice',
    categoria: 'banca',
    destacado: true,
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['React 19', 'Vite 7', 'Tailwind CSS 4', 'TanStack Table', '.NET 10', 'SQL Server'],
    es: {
      titulo: 'Back-office de la nueva arquitectura',
      rol: 'Desarrollador principal',
      resumen: 'Portal interno del banco: el personal entra con su cuenta de Windows y ve solo los módulos de su rol.',
      cifra: { valor: '266', texto: 'commits propios' },
      puntos: [
        'Solicitudes de Crédito: cotizador con plan de pago y costo anual total, precalificación, catálogo de productos y política de crédito versionada con aprobación.',
        'Control Legal: casos, audiencias y plazos con alertas, tablero e informe mensual en Excel.',
        'Seguridad: qué rol puede llamar a cada endpoint, permisos por persona y sesiones activas.',
      ],
    },
    en: {
      titulo: "Back office for the bank's new architecture",
      rol: 'Lead developer',
      resumen: 'Internal portal where staff sign in with their Windows account and see only the modules their role allows.',
      cifra: { valor: '266', texto: 'commits authored' },
      puntos: [
        'Credit applications: loan quotes with payment schedule and total annual cost, pre-qualification, a product catalog and a versioned credit policy with approvals.',
        'Legal case management: cases, hearings and deadlines with alerts, a dashboard and a monthly Excel report.',
        'Security: per-role endpoint authorization, per-person grants and active session control.',
      ],
    },
  },
  {
    id: 'ebank',
    categoria: 'banca',
    destacado: true,
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'React Native', 'Expo', 'TypeScript'],
    es: {
      titulo: 'Banca en línea, web y móvil',
      rol: 'Desarrollador principal',
      resumen: 'La banca en línea para los clientes del banco, en el navegador y como app para Android e iOS.',
      cifra: { valor: '2FA', texto: 'TOTP en el inicio de sesión y en transferencias' },
      puntos: [
        'Cuentas con saldos, detalle de la tarjeta de débito y estados de cuenta exportables en varios formatos.',
        'Transferencias con confirmación reforzada por soft-token TOTP (Authenticator).',
        'Una sesión por dispositivo, aviso de cierre por inicio en otro equipo y renovación segura del token.',
        'App móvil con Expo y React Native: vinculación del autenticador, token en vivo y animaciones con Reanimated.',
      ],
    },
    en: {
      titulo: 'Online banking, web and mobile',
      rol: 'Lead developer',
      resumen: "Online banking for the bank's customers, in the browser and as an Android and iOS app.",
      cifra: { valor: '2FA', texto: 'TOTP on sign-in and on transfers' },
      puntos: [
        'Accounts with balances, debit card details and statements exportable in several formats.',
        'Transfers with step-up confirmation through a TOTP soft token (Authenticator).',
        'One session per device, a notice when signed out by a login elsewhere, and secure token refresh.',
        'Mobile app with Expo and React Native: authenticator enrollment, live token and Reanimated animations.',
      ],
    },
  },
  {
    id: 'sigap',
    categoria: 'gobierno',
    destacado: true,
    anio: '2026',
    cliente: 'Producto propio',
    clienteEn: 'Own product',
    stack: ['.NET 10', 'Dapper', 'PostgreSQL 18', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Docker'],
    es: {
      titulo: 'SIGAP: gestor de archivo documental',
      rol: 'Autor',
      resumen:
        'Producto para que instituciones hondureñas, públicas y privadas, lleven su archivo con valor probatorio: cada documento se puede verificar años después.',
      cifra: { valor: '216', texto: 'requisitos normativos trazados' },
      puntos: [
        'Archivo con el escaneo y su huella SHA-256; la baja exige un motivo y nunca borra el original.',
        'Búsqueda sin tildes, expedientes, cuadro de clasificación y tabla de retención.',
        'Bitácora encadenada que se puede verificar, con usuarios y roles.',
        'Requisitos tomados de ISO, MoReq2010, DoD 5015.02, NARA y el marco legal hondureño.',
        '130 pruebas automatizadas, todas sobre PostgreSQL real.',
      ],
    },
    en: {
      titulo: 'SIGAP: records management system',
      rol: 'Author',
      resumen:
        'A product for Honduran institutions, public and private, to keep records with evidentiary value: every document can be verified years later.',
      cifra: { valor: '216', texto: 'standards requirements traced' },
      puntos: [
        'Filing with the scan and its SHA-256 fingerprint; disposal requires a reason and never deletes the original.',
        'Accent-insensitive search, case files, a classification scheme and a retention schedule.',
        'Verifiable hash-chained audit log, with users and roles.',
        'Requirements drawn from ISO, MoReq2010, DoD 5015.02, NARA and Honduran law.',
        '130 automated tests, all against a real PostgreSQL database.',
      ],
    },
  },
  {
    id: 'cmsa',
    categoria: 'salud',
    destacado: true,
    anio: '2026',
    cliente: 'Clínica Médica San Antonio',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Zod'],
    es: {
      titulo: 'Sistema integral de clínica',
      rol: 'Autor',
      resumen: 'La operación de una clínica con farmacia y laboratorio en Olancho, de la recepción a la facturación, en un solo sistema.',
      cifra: { valor: '6', texto: 'módulos integrados' },
      puntos: [
        'Punto de venta y facturación con caja por cajero, impuestos y varios métodos de pago.',
        'Farmacia con lotes, fechas de vencimiento y alertas de existencia mínima.',
        'Laboratorio con órdenes y resultados, y un informe que el paciente recibe por enlace.',
        'Expediente de pacientes, mantenimiento de equipos médicos y cafetería integrada a la facturación.',
        'Roles con permisos por código, despliegue en servidor propio con nginx y capacitación del personal.',
      ],
    },
    en: {
      titulo: 'Clinic management system',
      rol: 'Author',
      resumen: 'Operations for a clinic with its own pharmacy and lab in Olancho, from front desk to billing, in a single system.',
      cifra: { valor: '6', texto: 'integrated modules' },
      puntos: [
        'Point of sale and billing with per-cashier registers, taxes and several payment methods.',
        'Pharmacy inventory with batches, expiration dates and low-stock alerts.',
        'Lab orders and results, with a report the patient receives by link.',
        'Patient records, medical equipment maintenance and a cafeteria tied into billing.',
        'Roles with code-level permissions, deployment on an on-premises server with nginx, and staff training.',
      ],
    },
  },
  {
    id: 'solicitudes',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['.NET 10', 'Clean Architecture', 'SQL Server', 'Dapper'],
    es: {
      titulo: 'API de Solicitudes de Crédito',
      rol: 'Desarrollador principal',
      resumen: 'Cotizador y precalificador de préstamos personales y por convenio de planilla, con el expediente de cada solicitud de principio a fin.',
      puntos: [
        'Motor de precalificación validado con 66 casos de prueba de referencia.',
        'Siete roles, del ejecutivo al auditor y cumplimiento, con autorización por endpoint.',
        'Catálogo de 16 productos con su política de crédito versionada: borrador, envío a aprobación y decisión.',
        'Dictámenes aprobado, aprobado condicionado y denegado, con bitácora de cambios y de accesos.',
      ],
    },
    en: {
      titulo: 'Credit Applications API',
      rol: 'Lead developer',
      resumen: 'Quote and pre-qualification engine for personal and payroll-deduction loans, covering each application end to end.',
      puntos: [
        'Pre-qualification engine validated against 66 reference test cases.',
        'Seven roles, from loan officer to auditor and compliance, with per-endpoint authorization.',
        'Catalog of 16 products, each with a versioned credit policy: draft, submission and approval.',
        'Approved, conditionally approved and denied decisions, with change and access logs.',
      ],
    },
  },
  {
    id: 'legal',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['.NET 10', 'SQL Server', 'Procedimientos almacenados', 'Excel'],
    stackEn: ['.NET 10', 'SQL Server', 'Stored procedures', 'Excel'],
    es: {
      titulo: 'Control Legal',
      rol: 'Desarrollador principal',
      resumen: 'Sistema de casos de la Asesoría Legal del banco, hecho para reemplazar la hoja de cálculo con la que se llevaban.',
      puntos: [
        'Ficha del caso con partes, etapas, actuaciones, valoraciones y bitácora.',
        'Agenda semanal de audiencias y plazos con alertas configurables.',
        'Importación de la hoja existente con vista previa, y exportación de casos y del informe mensual a Excel.',
      ],
    },
    en: {
      titulo: 'Legal Case Management',
      rol: 'Lead developer',
      resumen: "Case management for the bank's legal department, built to replace the spreadsheet they tracked cases in.",
      puntos: [
        'Case file with parties, stages, filings, valuations and an audit log.',
        'Weekly calendar of hearings and deadlines with configurable alerts.',
        'Import of the existing spreadsheet with a preview, and Excel exports of cases and the monthly report.',
      ],
    },
  },
  {
    id: 'identidad',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['.NET 10', 'Active Directory', 'LDAP / LDAPS', 'JWT'],
    es: {
      titulo: 'Identidad y acceso con Active Directory',
      rol: 'Co-desarrollador',
      resumen: 'Inicio de sesión del back-office con la cuenta del dominio, que emite el token que validan todas las APIs del banco.',
      puntos: [
        'Roles y agencias a partir de grupos de Active Directory, más permisos asignados a la persona.',
        'Cuentas locales para terceros, con fecha de fin obligatoria y contraseña temporal de un solo uso.',
        'Paso de LDAP a LDAPS preparado como un simple cambio de configuración.',
      ],
    },
    en: {
      titulo: 'Identity and access with Active Directory',
      rol: 'Co-developer',
      resumen: 'Back-office sign-in with the domain account, issuing the token that every bank API validates.',
      puntos: [
        'Roles and branches derived from Active Directory groups, plus grants assigned to the person.',
        'Local accounts for third parties, with a mandatory end date and a one-time temporary password.',
        'LDAP-to-LDAPS migration prepared as a configuration-only change.',
      ],
    },
  },
  {
    id: 'pagos',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['React 19', 'Vitest', 'HID DigitalPersona', '.NET 10'],
    es: {
      titulo: 'Caja de pagos de planillas con biometría',
      rol: 'Co-desarrollador',
      resumen: 'Pantalla del cajero para pagar las planillas de empresas: verifica al beneficiario antes de liberar su pago.',
      puntos: [
        'Búsqueda por identidad, verificación del documento y aviso de consentimiento.',
        'Captura de foto y huella dactilar con lector biométrico HID DigitalPersona.',
        'Libera la boleta por unos minutos para cobrarla en caja; la pantalla nunca mueve dinero.',
      ],
    },
    en: {
      titulo: 'Biometric teller screen for payroll payments',
      rol: 'Co-developer',
      resumen: 'Teller screen for paying corporate payrolls: it verifies the beneficiary before releasing the payment.',
      puntos: [
        'Lookup by national ID, document check and consent notice.',
        'Photo and fingerprint capture with an HID DigitalPersona reader.',
        'Releases the payment slip for a few minutes so the teller can pay it; the screen itself never moves money.',
      ],
    },
  },
  {
    id: 'sitio',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['React 19', 'Vite 7', 'Tailwind CSS 4', 'Framer Motion'],
    es: {
      titulo: 'Sitio web institucional',
      rol: 'Colaborador',
      resumen: 'Secciones nuevas y contenido del sitio público del banco.',
      puntos: [
        'Catálogo de activos eventuales con ficha compartible, mapa, visor de fotos a pantalla completa y formulario de oferta.',
        'Catálogo ganadero con simulador de crédito, boletines electrónicos y publicaciones para el usuario financiero.',
      ],
    },
    en: {
      titulo: 'Corporate website',
      rol: 'Contributor',
      resumen: "New sections and content for the bank's public website.",
      puntos: [
        'Foreclosed-assets catalog with shareable listings, a map, a full-screen photo viewer and an offer form.',
        'Livestock catalog with a loan simulator, electronic newsletters and financial-consumer disclosures.',
      ],
    },
  },
  {
    id: 'subastas',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    estado: { es: 'Prototipo', en: 'Prototype' },
    stack: ['React', 'Vite', '.NET 10'],
    es: {
      titulo: 'Subastas electrónicas de activos',
      rol: 'Autor',
      resumen: 'Prototipo del portal ciudadano para subastar en línea los activos eventuales del banco.',
      puntos: [
        'Registro en cuatro pasos: verificación como cliente con 2FA, declaración jurada, depósito de garantía y aceptación de las bases con sello de tiempo y SHA-256.',
        'Catálogo por lotes y sala de puja en vivo, para validar el proceso antes de construir la API.',
      ],
    },
    en: {
      titulo: 'Electronic asset auctions',
      rol: 'Author',
      resumen: "Prototype of the public portal for auctioning the bank's foreclosed assets online.",
      puntos: [
        'Four-step registration: customer verification with 2FA, sworn statement, guarantee deposit, and acceptance of the terms with a timestamp and SHA-256.',
        'Lot catalog and live bidding room, to validate the process before building the API.',
      ],
    },
  },
  {
    id: 'bovinos',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['Python', 'Pillow', 'HTML'],
    es: {
      titulo: 'Catálogo de ganado para WhatsApp',
      rol: 'Autor',
      resumen: 'Generador de un catálogo de venta de ganado bovino en un solo archivo HTML con las fotos incrustadas, fácil de compartir por WhatsApp y en PDF.',
      puntos: ['Corrige la orientación y comprime las fotos, e incluye los certificados de cada ejemplar.'],
    },
    en: {
      titulo: 'Livestock catalog for WhatsApp',
      rol: 'Author',
      resumen: 'Generator for a cattle sales catalog in a single HTML file with embedded photos, easy to share over WhatsApp and as a PDF.',
      puntos: ["Fixes photo orientation, compresses the images and includes each animal's certificates."],
    },
  },
  {
    id: 'costamed',
    categoria: 'salud',
    anio: '2026',
    cliente: 'Laboratorio CostaMed',
    stack: ['React', 'Vite', 'Node.js 22', 'Express', 'PostgreSQL 16', 'Vitest', 'GitHub Actions'],
    es: {
      titulo: 'Sistema de laboratorio clínico',
      rol: 'Autor',
      resumen:
        'Pacientes, órdenes y resultados de laboratorio con validación de la microbióloga, caja y facturación, y entrega del informe por correo y WhatsApp.',
      puntos: [
        'Facturación con CAI conforme a la normativa fiscal hondureña.',
        'Construido sobre la base del sistema de CMSA, con su propio esquema y sin datos del otro cliente.',
        'Pruebas automatizadas del backend y del frontend en cada cambio con GitHub Actions.',
      ],
    },
    en: {
      titulo: 'Clinical lab system',
      rol: 'Author',
      resumen:
        "Patients, lab orders and results with the microbiologist's sign-off, cashier and billing, and report delivery by email and WhatsApp.",
      puntos: [
        'Invoicing with CAI, as required by Honduran tax rules.',
        'Built on the foundation of the CMSA system, with its own schema and none of the other client’s data.',
        'Automated backend and frontend tests on every change with GitHub Actions.',
      ],
    },
  },
  {
    id: 'proheco',
    categoria: 'gobierno',
    anio: '2023 · 2026',
    cliente: 'PROHECO · Secretaría de Educación',
    clienteEn: 'PROHECO · Ministry of Education',
    stack: ['.NET 10', 'React 19', 'Vite', 'Tailwind CSS 4', 'PostgreSQL', 'Docker'],
    es: {
      titulo: 'Archivo digital de contratos docentes',
      rol: 'Co-autor (2023) y autor de la reescritura (2026)',
      resumen:
        'Gestor documental que digitalizó y hace consultable el archivo físico de contratos docentes del Programa Hondureño de Educación Comunitaria.',
      puntos: [
        '53,871 contratos de 15,361 docentes: 121.6 GB de PDF de 18 departamentos y 317 municipios.',
        'Construido en tres meses durante mi práctica profesional en 2023; sigue en producción.',
        'Reescrito en 2026 con .NET 10 y React 19, con migraciones y herramientas para importar el archivo.',
      ],
    },
    en: {
      titulo: 'Digital archive of teacher contracts',
      rol: 'Co-author (2023), author of the rewrite (2026)',
      resumen:
        "Document management system that digitized the physical archive of teacher contracts of Honduras' Community Education Program and made it searchable.",
      puntos: [
        '53,871 contracts for 15,361 teachers: 121.6 GB of PDFs from 18 departments and 317 municipalities.',
        'Built in three months during my 2023 internship; still in production.',
        'Rewritten in 2026 with .NET 10 and React 19, with migrations and tools to import the archive.',
      ],
    },
  },
  {
    id: 'onmedia',
    categoria: 'empresa',
    anio: '2026',
    cliente: 'On Media Group',
    stack: ['Next.js 15', 'React 19', 'Tailwind CSS 4', 'PostgreSQL', 'Drizzle ORM', 'better-auth'],
    es: {
      titulo: 'Inventario y eventos para una productora',
      rol: 'Autor',
      resumen: 'Panel interno, pensado primero para el teléfono, que controla el equipo audiovisual que sale de bodega y regresa en cada evento.',
      puntos: [
        'Escaneo de códigos QR con la cámara del teléfono y etiquetas QR y Code 128 imprimibles.',
        'Salidas, devoluciones, transferencias y taller, con historial auditable y alertas de equipo no devuelto.',
        'Eventos con checklist y ciclo de vida, y catálogo público con vista previa para redes sociales.',
        'Tres roles (administración, bodega y consulta) y despliegue en VPS con nginx.',
      ],
    },
    en: {
      titulo: 'Inventory and events for a production company',
      rol: 'Author',
      resumen: 'Mobile-first internal dashboard that tracks the audiovisual gear leaving and returning to the warehouse for every event.',
      puntos: [
        "QR scanning with the phone's camera, and printable QR and Code 128 labels.",
        'Check-outs, returns, transfers and repairs, with an auditable history and alerts for unreturned gear.',
        'Events with checklists and a lifecycle, and a public catalog with social media previews.',
        'Three roles (admin, warehouse and read-only) and deployment on a VPS with nginx.',
      ],
    },
  },
  {
    id: 'etec',
    categoria: 'empresa',
    anio: '2026',
    cliente: 'ETEC',
    estado: { es: 'En desarrollo', en: 'In development' },
    stack: ['Next.js 16', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'MDX'],
    es: {
      titulo: 'Plataforma de cursos en línea',
      rol: 'Autor',
      resumen: 'Plataforma para que una escuela de computación venda e imparta cursos de IA, ciberseguridad, programación y ofimática, en línea y presenciales.',
      puntos: [
        'Lecciones interactivas en MDX: videos, ejercicios, animaciones y un editor de JavaScript aislado.',
        'Manual del alumno y guía del instructor generados de las mismas lecciones, listos para imprimir.',
        'Matrícula y pagos por transferencia, efectivo y PayPal; certificados con código verificable.',
        'Argon2id, sesiones cifradas, CSP estricta con nonce, límite de intentos y bitácora de auditoría.',
      ],
    },
    en: {
      titulo: 'Online course platform',
      rol: 'Author',
      resumen: 'Platform for a computer school to sell and teach courses in AI, cybersecurity, programming and office tools, online and in person.',
      puntos: [
        'Interactive MDX lessons: videos, exercises, animations and a sandboxed JavaScript editor.',
        "Student manual and instructor's guide generated from the same lessons, ready to print.",
        'Enrollment and payments by bank transfer, cash and PayPal; certificates with a verifiable code.',
        'Argon2id, encrypted sessions, strict nonce-based CSP, rate limiting and an audit log.',
      ],
    },
  },
  {
    id: 'cafetal',
    categoria: 'empresa',
    anio: '2026',
    cliente: 'Finca El Cafetal',
    stack: ['Python', 'QGIS', 'three.js', 'Node.js'],
    es: {
      titulo: 'Plan de manejo de un cafetal',
      rol: 'Autor',
      resumen: 'Plan de cuatro años (2026–2030) para sembrar y manejar 8,000 plantas de café en una finca de Olancho.',
      puntos: [
        'Almanaque de campo ilustrado, mes a mes, con labores, nutrición, sombra y fichas de plagas y enfermedades.',
        'Modelo 3D de la finca generado a partir de los datos de QGIS, y trazo de surcos en curva de nivel.',
      ],
    },
    en: {
      titulo: 'Coffee farm management plan',
      rol: 'Author',
      resumen: 'A four-year plan (2026–2030) to plant and manage 8,000 coffee plants on a farm in Olancho.',
      puntos: [
        'Illustrated month-by-month field almanac covering tasks, nutrition, shade, pests and diseases.',
        'A 3D model of the farm generated from QGIS data, and contour-line planting rows.',
      ],
    },
  },
  {
    id: 'vgil',
    categoria: 'infra',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['.NET 10', 'React 19', 'xterm.js', 'WebSocket', 'SQL Server'],
    es: {
      titulo: 'VGIL: monitoreo del core bancario',
      rol: 'Autor',
      resumen: 'Vigila la salud de las aplicaciones del core del banco en desarrollo, pruebas y producción, como la consola de administración de un servidor.',
      puntos: [
        'Semáforo de salud por servidor y por componente, con métricas, discos y bitácora de cada cambio de estado.',
        'Consola SSH en el navegador, grabada y auditada: cada persona entra con su propia cuenta y deja el motivo.',
      ],
    },
    en: {
      titulo: 'VGIL: core banking monitoring',
      rol: 'Author',
      resumen: "Monitors the health of the bank's core applications across development, testing and production, like a server's management console.",
      puntos: [
        'Health status per server and component, with metrics, disks and a log of every state change.',
        'Recorded, audited SSH console in the browser: each person signs in with their own account and states a reason.',
      ],
    },
  },
  {
    id: 'devops',
    categoria: 'infra',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['Docker Compose', 'Kubernetes (k3s)', 'Helm', 'Kustomize', 'GitHub Actions'],
    es: {
      titulo: 'Plataforma DevOps de la nueva arquitectura',
      rol: 'Co-desarrollador',
      resumen: 'Infraestructura como código para los ambientes de desarrollo, pruebas y producción del banco.',
      puntos: [
        'Despliegue continuo con GitHub Actions y runners propios por ambiente.',
        'Secretos por ambiente, pruebas de humo después de cada despliegue y reversión documentada.',
        'Runbooks de operación para cada sistema.',
      ],
    },
    en: {
      titulo: 'DevOps platform for the new architecture',
      rol: 'Co-developer',
      resumen: "Infrastructure as code for the bank's development, testing and production environments.",
      puntos: [
        'Continuous deployment with GitHub Actions and self-hosted runners per environment.',
        'Per-environment secrets, smoke tests after every deploy and documented rollback.',
        'Operations runbooks for each system.',
      ],
    },
  },
  {
    id: 'datacenter',
    categoria: 'infra',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['Node.js', 'HTML', 'CSS'],
    es: {
      titulo: 'Inventario del data center',
      rol: 'Autor',
      resumen: 'Aplicación para levantar el inventario del data center: servidores, máquinas virtuales, aplicativos, bases de datos y comunicaciones.',
      puntos: [
        'Guardado automático con bitácora, tablero de avance para supervisión y un mapa de infraestructura que se dibuja con lo que se llena.',
        'Sin dependencias externas: corre solo con Node.js.',
      ],
    },
    en: {
      titulo: 'Data center inventory',
      rol: 'Author',
      resumen: 'Web app to survey the data center: servers, virtual machines, applications, databases and network links.',
      puntos: [
        'Autosave with an audit log, a progress dashboard for supervisors and an infrastructure map that draws itself from the data entered.',
        'No external dependencies: it runs on Node.js alone.',
      ],
    },
  },
  {
    id: 'correo',
    categoria: 'infra',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['PowerShell', 'Microsoft 365', 'Exchange Online'],
    es: {
      titulo: 'Migración del correo a Microsoft 365',
      rol: 'Autor',
      resumen: 'Plan e inventario para llevar el correo institucional a Exchange Online: correo, calendario, contactos y carpetas compartidas.',
      puntos: [
        'Scripts de inventario de buzones, carpetas compartidas y delegaciones.',
        'Evaluación de herramientas frente al retiro de Exchange Web Services y comparativa de licencias.',
      ],
    },
    en: {
      titulo: 'Email migration to Microsoft 365',
      rol: 'Author',
      resumen: 'Plan and inventory to move the institutional email to Exchange Online: mail, calendars, contacts and shared folders.',
      puntos: [
        'Inventory scripts for mailboxes, shared folders and delegations.',
        'Tool assessment against the Exchange Web Services retirement, and a licensing comparison.',
      ],
    },
  },
];
