// Todo el texto del sitio, en español y en inglés.
// Para sumar un proyecto, agregue un objeto a `proyectos` y corra `npm run build`.

export const perfil = {
  nombre: 'Rafael Calix',
  nombreCompleto: 'Rafael Alejandro Calix Jiménez',
  sitio: 'https://robinhoodofthecode.github.io/',
  github: 'https://github.com/RobinHoodOfTheCode',
  linkedin: 'https://www.linkedin.com/in/rafael-alejandro-calix-jimenez-908928241/',
  // El correo se arma en el navegador (app.js) para que no quede entero en el HTML.
  correo: { usuario: 'rafaelcalix37', dominio: 'gmail.com' },
};

// Categorías, en el orden de los filtros.
export const categorias = ['banca', 'salud', 'gobierno', 'empresa', 'infra'];

// Gráfica de la portada: commits propios por proyecto en 2026, de mayor a menor
// (git log de cada repositorio; VGIL suma su API y su web).
export const commits = [
  { valor: 266, es: 'Back-office BANADESA', en: 'Bank back office' },
  { valor: 193, es: 'Sistema de CMSA', en: 'CMSA clinical system' },
  { valor: 164, es: 'VGIL, monitoreo del core', en: 'VGIL core monitoring' },
  { valor: 99, es: 'Plataforma DevOps', en: 'DevOps platform' },
  { valor: 92, es: 'Solicitudes de Crédito', en: 'Credit applications' },
  { valor: 84, es: 'Control Legal', en: 'Legal case management' },
];

export const textos = {
  es: {
    lang: 'es',
    locale: 'es_HN',
    titulo: 'Rafael Calix · Ingeniero en Sistemas y Máster en Ciberseguridad',
    descripcion:
      'Portafolio de Rafael Calix, Ingeniero en Sistemas y Máster en Ciberseguridad: sistemas para banca, salud y sector público hechos en Honduras, con la seguridad desde el diseño.',
    saltar: 'Saltar al contenido',
    nav: { proyectos: 'Proyectos', trayectoria: 'Trayectoria', formacion: 'Formación', habilidades: 'Habilidades', contacto: 'Contacto' },
    menu: 'Secciones',
    idioma: 'Idioma',
    tema: 'Cambiar entre tema oscuro y claro',
    hud: { etiqueta: 'Seguridad de este sitio', items: ['HTTPS', 'CSP estricta', 'Sin cookies', '0 rastreadores'] },
    hero: {
      antetitulo: 'Ingeniero en Sistemas · Máster en Ciberseguridad',
      cargo: 'Especialista en Ciberseguridad en BANADESA',
      lugar: 'Tegucigalpa, Honduras',
      foto: 'Foto de Rafael Calix',
      titulo: 'Construyo software que se usa todos los días, con la seguridad desde el diseño.',
      resalte: 'con la seguridad desde el diseño',
      entrada:
        'Diseño, programo y pongo en marcha sistemas para banca, salud y sector público: la banca en línea de un banco estatal, la verificación biométrica de más de 120,000 productores de café para un programa nacional, la operación de un centro médico y el archivo digital de 53,871 contratos docentes.',
      verProyectos: 'Ver proyectos',
    },
    terminal: { titulo: 'rafael@portafolio: ~', comando: 'git log --author="rafael" --since=2026 | resumen' },
    grafica: {
      titulo: 'Commits propios por proyecto',
      nota: '2026 · los seis proyectos con más trabajo',
      unidad: 'commits',
    },
    cifras: [
      { valor: '21', texto: 'sistemas construidos' },
      { valor: '120,000+', texto: 'productores de café verificados con biometría' },
      { valor: '53,871', texto: 'contratos docentes digitalizados' },
      { valor: '2,000+', texto: 'pruebas automatizadas en los sistemas del banco' },
    ],
    proyectos: {
      antetitulo: 'Proyectos',
      titulo: 'Lo que he construido',
      entrada:
        'Sistemas en producción, en pruebas y en desarrollo. Los repositorios son privados porque pertenecen a clientes y al banco; las descripciones omiten detalles de infraestructura y las capturas usan datos de prueba.',
      filtros: 'Filtrar proyectos por sector',
      todos: 'Todos',
      mostrando: (n) => `Mostrando ${n} ${n === 1 ? 'proyecto' : 'proyectos'}`,
      rol: 'Rol',
      detalles: 'Ver detalles',
      menos: 'Ocultar detalles',
      privado: 'Código privado · capturas con datos de prueba',
      capturas: (n) => (n === 1 ? 'Ampliar captura' : `Ver ${n} capturas`),
    },
    visor: { etiqueta: 'Capturas del proyecto', cerrar: 'Cerrar', anterior: 'Captura anterior', siguiente: 'Captura siguiente', cuenta: '{i} de {n}' },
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
      entrada: 'Banca, salud, educación y agricultura: casi diez años construyendo y operando tecnología en Honduras.',
      items: [
        {
          fecha: '2026 – hoy',
          lugar: 'BANADESA · Banco Nacional de Desarrollo Agrícola',
          cargo: 'Especialista en Ciberseguridad · Gerencia de Tecnología de la Información',
          texto: 'Lidero el desarrollo de la banca en línea del banco y construyo sus sistemas internos sobre la nueva arquitectura.',
          puntos: [
            'Banca en línea para clientes: web, app móvil para Android e iOS y back-office con control de acceso por rol.',
            'Sistemas internos en .NET 10 y SQL Server con inicio de sesión de Active Directory, autorización por endpoint y más de 2,000 pruebas automatizadas contra una base de datos real.',
            'Políticas, procedimientos y estándares de seguridad de la información conforme a la normativa de la CNBS y del BCH, ISO/IEC 27001 y NIST.',
            'Capacitación «Ingeniería social: cómo detectar estafas financieras» para más de 260 colaboradores de agencias de todo el país.',
            '11 manuales de usuario por rol, con más de 800 páginas, y las capacitaciones de Control Legal y Solicitudes de Crédito.',
          ],
        },
        {
          fecha: '2026 – hoy',
          lugar: 'Centro Médico San Antonio (CMSA)',
          cargo: 'Consultor tecnológico y desarrollador full stack · independiente',
          texto: 'Diseñé y construí el sistema integral de gestión clínica, hoy en producción, y administro su infraestructura.',
          puntos: [
            'Expediente clínico electrónico, facturación fiscal, farmacia, laboratorio, caja y hospitalización.',
            'Servidor en sitio con respaldos verificados, despliegue continuo y seguridad perimetral.',
          ],
        },
        {
          fecha: '2024 – 2026',
          lugar: 'SAG · Subsecretaría de Caficultura',
          cargo: 'Oficial Nacional de Monitoreo y Evaluación · Gerente de Proyectos de TI',
          texto:
            'Lideré el diseño, el desarrollo y la implementación de la aplicación del Programa Bono Cafetalero, hecha para la transparencia y la trazabilidad en la entrega de beneficios.',
          puntos: [
            'Integración con el Registro Nacional de las Personas (RNP), con reconocimiento facial y validación biométrica para más de 120,000 productores.',
            'Seguimiento de más de 600,000 insumos y herramientas en 89 bodegas del país.',
            'Liquidación y control financiero de más de L 500 millones en insumos entregados.',
          ],
        },
        {
          fecha: '2023',
          lugar: 'PROHECO · Secretaría de Educación',
          cargo: 'Especialista en Desarrollo de Software y TI',
          texto:
            'Desarrollé en equipo el gestor documental que digitalizó el archivo de contratos docentes del programa, y administré bases de datos y redes internas.',
        },
        {
          fecha: '2022',
          lugar: 'Hospital General San Francisco · Juticalpa',
          cargo: 'Jefe de Tecnología de la Información',
          texto:
            'Dirigí el departamento de TI: infraestructura, redes, sistemas hospitalarios, soporte técnico y gestión de usuarios, con buenas prácticas de seguridad de la información.',
        },
        {
          fecha: '2021',
          lugar: 'USINIEH · Secretaría de Educación',
          cargo: 'Desarrollador web backend y frontend',
          texto: 'Desarrollo y mantenimiento de plataformas web institucionales para la gestión de la información educativa.',
        },
        {
          fecha: '2018 – hoy',
          lugar: 'Desarrollo independiente',
          cargo: 'Desarrollador web',
          texto:
            'Aplicaciones web completas para empresas hondureñas, de la interfaz a los sistemas transaccionales, y SIGAP, mi producto de gestión de archivo documental.',
        },
        {
          fecha: '2017 – 2019',
          lugar: 'Escuela de Ciencia y Tecnología · Juticalpa',
          cargo: 'Instructor de tecnología y programación',
          texto: 'Clases de sistemas operativos, ofimática y programación: HTML, JavaScript, C++, PHP, Java, Python, Django, React, SQL, Node.js y Git.',
        },
      ],
    },
    formacion: {
      antetitulo: 'Formación',
      titulo: 'Estudios y reconocimientos',
      estudiosTitulo: 'Estudios',
      estudios: [
        { titulo: 'Máster en Ciberseguridad', lugar: 'Universidad Isabel I · España', texto: 'Seguridad de la información, gestión de riesgos y protección de sistemas.' },
        { titulo: 'Ingeniería en Sistemas', lugar: 'Universidad Tecnológica de Honduras (UTH)', texto: 'Desarrollo de software, bases de datos, infraestructura y sistemas de información.' },
        { titulo: 'Bachillerato Internacional en Ciencias y Humanidades', lugar: 'Instituto Bilingüe Santa Clara · Juticalpa', texto: 'Formación bilingüe en español e inglés.' },
      ],
      premiosTitulo: 'Reconocimientos',
      premios: [
        {
          anio: '2025',
          titulo: 'Reconocimiento institucional',
          texto: 'Por implementar un sistema nacional con reconocimiento facial para la transparencia en la entrega de insumos agrícolas.',
          entidad: 'Secretaría de Agricultura y Ganadería (SAG)',
        },
        { anio: '2023', titulo: 'Participación académica destacada', texto: 'Estudios de posgrado en Ciberseguridad.', entidad: 'Universidad Isabel I' },
        { anio: '2020', titulo: 'Mérito académico · Distinción Platinum', texto: 'Índice académico más alto del campus: 99.75.', entidad: 'Universidad Tecnológica de Honduras' },
      ],
      idiomasTitulo: 'Idiomas',
      idiomas: [
        { nombre: 'Español', nivel: 'Nativo' },
        { nombre: 'Inglés', nivel: 'Formación bilingüe' },
      ],
    },
    habilidades: {
      antetitulo: 'Habilidades',
      titulo: 'Con qué trabajo',
      grupos: [
        { titulo: 'Lenguajes', items: ['C#', 'TypeScript', 'JavaScript', 'SQL / T-SQL', 'Python', 'Java', 'C++', 'PHP', 'PowerShell', 'Bash'] },
        { titulo: 'Backend', items: ['.NET 10 / ASP.NET Core', 'Clean Architecture', 'Dapper', 'APIs REST', 'Node.js', 'Express', 'Django'] },
        { titulo: 'Frontend y móvil', items: ['React 19', 'Next.js', 'Vite', 'Tailwind CSS', 'React Native', 'Expo'] },
        { titulo: 'Datos', items: ['SQL Server', 'PostgreSQL', 'Oracle', 'Procedimientos almacenados', 'Prisma', 'Drizzle ORM'] },
        { titulo: 'DevOps y observabilidad', items: ['Docker', 'Kubernetes', 'Helm', 'GitHub Actions', 'nginx', 'Redis', 'OpenTelemetry', 'Grafana', 'Loki'] },
        { titulo: 'Seguridad', items: ['Active Directory / LDAP', 'JWT', '2FA con TOTP', 'RBAC', 'Argon2id', 'CSP', 'Bitácoras auditables', 'Gestión de vulnerabilidades', 'Fortinet', 'MikroTik', 'Palo Alto', 'Cisco'] },
        { titulo: 'Normativa y cumplimiento', items: ['CNBS · Circular 025/2022', 'BCH · Marco de Controles de Seguridad', 'ISO/IEC 27001 y 27002', 'NIST CSF', 'Ley de Contratación del Estado', 'Políticas y procedimientos'] },
        { titulo: 'Infraestructura', items: ['Linux', 'Virtualización', 'Levantamiento de data centers', 'Continuidad y DRP', 'Evaluación técnica de hardware'] },
        { titulo: 'IA agéntica', items: ['Claude Code', 'OpenAI Codex', 'Gemini CLI', 'Plugins, skills y agentes', 'Orquestación multiagente', 'Revisión adversarial'] },
      ],
    },
    metodo: {
      antetitulo: 'Método',
      titulo: 'Cómo trabajo',
      items: [
        { titulo: 'Seguridad desde el diseño', texto: 'Autenticación fuerte, permisos mínimos por rol, segregación de funciones y bitácoras que no se pueden alterar sin dejar rastro.' },
        { titulo: 'Pruebas contra la base real', texto: 'Más de 2,000 pruebas automatizadas corren contra la base de datos de verdad, no contra simulaciones, en cada cambio.' },
        { titulo: 'Normativa desde el inicio', texto: 'Lo que exigen la CNBS, el BCH, ISO/IEC 27001 y NIST entra al diseño desde el principio, no como un parche al final.' },
        { titulo: 'Documentación que se usa', texto: 'Manuales por rol, runbooks y capacitaciones escritos para quien opera el sistema, no para archivarlos.' },
        { titulo: 'IA con criterio', texto: 'Agentes de IA y revisión adversarial entre agentes para entregar más rápido, siempre con revisión humana y reglas claras.' },
      ],
    },
    contacto: {
      antetitulo: 'Contacto',
      comando: 'contactar --rafael',
      titulo: '¿Un proyecto o una vacante? Conversemos.',
      texto: 'Estoy abierto a proyectos a la medida y a oportunidades en desarrollo de software y ciberseguridad.',
      correo: 'Escribir un correo',
      correoOculto: '{u} [arroba] {d}',
      copiar: 'Copiar correo',
      copiado: 'Correo copiado',
    },
    pie: 'Hecho a mano con HTML, CSS y un poco de JavaScript.',
    pieSeguridad: 'Sin cookies ni analítica. Política de seguridad de contenido estricta:',
  },

  en: {
    lang: 'en',
    locale: 'en_US',
    titulo: 'Rafael Calix · Systems Engineer, MSc in Cybersecurity',
    descripcion:
      'Portfolio of Rafael Calix, Systems Engineer with an MSc in Cybersecurity: banking, healthcare and public-sector systems built in Honduras, with security designed in from the start.',
    saltar: 'Skip to content',
    nav: { proyectos: 'Projects', trayectoria: 'Experience', formacion: 'Education', habilidades: 'Skills', contacto: 'Contact' },
    menu: 'Sections',
    idioma: 'Language',
    tema: 'Switch between dark and light theme',
    hud: { etiqueta: 'Security of this site', items: ['HTTPS', 'Strict CSP', 'No cookies', '0 trackers'] },
    hero: {
      antetitulo: 'Systems Engineer · MSc in Cybersecurity',
      cargo: 'Cybersecurity Specialist at BANADESA',
      lugar: 'Tegucigalpa, Honduras',
      foto: 'Photo of Rafael Calix',
      titulo: 'I build software people rely on every day, with security designed in from the start.',
      resalte: 'with security designed in from the start',
      entrada:
        'I design, build and ship systems for banking, healthcare and the public sector: online banking for a state-owned bank, biometric verification of more than 120,000 coffee growers for a national program, operations for a medical center, and the digital archive of 53,871 teacher contracts.',
      verProyectos: 'See projects',
    },
    terminal: { titulo: 'rafael@portfolio: ~', comando: 'git log --author="rafael" --since=2026 | summary' },
    grafica: {
      titulo: 'Commits authored per project',
      nota: '2026 · the six projects with the most work',
      unidad: 'commits',
    },
    cifras: [
      { valor: '21', texto: 'systems built' },
      { valor: '120,000+', texto: 'coffee growers verified with biometrics' },
      { valor: '53,871', texto: 'teacher contracts digitized' },
      { valor: '2,000+', texto: "automated tests in the bank's systems" },
    ],
    proyectos: {
      antetitulo: 'Projects',
      titulo: "What I've built",
      entrada:
        'Systems in production, in testing and in development. The repositories are private because they belong to clients and to the bank; descriptions leave out infrastructure details and screenshots use test data.',
      filtros: 'Filter projects by sector',
      todos: 'All',
      mostrando: (n) => `Showing ${n} ${n === 1 ? 'project' : 'projects'}`,
      rol: 'Role',
      detalles: 'Show details',
      menos: 'Hide details',
      privado: 'Private code · screenshots with test data',
      capturas: (n) => (n === 1 ? 'Enlarge screenshot' : `See ${n} screenshots`),
    },
    visor: { etiqueta: 'Project screenshots', cerrar: 'Close', anterior: 'Previous screenshot', siguiente: 'Next screenshot', cuenta: '{i} of {n}' },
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
      entrada: 'Banking, healthcare, education and agriculture: almost ten years building and running technology in Honduras.',
      items: [
        {
          fecha: '2026 – now',
          lugar: 'BANADESA · National Agricultural Development Bank',
          cargo: 'Cybersecurity Specialist · Information Technology Department',
          texto: "I lead the development of the bank's online banking and build its internal systems on the new architecture.",
          puntos: [
            'Customer online banking: web, a mobile app for Android and iOS, and a back office with role-based access control.',
            'Internal systems on .NET 10 and SQL Server with Active Directory sign-in, per-endpoint authorization and more than 2,000 automated tests against a real database.',
            'Information security policies, procedures and standards aligned with CNBS and Central Bank of Honduras regulation, ISO/IEC 27001 and NIST.',
            '“Social engineering: how to spot financial scams” training for more than 260 branch employees across the country.',
            '11 role-based user manuals totaling more than 800 pages, plus the training for Legal Case Management and Credit Applications.',
          ],
        },
        {
          fecha: '2026 – now',
          lugar: 'Centro Médico San Antonio (CMSA)',
          cargo: 'Technology consultant and full-stack developer · independent',
          texto: 'I designed and built the clinical management system, now in production, and I run its infrastructure.',
          puntos: [
            'Electronic health records, tax-compliant invoicing, pharmacy, lab, cashier and inpatient care.',
            'On-premises server with verified backups, continuous deployment and perimeter security.',
          ],
        },
        {
          fecha: '2024 – 2026',
          lugar: 'SAG · Coffee Sub-Ministry, Ministry of Agriculture',
          cargo: 'National Monitoring and Evaluation Officer · IT Project Manager',
          texto:
            "I led the design, development and rollout of the Coffee Grower Bonus Program's application, built for transparency and traceability in how benefits are delivered.",
          puntos: [
            'Integration with the National Registry of Persons (RNP), with facial recognition and biometric validation for more than 120,000 growers.',
            'Tracking of more than 600,000 supplies and tools across 89 warehouses nationwide.',
            'Settlement and financial control of more than L 500 million in delivered supplies.',
          ],
        },
        {
          fecha: '2023',
          lugar: 'PROHECO · Ministry of Education',
          cargo: 'Software Development and IT Specialist',
          texto:
            "Built, as part of a team, the document management system that digitized the program's archive of teacher contracts, and managed databases and internal networks.",
        },
        {
          fecha: '2022',
          lugar: 'Hospital General San Francisco · Juticalpa',
          cargo: 'Head of Information Technology',
          texto:
            'Led the IT department: infrastructure, networks, hospital systems, technical support and user management, following information security best practices.',
        },
        {
          fecha: '2021',
          lugar: 'USINIEH · Ministry of Education',
          cargo: 'Backend and frontend web developer',
          texto: 'Development and maintenance of institutional web platforms for managing education data.',
        },
        {
          fecha: '2018 – now',
          lugar: 'Independent development',
          cargo: 'Web developer',
          texto: 'Complete web applications for Honduran companies, from the interface to the transactional systems, and SIGAP, my records management product.',
        },
        {
          fecha: '2017 – 2019',
          lugar: 'Escuela de Ciencia y Tecnología · Juticalpa',
          cargo: 'Technology and programming instructor',
          texto: 'Taught operating systems, office tools and programming: HTML, JavaScript, C++, PHP, Java, Python, Django, React, SQL, Node.js and Git.',
        },
      ],
    },
    formacion: {
      antetitulo: 'Education',
      titulo: 'Education and recognition',
      estudiosTitulo: 'Education',
      estudios: [
        { titulo: 'MSc in Cybersecurity', lugar: 'Universidad Isabel I · Spain', texto: 'Information security, risk management and systems protection.' },
        { titulo: 'Systems Engineering (BSc)', lugar: 'Universidad Tecnológica de Honduras (UTH)', texto: 'Software development, databases, infrastructure and information systems.' },
        { titulo: 'International Baccalaureate in Sciences and Humanities', lugar: 'Instituto Bilingüe Santa Clara · Juticalpa', texto: 'Bilingual education in Spanish and English.' },
      ],
      premiosTitulo: 'Recognition',
      premios: [
        {
          anio: '2025',
          titulo: 'Institutional recognition',
          texto: 'For implementing a national system with facial recognition to make the delivery of agricultural supplies transparent.',
          entidad: 'Ministry of Agriculture and Livestock (SAG)',
        },
        { anio: '2023', titulo: 'Outstanding academic participation', texto: 'Graduate studies in Cybersecurity.', entidad: 'Universidad Isabel I' },
        { anio: '2020', titulo: 'Academic merit · Platinum Distinction', texto: 'Highest GPA on campus: 99.75.', entidad: 'Universidad Tecnológica de Honduras' },
      ],
      idiomasTitulo: 'Languages',
      idiomas: [
        { nombre: 'Spanish', nivel: 'Native' },
        { nombre: 'English', nivel: 'Bilingual education' },
      ],
    },
    habilidades: {
      antetitulo: 'Skills',
      titulo: 'What I work with',
      grupos: [
        { titulo: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL / T-SQL', 'Python', 'Java', 'C++', 'PHP', 'PowerShell', 'Bash'] },
        { titulo: 'Backend', items: ['.NET 10 / ASP.NET Core', 'Clean Architecture', 'Dapper', 'REST APIs', 'Node.js', 'Express', 'Django'] },
        { titulo: 'Frontend and mobile', items: ['React 19', 'Next.js', 'Vite', 'Tailwind CSS', 'React Native', 'Expo'] },
        { titulo: 'Data', items: ['SQL Server', 'PostgreSQL', 'Oracle', 'Stored procedures', 'Prisma', 'Drizzle ORM'] },
        { titulo: 'DevOps and observability', items: ['Docker', 'Kubernetes', 'Helm', 'GitHub Actions', 'nginx', 'Redis', 'OpenTelemetry', 'Grafana', 'Loki'] },
        { titulo: 'Security', items: ['Active Directory / LDAP', 'JWT', 'TOTP 2FA', 'RBAC', 'Argon2id', 'CSP', 'Audit logging', 'Vulnerability management', 'Fortinet', 'MikroTik', 'Palo Alto', 'Cisco'] },
        { titulo: 'Regulation and compliance', items: ['CNBS · Circular 025/2022', 'Central Bank security controls', 'ISO/IEC 27001 and 27002', 'NIST CSF', 'Public procurement law', 'Policies and procedures'] },
        { titulo: 'Infrastructure', items: ['Linux', 'Virtualization', 'Data center surveys', 'Continuity and DRP', 'Hardware technical evaluation'] },
        { titulo: 'Agentic AI', items: ['Claude Code', 'OpenAI Codex', 'Gemini CLI', 'Plugins, skills and agents', 'Multi-agent orchestration', 'Adversarial review'] },
      ],
    },
    metodo: {
      antetitulo: 'Approach',
      titulo: 'How I work',
      items: [
        { titulo: 'Security by design', texto: 'Strong authentication, least privilege per role, segregation of duties, and audit logs that cannot be altered without leaving a trace.' },
        { titulo: 'Tests against the real database', texto: 'More than 2,000 automated tests run against the actual database, not mocks, on every change.' },
        { titulo: 'Regulation from day one', texto: 'What CNBS, the Central Bank, ISO/IEC 27001 and NIST require goes into the design from the start, not as a patch at the end.' },
        { titulo: 'Documentation people use', texto: 'Role-based manuals, runbooks and training written for the people who operate the system, not for a shelf.' },
        { titulo: 'AI with judgment', texto: 'AI agents and adversarial review between agents to ship faster, always with human review and clear rules.' },
      ],
    },
    contacto: {
      antetitulo: 'Contact',
      comando: 'contact --rafael',
      titulo: "A project or an opening? Let's talk.",
      texto: "I'm open to custom software projects and to roles in software development and cybersecurity.",
      correo: 'Send an email',
      correoOculto: '{u} [at] {d}',
      copiar: 'Copy email',
      copiado: 'Email copied',
    },
    pie: 'Hand-built with HTML, CSS and a little JavaScript.',
    pieSeguridad: 'No cookies or analytics. Strict content security policy:',
  },
};

// Proyectos. `destacado: true` los muestra grandes y con los detalles abiertos.
// El orden de esta lista es el orden en la página.
// `capturas`: archivos en public/assets/capturas/, siempre con datos de prueba.
export const proyectos = [
  {
    id: 'backoffice',
    categoria: 'banca',
    destacado: true,
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['React 19', 'Vite 7', 'Tailwind CSS 4', 'TanStack Table', '.NET 10', 'SQL Server'],
    capturas: [
      { archivo: 'backoffice-1.webp', es: 'Catálogo de productos de crédito con filtros por rubro, tasa, plazo y monto.', en: 'Credit product catalog with filters by sector, rate, term and amount.' },
      { archivo: 'backoffice-2.webp', es: 'Tablero de Control Legal con datos de prueba: casos por materia, riesgo y abogado.', en: 'Legal dashboard with test data: cases by area, risk and lawyer.' },
      { archivo: 'backoffice-3.webp', es: 'Calculadora de préstamos con cuota, totales y tabla de amortización.', en: 'Loan calculator with payment, totals and amortization schedule.' },
      { archivo: 'backoffice-4.webp', es: 'El tablero de Control Legal en modo oscuro.', en: 'The legal dashboard in dark mode.' },
    ],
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
    capturas: [
      { archivo: 'ebank-1.webp', es: 'Resumen de cuentas de un cliente de prueba, con saldo consolidado y sesión protegida con MFA.', en: "A test customer's account summary, with consolidated balance and an MFA-protected session." },
      { archivo: 'ebank-2.webp', es: 'Transferencia entre cuentas: el último paso se autoriza con el token TOTP.', en: 'Transfer between accounts: the last step is authorized with the TOTP token.' },
      { archivo: 'ebank-3.webp', es: 'Verificación en dos pasos al iniciar sesión.', en: 'Two-step verification at sign-in.' },
      { archivo: 'ebank-4.webp', es: 'Detalle de una cuenta con su tarjeta de débito y movimientos.', en: 'Account detail with its debit card and transactions.' },
      { archivo: 'ebank-5.webp', es: 'El resumen de cuentas en modo oscuro.', en: 'The account summary in dark mode.' },
      { archivo: 'ebank-6.webp', es: 'El resumen en el teléfono.', en: 'The summary on a phone.' },
    ],
    es: {
      titulo: 'Banca en línea, web y móvil',
      rol: 'Líder de diseño y desarrollo',
      resumen: 'La banca en línea para los clientes del banco, en el navegador y como app para Android e iOS, con su back-office administrativo.',
      cifra: { valor: '2FA', texto: 'TOTP en el inicio de sesión y en transferencias' },
      puntos: [
        'Cuentas con saldos, detalle de la tarjeta de débito y estados de cuenta exportables en varios formatos.',
        'Transferencias con confirmación reforzada por soft-token TOTP (Authenticator).',
        'Una sesión por dispositivo, aviso de cierre por inicio en otro equipo y renovación segura del token.',
        'App móvil con Expo y React Native: vinculación del autenticador, token en vivo y animaciones con Reanimated.',
        'Back-office administrativo con control de acceso basado en roles.',
      ],
    },
    en: {
      titulo: 'Online banking, web and mobile',
      rol: 'Design and development lead',
      resumen: "Online banking for the bank's customers, in the browser and as an Android and iOS app, with its admin back office.",
      cifra: { valor: '2FA', texto: 'TOTP on sign-in and on transfers' },
      puntos: [
        'Accounts with balances, debit card details and statements exportable in several formats.',
        'Transfers with step-up confirmation through a TOTP soft token (Authenticator).',
        'One session per device, a notice when signed out by a login elsewhere, and secure token refresh.',
        'Mobile app with Expo and React Native: authenticator enrollment, live token and Reanimated animations.',
        'Admin back office with role-based access control.',
      ],
    },
  },
  {
    id: 'bono',
    categoria: 'gobierno',
    destacado: true,
    anio: '2024 – 2026',
    cliente: 'SAG · Subsecretaría de Caficultura',
    clienteEn: 'SAG · Coffee Sub-Ministry',
    stack: ['Integración con el RNP', 'Reconocimiento facial', 'Validación biométrica', 'Trazabilidad'],
    stackEn: ['National Registry (RNP) integration', 'Facial recognition', 'Biometric validation', 'Traceability'],
    es: {
      titulo: 'Bono Cafetalero: entrega de insumos con biometría',
      rol: 'Gerente de Proyectos de TI',
      resumen:
        'Aplicación nacional para entregar con transparencia los beneficios del Programa Bono Cafetalero, con la identidad de cada productor verificada por reconocimiento facial.',
      cifra: { valor: '120,000+', texto: 'productores verificados con biometría' },
      puntos: [
        'Integración segura con el Registro Nacional de las Personas (RNP), con reconocimiento facial y validación biométrica.',
        'Seguimiento de más de 600,000 insumos y herramientas en 89 bodegas del país.',
        'Liquidación y control financiero de más de L 500 millones en insumos entregados.',
        'Reconocimiento institucional de la SAG en 2025 por la transparencia del sistema.',
      ],
    },
    en: {
      titulo: 'Coffee Grower Bonus: biometric delivery of supplies',
      rol: 'IT Project Manager',
      resumen:
        "A national application to deliver the Coffee Grower Bonus Program's benefits transparently, with each grower's identity verified by facial recognition.",
      cifra: { valor: '120,000+', texto: 'growers verified with biometrics' },
      puntos: [
        'Secure integration with the National Registry of Persons (RNP), with facial recognition and biometric validation.',
        'Tracking of more than 600,000 supplies and tools across 89 warehouses nationwide.',
        'Settlement and financial control of more than L 500 million in delivered supplies.',
        'Institutional recognition from the Ministry of Agriculture in 2025 for the transparency of the system.',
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
    capturas: [
      { archivo: 'sigap-1.webp', es: 'Tablero del archivo: documentos, integridad verificada, retención vencida y volumen por año.', en: 'Archive dashboard: documents, verified integrity, expired retention and volume per year.' },
      { archivo: 'sigap-2.webp', es: 'Ficha de un documento de prueba con el PDF, su ubicación física en el depósito y su huella SHA-256.', en: 'A test document with its PDF, its physical location in the storeroom and its SHA-256 fingerprint.' },
      { archivo: 'sigap-3.webp', es: 'Maqueta 3D del depósito: estantes, cajas y huecos libres.', en: '3D model of the storeroom: shelves, boxes and free slots.' },
      { archivo: 'sigap-4.webp', es: 'Búsqueda de documentos en el tema oscuro.', en: 'Document search in the dark theme.' },
    ],
    es: {
      titulo: 'SIGAP: gestor de archivo documental',
      rol: 'Autor',
      resumen:
        'Producto para que instituciones hondureñas, públicas y privadas, lleven su archivo con valor probatorio: cada documento se puede verificar años después. Se instala en los servidores de cada cliente.',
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
        "A product for Honduran institutions, public and private, to keep records with evidentiary value: every document can be verified years later. It runs on each client's own servers.",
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
    cliente: 'Centro Médico San Antonio',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Zod'],
    capturas: [
      { archivo: 'cmsa-1.webp', es: 'Panel de control con ventas, facturas, stock bajo, lotes por vencer y mantenimientos (datos de prueba).', en: 'Dashboard with sales, invoices, low stock, expiring batches and maintenance (test data).' },
      { archivo: 'cmsa-2.webp', es: 'Expediente de un paciente de prueba con alerta de alergia grave y signos vitales con tendencia.', en: 'A test patient’s record with a severe allergy alert and vital-sign trends.' },
      { archivo: 'cmsa-3.webp', es: 'Catálogo de medicamentos con precio con y sin ISV y existencias, en modo oscuro.', en: 'Medication catalog with prices with and without sales tax and stock, in dark mode.' },
    ],
    es: {
      titulo: 'Sistema integral de gestión clínica',
      rol: 'Consultor tecnológico y desarrollador full stack',
      resumen:
        'La operación de un centro médico con farmacia, laboratorio y hospitalización en Olancho, de la recepción a la facturación, en un solo sistema en producción.',
      cifra: { valor: 'CIE-10', texto: 'expediente clínico con notas firmadas e inmutables' },
      puntos: [
        'Expediente clínico electrónico: diagnósticos CIE-10, firma que vuelve inmutable cada nota, correcciones por adenda, signos vitales desde triaje y hoja de referencia impresa.',
        'Facturación fiscal con CAI, caja por cajero y varios métodos de pago.',
        'Farmacia con lotes, vencimientos y alertas de existencia mínima; hospitalización con mapa de camas.',
        'Configurador de laboratorio: exámenes, rangos de referencia por sexo y edad y valores críticos, que el área de microbiología administra sin ayuda técnica.',
        'Bloqueo tras intentos fallidos, cierre de sesión por inactividad e invalidación de sesiones al cambiar la contraseña.',
        'Servidor propio con respaldos automáticos verificados y despliegue continuo con migraciones de la base de datos.',
      ],
    },
    en: {
      titulo: 'Clinical management system',
      rol: 'Technology consultant and full-stack developer',
      resumen:
        'Operations for a medical center with its own pharmacy, lab and inpatient care in Olancho, from front desk to billing, in a single system in production.',
      cifra: { valor: 'ICD-10', texto: 'health records with signed, immutable notes' },
      puntos: [
        'Electronic health records: ICD-10 diagnoses, signing that makes each note immutable, corrections by addendum, vitals from triage and a printed referral form.',
        'Tax-compliant invoicing with CAI, per-cashier registers and several payment methods.',
        'Pharmacy with batches, expiration dates and low-stock alerts; inpatient care with a bed map.',
        'Lab configurator: tests, reference ranges by sex and age, and critical values, managed by the microbiology team without technical help.',
        'Lockout after failed attempts, idle session timeout and session invalidation when the password changes.',
        'On-premises server with verified automatic backups and continuous deployment with database migrations.',
      ],
    },
  },
  {
    id: 'solicitudes',
    categoria: 'banca',
    anio: '2026',
    cliente: 'BANADESA',
    stack: ['.NET 10', 'Clean Architecture', 'SQL Server', 'Dapper'],
    capturas: [
      { archivo: 'backoffice-3.webp', es: 'Calculadora de préstamos del back-office, que usa esta API: cuota, totales y tabla de amortización.', en: 'The back-office loan calculator, backed by this API: payment, totals and amortization schedule.' },
      { archivo: 'backoffice-1.webp', es: 'Catálogo de productos de crédito con sus tasas, plazos y montos.', en: 'Credit product catalog with rates, terms and amounts.' },
    ],
    es: {
      titulo: 'API de Solicitudes de Crédito',
      rol: 'Desarrollador principal',
      resumen: 'Cotizador y precalificador de préstamos personales y por convenio de planilla, con el expediente de cada solicitud de principio a fin.',
      puntos: [
        'Motor de precalificación validado con 66 casos de prueba de referencia.',
        'Costo anual total calculado conforme a la normativa de la CNBS.',
        'Segregación de funciones en siete roles, del ejecutivo al auditor y cumplimiento, con autorización por endpoint.',
        'Catálogo de 16 productos, cada uno con su política de crédito versionada, vigencia definida y doble aprobación.',
        'Dictámenes aprobado, aprobado condicionado y denegado, con bitácora de cambios y de accesos.',
      ],
    },
    en: {
      titulo: 'Credit Applications API',
      rol: 'Lead developer',
      resumen: 'Quote and pre-qualification engine for personal and payroll-deduction loans, covering each application end to end.',
      puntos: [
        'Pre-qualification engine validated against 66 reference test cases.',
        'Total annual cost calculated as required by CNBS regulation.',
        'Segregation of duties across seven roles, from loan officer to auditor and compliance, with per-endpoint authorization.',
        'Catalog of 16 products, each with a versioned credit policy, a defined validity period and dual approval.',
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
    capturas: [
      { archivo: 'legal-1.webp', es: 'Agenda semanal de audiencias y plazos, con las vencidas arriba (datos de prueba).', en: 'Weekly calendar of hearings and deadlines, overdue ones first (test data).' },
      { archivo: 'backoffice-2.webp', es: 'Tablero de casos por materia, riesgo y abogado.', en: 'Case dashboard by area, risk and lawyer.' },
    ],
    es: {
      titulo: 'Control Legal',
      rol: 'Desarrollador principal',
      resumen: 'Sistema de casos de la Asesoría Legal del banco, hecho para reemplazar la hoja de cálculo con la que se llevaban.',
      puntos: [
        'Ficha del caso con partes, responsables, etapas, actuaciones, riesgo y bitácora.',
        'Agenda semanal de audiencias y plazos con alertas configurables.',
        'Importación de la hoja existente con vista previa, y exportación de casos y del informe mensual a Excel.',
        'Personal de Asesoría Legal capacitado con su manual y presentación.',
      ],
    },
    en: {
      titulo: 'Legal Case Management',
      rol: 'Lead developer',
      resumen: "Case management for the bank's legal department, built to replace the spreadsheet they tracked cases in.",
      puntos: [
        'Case file with parties, owners, stages, filings, risk and an audit log.',
        'Weekly calendar of hearings and deadlines with configurable alerts.',
        'Import of the existing spreadsheet with a preview, and Excel exports of cases and the monthly report.',
        'Legal staff trained with their own manual and presentation.',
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
    capturas: [
      { archivo: 'pagos-1.webp', es: 'Primer paso de una entrega: identidad del beneficiario de prueba y aviso de consentimiento antes de la foto y la huella.', en: 'First step of a payout: the test beneficiary’s identity and the consent notice before the photo and fingerprint.' },
    ],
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
    capturas: [
      { archivo: 'sitio-1.webp', es: 'Catálogo público de propiedades en venta, por departamento.', en: 'Public catalog of properties for sale, by department.' },
      { archivo: 'sitio-2.webp', es: 'Catálogo ganadero con filtros por raza.', en: 'Livestock catalog with filters by breed.' },
      { archivo: 'sitio-3.webp', es: 'Simulador de financiamiento con plantillas de crédito y tabla de amortización.', en: 'Financing simulator with loan templates and an amortization schedule.' },
    ],
    es: {
      titulo: 'Sitio web institucional',
      rol: 'Colaborador',
      resumen: 'Modernización del sitio público del banco, con secciones nuevas y despliegue automatizado.',
      puntos: [
        'Catálogo de activos eventuales con ficha compartible, mapa, visor de fotos a pantalla completa y formulario de oferta.',
        'Catálogo ganadero con simulador de crédito, boletines electrónicos y publicaciones para el usuario financiero.',
        'Pipeline de despliegue automatizado.',
      ],
    },
    en: {
      titulo: 'Corporate website',
      rol: 'Contributor',
      resumen: "Modernization of the bank's public website, with new sections and automated deployment.",
      puntos: [
        'Foreclosed-assets catalog with shareable listings, a map, a full-screen photo viewer and an offer form.',
        'Livestock catalog with a loan simulator, electronic newsletters and financial-consumer disclosures.',
        'Automated deployment pipeline.',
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
    capturas: [
      { archivo: 'subastas-1.webp', es: 'Catálogo de lotes con precio base, avalúo y cuenta regresiva (bienes ficticios).', en: 'Lot catalog with base price, appraisal and countdown (fictitious assets).' },
      { archivo: 'subastas-2.webp', es: 'Sala de puja en vivo con la mejor oferta y la habilitación del postor.', en: 'Live bidding room with the best offer and the bidder’s qualification.' },
      { archivo: 'subastas-3.webp', es: 'Historial de ofertas con sello de tiempo del servidor.', en: 'Bid history with server timestamps.' },
    ],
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
    capturas: [
      { archivo: 'bovinos-1.webp', es: 'Página de un criadero con sus ejemplares, precio y datos de registro.', en: 'A breeder’s page with its animals, prices and registry data.' },
      { archivo: 'bovinos-2.webp', es: 'Portada del catálogo.', en: 'Catalog cover.' },
    ],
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
    capturas: [
      { archivo: 'costamed-1.webp', es: 'Orden validada con su línea de tiempo y el hemograma con valores de referencia (paciente de prueba).', en: 'A validated order with its timeline and the blood count with reference ranges (test patient).' },
      { archivo: 'costamed-2.webp', es: 'Captura de resultados lista para validar, con el valor fuera de rango marcado.', en: 'Results entry ready for validation, with the out-of-range value flagged.' },
      { archivo: 'costamed-3.webp', es: 'Orden validada con el perfil lipídico, en modo oscuro.', en: 'A validated order with the lipid panel, in dark mode.' },
    ],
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
    capturas: [
      { archivo: 'proheco-1.webp', es: 'Archivo con filtros por unidad, tipo, año y municipio, y un contrato de prueba abierto en el visor.', en: 'Archive with filters by unit, type, year and municipality, and a test contract open in the viewer.' },
      { archivo: 'proheco-2.webp', es: 'La misma vista en el tema oscuro.', en: 'The same view in the dark theme.' },
      { archivo: 'proheco-3.webp', es: 'Estado del archivo: documentos, docentes, volumen y documentos por revisar.', en: 'Archive status: documents, teachers, volume and documents to review.' },
    ],
    es: {
      titulo: 'Archivo digital de contratos docentes',
      rol: 'Co-autor (2023) y autor de la reescritura (2026)',
      resumen:
        'Gestor documental que digitalizó y hace consultable el archivo físico de contratos docentes del Programa Hondureño de Educación Comunitaria.',
      puntos: [
        '53,871 contratos de 15,361 docentes: 121.6 GB de PDF de 18 departamentos y 317 municipios.',
        'Construido en equipo en tres meses en 2023; sigue en producción.',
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
        'Built by a team in three months in 2023; still in production.',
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
    capturas: [
      { archivo: 'onmedia-1.webp', es: 'Inicio con el estado de la bodega y la agenda de las próximas tres semanas (eventos ficticios).', en: 'Home with warehouse status and the next three weeks of events (fictitious events).' },
      { archivo: 'onmedia-2.webp', es: 'Evento en curso con su checklist de equipo: plan, salió y volvió.', en: 'An event in progress with its gear checklist: planned, out and returned.' },
      { archivo: 'onmedia-3.webp', es: 'Ficha de un equipo con fotos, etiqueta QR y Code 128, e historial de estados.', en: 'An item’s page with photos, QR and Code 128 label, and status history.' },
      { archivo: 'onmedia-4.webp', es: 'Portada del catálogo público.', en: 'Public catalog home page.' },
    ],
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
    capturas: [
      { archivo: 'etec-1.webp', es: 'Portada pública con las seis áreas de cursos.', en: 'Public home page with the six course areas.' },
      { archivo: 'etec-2.webp', es: 'Lección interactiva con un editor de JavaScript que se ejecuta en la página.', en: 'Interactive lesson with a JavaScript editor that runs in the page.' },
      { archivo: 'etec-3.webp', es: 'Panel de una alumna de prueba con su avance en tres cursos.', en: "A test student's dashboard with her progress in three courses." },
    ],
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
    capturas: [
      { archivo: 'cafetal-1.webp', es: 'Hoja de octubre de 2026 del almanaque: la siembra de las 8,000 plantas.', en: 'October 2026 page of the almanac: planting the 8,000 coffee plants.' },
      { archivo: 'cafetal-2.webp', es: 'Lámina con la misma planta cada octubre, de la siembra a la segunda cosecha.', en: 'Plate showing the same plant every October, from planting to the second harvest.' },
      { archivo: 'cafetal-3.webp', es: 'Ficha ilustrada de la roya, con su manejo cultural, biológico y químico.', en: 'Illustrated coffee rust sheet, with cultural, biological and chemical control.' },
    ],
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
      resumen: 'Vigila la salud de las aplicaciones del core del banco, como la consola de administración de un servidor.',
      puntos: [
        'Semáforo de salud por servidor y por componente, con métricas, discos y bitácora de cada cambio de estado.',
        'Consola SSH en el navegador, grabada y auditada: cada persona entra con su propia cuenta y deja el motivo.',
      ],
    },
    en: {
      titulo: 'VGIL: core banking monitoring',
      rol: 'Author',
      resumen: "Monitors the health of the bank's core applications, like a server's management console.",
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
    stack: ['Docker Compose', 'Kubernetes', 'Helm', 'Kustomize', 'GitHub Actions'],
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
      resumen: 'Aplicación con la que dirigí el levantamiento integral del data center del banco: servidores, máquinas virtuales, aplicativos, bases de datos y comunicaciones.',
      puntos: [
        'Guardado automático con bitácora, tablero de avance para supervisión y un mapa de infraestructura que se dibuja con lo que se llena.',
        'Sin dependencias externas: corre solo con Node.js.',
      ],
    },
    en: {
      titulo: 'Data center inventory',
      rol: 'Author',
      resumen: "Web app I used to lead the bank's full data center survey: servers, virtual machines, applications, databases and network links.",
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
