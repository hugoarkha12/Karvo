// Diccionario base. `en.ts` debe tener exactamente la misma forma: el tipo
// `Dictionary` se deriva de este archivo y TypeScript marca cualquier
// diferencia entre idiomas.
//
// Fuente del copy: "ARKHA · Rediseño de arkha.lat" (V1.1). Reglas del
// documento: presentar los prototipos como tales y no afirmar disponibilidad,
// licencias, clientes, socios, tarifas ni tiempos que no estén demostrados.
// Los `href` van sin idioma (`/pay`); los componentes los resuelven con `href()`.

export const es = {
  meta: {
    siteName: "ARKHA",
    ogDescription:
      "Tecnología blockchain e inteligencia artificial para que mover valor sea más sencillo, eficiente y accesible. Empezamos por los pagos internacionales.",
    keywords: [
      "ARKHA",
      "ARKHA Pay",
      "ARKHA Business",
      "pagos internacionales",
      "blockchain",
      "inteligencia artificial",
      "México",
      "Latinoamérica",
    ],
    pages: {
      home: {
        title: "ARKHA: mueve valor como información",
        description:
          "Estamos construyendo tecnología blockchain e inteligencia artificial para hacer que mover valor sea más sencillo, eficiente y accesible. Empezamos por los pagos internacionales.",
      },
      pay: {
        title: "ARKHA Pay: tu dinero, sin fronteras",
        description:
          "Estamos desarrollando una experiencia para enviar, recibir y mantener dinero digital sin tener que entender la complejidad de las redes financieras. En desarrollo.",
      },
      business: {
        title: "ARKHA Business: negocios globales, finanzas conectadas",
        description:
          "Estamos construyendo una plataforma para que las empresas gestionen pagos internacionales y automaticen operaciones financieras con mayor control y claridad. En desarrollo.",
      },
      technology: {
        title: "Tecnología: ARKHA Settlement Engine",
        description:
          "Una infraestructura inteligente para mover valor: blockchain, enrutamiento, inteligencia artificial y seguridad como requisitos de diseño.",
      },
      about: {
        title: "Nosotros: origen, misión y equipo de ARKHA",
        description:
          "ARKHA está inspirado en arkhḗ, concepto griego que significa origen, principio o fundamento. Construimos desde México con una visión global.",
      },
      contact: {
        title: "Contacto: ARKHA",
        description:
          "Escríbenos si eres usuario, empresa, aliado o inversionista. Cuéntanos qué te interesa y te responderemos.",
      },
      privacy: {
        title: "Aviso de privacidad: ARKHA",
        description: "Qué datos recopilamos en este sitio, para qué los usamos y cómo contactarnos.",
      },
      terms: {
        title: "Términos de uso: ARKHA",
        description: "Condiciones de uso de este sitio informativo y alcance de los productos en desarrollo.",
      },
    },
  },

  common: {
    close: "Cerrar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    language: "Idioma",
    skipToContent: "Saltar al contenido",
    home: "ARKHA, inicio",
    backToTop: "Volver arriba",
    inDevelopment: "En desarrollo",
    demo: "Demo · datos ficticios",
    conceptual: "Visualización conceptual",
    planned: "Previsto",
    mainNav: "Principal",
    footerNav: "Pie de página",
  },

  nav: {
    products: {
      label: "Productos",
      items: [
        { label: "ARKHA Pay", href: "/pay", desc: "Para personas" },
        { label: "ARKHA Business", href: "/business", desc: "Para empresas" },
      ],
    },
    links: [
      { label: "Tecnología", href: "/technology" },
      { label: "Nosotros", href: "/about" },
    ],
    cta: "Acceso anticipado",
    ctaHref: "/#acceso",
  },

  home: {
    hero: {
      eyebrow: "Blockchain · Inteligencia artificial",
      title: "Mueve valor como información.",
      body: "Estamos construyendo tecnología blockchain e inteligencia artificial para hacer que mover valor sea más sencillo, eficiente y accesible. Empezamos por los pagos internacionales.",
      primaryCta: "Explora ARKHA",
      primaryHref: "/#productos",
      secondaryCta: "Acceso anticipado",
      secondaryHref: "/#acceso",
      visualAlt:
        "Red abstracta de nodos y trayectorias que convergen en el símbolo de ARKHA, una A con una flecha integrada.",
    },
    thesis: {
      eyebrow: "Tesis",
      headline: "La información se mueve libremente. El valor todavía encuentra barreras.",
      body: "Las redes financieras están fragmentadas. Nuestra hipótesis es que una infraestructura interoperable, inteligente y programable puede reducir la fricción de mover valor entre personas, empresas y sistemas.",
      points: [
        { title: "Interoperable", desc: "Conectar redes y proveedores en lugar de depender de una sola ruta." },
        { title: "Inteligente", desc: "Comparar opciones y explicar costos antes de mover un solo peso." },
        { title: "Programable", desc: "Reglas claras y verificables para cada operación." },
      ],
    },
    products: {
      eyebrow: "Productos",
      headline: "Una nueva forma de mover dinero.",
      sub: "Dos productos, una infraestructura.",
      items: [
        {
          key: "pay",
          name: "ARKHA Pay",
          audience: "Para personas",
          desc: "Enviar, recibir y mantener dinero digital sin tener que entender la complejidad de las redes financieras.",
          cta: "Conocer Pay",
          href: "/pay",
        },
        {
          key: "business",
          name: "ARKHA Business",
          audience: "Para empresas",
          desc: "Gestionar pagos internacionales y automatizar operaciones financieras con mayor control y claridad.",
          cta: "Conocer Business",
          href: "/business",
        },
      ],
    },
    tech: {
      eyebrow: "Tecnología compartida",
      headline: "Una infraestructura inteligente para mover valor.",
      body: "Pay y Business comparten un mismo motor propuesto: ARKHA Settlement Engine. Estos son los pasos que recorre una operación.",
      steps: [
        { title: "Intención de pago", desc: "La persona o la empresa indica qué quiere mover." },
        { title: "Validación y autorización", desc: "Se revisan reglas, límites y permisos." },
        { title: "Rutas y liquidez", desc: "Se comparan rutas por costo, tiempo, riesgo y disponibilidad." },
        { title: "Ejecución", desc: "Mediante un proveedor o red compatible." },
        { title: "Registro y conciliación", desc: "Cada operación queda trazada." },
      ],
      note: "Módulos previstos; no todos son integraciones implementadas.",
      cta: "Ver la tecnología",
      href: "/technology",
    },
    useCases: {
      eyebrow: "Casos de uso",
      headline: "Escenarios que queremos resolver.",
      note: "Son escenarios potenciales, no testimonios ni clientes.",
      groups: [
        {
          title: "Personas",
          items: [
            "Freelancers que reciben pagos internacionales.",
            "Trabajadores remotos que cobran desde otro país.",
            "Personas con familiares en otros países.",
          ],
        },
        {
          title: "Empresas",
          items: [
            "Importadores y exportadores.",
            "Pymes con proveedores internacionales.",
            "Negocios digitales con clientes en varios países.",
          ],
        },
      ],
    },
    vision: {
      eyebrow: "Visión",
      headline: "Los pagos son el comienzo.",
      body: "Presentamos una evolución conceptual, no un calendario de lanzamientos.",
      stages: [
        { title: "Aplicaciones", desc: "Pay y Business resuelven casos concretos." },
        { title: "Infraestructura compartida", desc: "Un motor común que ambos productos usan." },
        { title: "Protocolos propios", desc: "Posible evolución si hay necesidad demostrada." },
        { title: "Valor programable", desc: "Reglas y automatización sobre el valor mismo." },
      ],
      disclaimer:
        "Tokenización, contratos inteligentes, ARKHA Protocol y ARKHA Intelligence son posibilidades futuras: no son productos disponibles ni compromisos de lanzamiento.",
    },
    origin: {
      eyebrow: "Origen",
      headline: "Construimos desde México con una visión global.",
      body: "ARKHA está inspirado en arkhḗ, concepto griego que significa origen, principio o fundamento. Nacimos con la convicción de que el movimiento del valor necesita nuevos fundamentos tecnológicos.",
      cta: "Conoce ARKHA",
      href: "/about",
    },
    access: {
      eyebrow: "Acceso anticipado",
      headline: "Sé de los primeros en probar ARKHA.",
      body: "Registrarte no abre una cuenta ni garantiza disponibilidad: nos permite avisarte cuando haya novedades.",
      cards: [
        {
          key: "pay",
          title: "ARKHA Pay",
          desc: "Para personas que envían o reciben dinero entre países.",
          cta: "Únete al acceso anticipado",
        },
        {
          key: "business",
          title: "ARKHA Business",
          desc: "Para empresas con operaciones internacionales.",
          cta: "Hablemos de tus operaciones",
        },
      ],
    },
  },

  pay: {
    hero: {
      eyebrow: "ARKHA Pay",
      title: "Tu dinero. Sin fronteras.",
      body: "Estamos desarrollando una experiencia para enviar, recibir y mantener dinero digital, sin que tengas que entender la complejidad de las redes financieras.",
      cta: "Únete al acceso anticipado",
    },
    capabilities: {
      eyebrow: "Capacidades previstas",
      headline: "Lo que estamos construyendo.",
      note: "Son capacidades previstas; la disponibilidad dependerá de cada país y de proveedores habilitados.",
      items: [
        "Saldo en dólares digitales y consulta de movimientos.",
        "Envíos y recepción internacional mediante destinatarios y redes compatibles.",
        "Cotización previa: importe, moneda, comisiones, tipo de cambio y tiempo estimado.",
        "Depósitos y retiros mediante proveedores habilitados, según país y disponibilidad.",
        "Asistente inteligente para preparar operaciones, comparar opciones y explicar costos, con confirmación explícita antes de ejecutar.",
      ],
    },
    screens: {
      eyebrow: "Experiencia",
      headline: "Así imaginamos la experiencia.",
      body: "Pantallas de demostración con datos ficticios. No muestran transferencias reales.",
      labels: ["Inicio con saldo", "Envío con cotización", "Revisión de la operación"],
    },
    useCases: {
      eyebrow: "Casos de uso",
      headline: "Para quién estamos construyendo.",
      note: "Escenarios potenciales, no testimonios.",
      items: [
        { title: "Freelancers", desc: "Reciben pagos internacionales sin perder de vista cuánto llegará." },
        { title: "Trabajadores remotos", desc: "Cobran de un empleador en otro país y mantienen su saldo en dólares digitales." },
        { title: "Familias", desc: "Personas con familiares en otros países que envían y reciben dinero con claridad." },
      ],
    },
    cta: {
      headline: "Únete al acceso anticipado de ARKHA Pay.",
      body: "Déjanos tu correo y tu país. Confirmar el registro no abre una cuenta ni garantiza disponibilidad.",
      button: "Registrarme",
      note: "No te pediremos documentos de identidad ni información bancaria en este sitio.",
    },
  },

  business: {
    hero: {
      eyebrow: "ARKHA Business",
      title: "Negocios globales. Finanzas conectadas.",
      body: "Estamos construyendo una plataforma para que las empresas gestionen pagos internacionales y automaticen operaciones financieras con mayor control y claridad.",
      cta: "Hablemos de tus operaciones",
    },
    capabilities: {
      eyebrow: "Capacidades previstas",
      headline: "Lo que estamos construyendo.",
      note: "Capacidades previstas, sujetas a políticas, autorización y disponibilidad técnica.",
      items: [
        "Pagos a proveedores y recepción de cobros internacionales.",
        "Gestión de beneficiarios, cotizaciones, saldos y seguimiento.",
        "Roles, límites, aprobaciones y trazabilidad de operaciones.",
        "Agente financiero integrado: preparación de pagos, lectura de facturas, comparación de rutas y conciliación asistida.",
        "Automatización y pagos programables sujetos a políticas, autorización y disponibilidad técnica.",
      ],
    },
    demo: {
      eyebrow: "Demostración",
      headline: "Un pago a un proveedor extranjero, paso a paso.",
      body: "Ejemplo con datos simulados; no hay ejecución real. El agente prepara y compara, y una persona aprueba.",
      steps: [
        "Preparar el pago a un proveedor extranjero.",
        "Comparar alternativas de ruta.",
        "Revisar comisión y moneda de destino.",
        "Solicitar aprobación.",
      ],
    },
    useCases: {
      eyebrow: "Casos de uso",
      headline: "Problema, flujo previsto y beneficio buscado.",
      labels: { problem: "Problema", flow: "Flujo previsto", benefit: "Beneficio buscado" },
      items: [
        {
          title: "Importadores",
          problem: "Pagar a proveedores en el extranjero implica costos y tiempos poco claros.",
          flow: "Cotizar, comparar rutas, aprobar y dar seguimiento al pago.",
          benefit: "Más claridad sobre el costo total antes de pagar.",
        },
        {
          title: "Exportadores",
          problem: "Cobrar a clientes en otros países es lento y difícil de seguir.",
          flow: "Recibir cobros internacionales y conciliarlos con la factura.",
          benefit: "Menos fricción al cobrar y mejor trazabilidad.",
        },
        {
          title: "Pymes con proveedores internacionales",
          problem: "Pocos recursos para gestionar varios pagos en distintas monedas.",
          flow: "Un solo lugar con beneficiarios, límites y aprobaciones.",
          benefit: "Más control con menos trabajo manual.",
        },
        {
          title: "Negocios digitales",
          problem: "Pagos y cobros recurrentes con equipos y clientes en varios países.",
          flow: "Pagos programables bajo políticas y autorización.",
          benefit: "Operaciones repetitivas con reglas claras.",
        },
      ],
    },
    cta: {
      headline: "Hablemos de tus operaciones internacionales.",
      body: "Cuéntanos cómo operas hoy. Te responderemos desde el equipo de ARKHA.",
      button: "Contactar al equipo",
      note: "No te pediremos datos financieros sensibles en este sitio.",
    },
  },

  technology: {
    hero: {
      eyebrow: "Tecnología",
      title: "Una infraestructura inteligente para mover valor.",
      body: "ARKHA Settlement Engine es el motor propuesto que compartirán Pay y Business.",
    },
    engine: {
      eyebrow: "ARKHA Settlement Engine",
      headline: "Del intento de pago al registro de la operación.",
      body: "Este es el flujo que proponemos. Distinguimos los módulos previstos de las integraciones que estén efectivamente implementadas.",
      steps: [
        { title: "Intención de pago", desc: "Una persona o empresa indica qué quiere mover y a quién." },
        { title: "Validación y autorización", desc: "Reglas, límites y permisos determinan si la operación puede continuar." },
        { title: "Comparación de rutas y liquidez", desc: "Se compara costo total, disponibilidad, riesgo y tiempo." },
        { title: "Ejecución", desc: "Mediante un proveedor o una red compatible." },
        { title: "Registro y conciliación", desc: "La operación queda registrada y conciliada." },
      ],
      legend: { planned: "Previsto", implemented: "Implementado" },
    },
    modules: {
      eyebrow: "Módulos",
      headline: "Cinco piezas, un mismo propósito.",
      items: [
        {
          key: "blockchain",
          title: "Blockchain",
          desc: "Representación y liquidación programable de valor mediante redes compatibles.",
        },
        {
          key: "routing",
          title: "Smart Routing",
          desc: "Comparar costo total, disponibilidad, riesgo y tiempo de cada ruta.",
        },
        {
          key: "liquidity",
          title: "Liquidez y compensación",
          desc: "Investigar agrupación y neteo donde sea viable legal y operativamente.",
        },
        {
          key: "ai",
          title: "Inteligencia artificial",
          desc: "Interpretar instrucciones y asistir decisiones. Reglas deterministas y autorización controlan la ejecución.",
        },
        {
          key: "security",
          title: "Seguridad",
          desc: "Permisos, auditoría, gestión de claves y controles de cumplimiento como requisitos de diseño, no como certificaciones actuales.",
        },
      ],
    },
    validation: {
      eyebrow: "Validación",
      headline: "Medir antes de prometer.",
      body: "Nuestra apuesta inicial es reducir el costo total de mover valor. Publicaremos resultados comparativos únicamente cuando existan mediciones verificables, con corredor, importe, moneda, fecha y metodología.",
    },
  },

  about: {
    hero: {
      eyebrow: "Nosotros",
      title: "Construimos desde México con una visión global.",
      body: "México es nuestro origen y Latinoamérica, nuestro mercado inicial. La arquitectura y la ambición son globales.",
    },
    origin: {
      eyebrow: "Origen y propósito",
      headline: "Arkhḗ: origen, principio, fundamento.",
      body: "ARKHA está inspirado en arkhḗ, concepto griego que significa origen, principio o fundamento. Nacimos con la convicción de que el movimiento del valor necesita nuevos fundamentos tecnológicos.",
    },
    mission: {
      eyebrow: "Misión y visión",
      items: [
        {
          title: "Misión",
          body: "Hacer que mover valor sea más sencillo, eficiente y accesible para personas y empresas, empezando por los pagos internacionales.",
        },
        {
          title: "Visión",
          body: "Desarrollar una nueva arquitectura para el movimiento del valor: interoperable, inteligente y programable.",
        },
      ],
    },
    principles: {
      eyebrow: "Cómo lo hacemos",
      headline: "Principios de comunicación.",
      items: [
        "ARKHA es la marca matriz; Pay y Business son productos con igual importancia.",
        "Mostramos los prototipos y la tecnología en desarrollo como tales.",
        "No afirmamos disponibilidad, licencias, clientes, socios, tarifas ni tiempos que no estén demostrados.",
      ],
    },
    team: {
      eyebrow: "Equipo",
      headline: "Las personas detrás de ARKHA.",
      members: [
        { name: "Hugo Ontiveros", role: "Fundador y CEO" },
        { name: "Ammy", role: "Cofundadora" },
        { name: "Alex", role: "Cofundador técnico" },
        { name: "Alejandro", role: "Cofundador técnico" },
      ],
    },
  },

  contact: {
    hero: {
      eyebrow: "Contacto",
      title: "Hablemos.",
      body: "Si eres usuario, empresa, aliado o inversionista, cuéntanos qué te interesa y te responderemos.",
    },
    audiences: [
      { title: "Usuarios", desc: "Dudas sobre ARKHA Pay y el acceso anticipado." },
      { title: "Empresas", desc: "Operaciones internacionales y ARKHA Business." },
      { title: "Aliados", desc: "Proveedores, redes y organizaciones compatibles." },
      { title: "Inversionistas", desc: "Conversaciones sobre la visión y la etapa actual." },
    ],
  },

  legal: {
    draftNotice: "Borrador sujeto a revisión legal. Este texto no es la versión final.",
    contactNote: "Para ejercer tus derechos o resolver dudas, escríbenos desde la página de contacto.",
    contactCta: "Ir a contacto",
    privacy: {
      eyebrow: "Privacidad",
      title: "Aviso de privacidad",
      sections: [
        {
          title: "Qué datos recopilamos",
          body: "Solo los que tú nos envías en los formularios: correo, país, nombre, empresa y el mensaje que escribas. Recopilamos el mínimo necesario.",
        },
        {
          title: "Para qué los usamos",
          body: "Para registrar tu interés en el acceso anticipado, responder tus solicitudes de contacto y avisarte de novedades de ARKHA.",
        },
        {
          title: "Lo que no pedimos",
          body: "En este sitio no solicitamos documentos de identidad, información bancaria ni datos financieros sensibles.",
        },
        {
          title: "Dónde se guardan",
          body: "En un almacenamiento aprobado por el equipo, con acceso restringido. No vendemos tus datos.",
        },
        {
          title: "Analítica y cookies",
          body: "No activamos analítica no esencial sin revisar el consentimiento aplicable. Solo guardamos una cookie con tu preferencia de idioma.",
        },
      ],
    },
    terms: {
      eyebrow: "Términos",
      title: "Términos de uso",
      sections: [
        {
          title: "Sitio informativo",
          body: "Este sitio presenta a ARKHA y sus productos en desarrollo. No es una oferta de servicios financieros ni permite abrir cuentas.",
        },
        {
          title: "Productos en desarrollo",
          body: "ARKHA Pay y ARKHA Business son prototipos y tecnología en desarrollo. Las pantallas de demostración usan datos ficticios. No garantizamos disponibilidad, tarifas ni tiempos.",
        },
        {
          title: "Registro de interés",
          body: "Registrarte en el acceso anticipado confirma tu interés; no abre una cuenta ni crea una relación contractual.",
        },
        {
          title: "Contenido",
          body: "La información del sitio puede cambiar a medida que avance el desarrollo. Las menciones a posibilidades futuras no son compromisos de lanzamiento.",
        },
      ],
    },
  },

  footer: {
    tagline: "Mueve valor como información.",
    columns: [
      {
        title: "Productos",
        links: [
          { label: "ARKHA Pay", href: "/pay" },
          { label: "ARKHA Business", href: "/business" },
        ],
      },
      {
        title: "Compañía",
        links: [
          { label: "Tecnología", href: "/technology" },
          { label: "Nosotros", href: "/about" },
          { label: "Contacto", href: "/contact" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacidad", href: "/privacy" },
          { label: "Términos", href: "/terms" },
        ],
      },
    ],
    stageNotice:
      "ARKHA se encuentra en etapa de desarrollo. Los productos y capacidades descritos son prototipos o están previstos; no representan servicios disponibles.",
    rights: "Todos los derechos reservados.",
  },

  forms: {
    requiredHint: "obligatorio",
    error: "No pudimos enviar tu información. Revisa los datos e inténtalo de nuevo.",
    privacyLink: "Aviso de privacidad",
    pay: {
      eyebrow: "ARKHA Pay · En desarrollo",
      title: "Únete al acceso anticipado",
      subtitle: "Confirmar el registro no abre una cuenta ni garantiza disponibilidad.",
      fields: {
        email: { label: "Correo electrónico", placeholder: "tu@correo.com" },
        country: { label: "País", placeholder: "México" },
        useCase: { label: "Uso principal (opcional)", placeholder: "Recibir pagos de clientes en el extranjero" },
        consent: { label: "Acepto que ARKHA use estos datos para avisarme del acceso anticipado.", placeholder: "" },
      },
      submit: "Registrarme",
      submitting: "Enviando…",
      successTitle: "Registro recibido",
      successMessage: "Gracias. Te avisaremos cuando haya novedades. Esto no abre una cuenta.",
      note: "No pedimos documentos ni datos bancarios.",
    },
    business: {
      eyebrow: "ARKHA Business · En desarrollo",
      title: "Hablemos de tus operaciones internacionales",
      subtitle: "Cuéntanos cómo operas hoy. No necesitamos datos financieros sensibles.",
      fields: {
        name: { label: "Nombre", placeholder: "" },
        email: { label: "Correo laboral", placeholder: "nombre@empresa.com" },
        company: { label: "Empresa", placeholder: "" },
        country: { label: "País", placeholder: "México" },
        volume: { label: "Volumen mensual (opcional)", placeholder: "Prefiero no decirlo" },
        need: { label: "Necesidad principal", placeholder: "Por ejemplo: pagar a proveedores en el extranjero" },
        consent: { label: "Acepto que ARKHA use estos datos para responder mi solicitud.", placeholder: "" },
      },
      volumeOptions: [
        "Menos de US$10,000",
        "US$10,000 a US$50,000",
        "US$50,000 a US$250,000",
        "Más de US$250,000",
      ],
      submit: "Enviar solicitud",
      submitting: "Enviando…",
      successTitle: "Solicitud recibida",
      successMessage: "Gracias. Un miembro del equipo te contactará.",
      note: "No pedimos datos financieros sensibles.",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Escríbenos",
      subtitle: "Cuéntanos quién eres y qué te interesa.",
      fields: {
        name: { label: "Nombre", placeholder: "" },
        email: { label: "Correo electrónico", placeholder: "tu@correo.com" },
        type: { label: "Soy…", placeholder: "Selecciona una opción" },
        message: { label: "Mensaje", placeholder: "" },
        consent: { label: "Acepto que ARKHA use estos datos para responder mi mensaje.", placeholder: "" },
      },
      typeOptions: ["Usuario", "Empresa", "Aliado", "Inversionista"],
      submit: "Enviar mensaje",
      submitting: "Enviando…",
      successTitle: "Mensaje recibido",
      successMessage: "Gracias por escribirnos. Te responderemos pronto.",
      note: "Usamos tus datos solo para responderte.",
    },
  },

  mock: {
    pay: {
      balance: "Saldo",
      balanceValue: "US$ 1,250.00",
      recent: "Movimientos",
      rows: [
        { name: "Pago de cliente", amount: "+ US$ 400.00" },
        { name: "Envío a familia", amount: "− US$ 150.00" },
        { name: "Depósito", amount: "+ US$ 300.00" },
      ],
      send: "Enviar",
      receive: "Recibir",
      quoteTitle: "Cotización",
      quoteRows: [
        { label: "Envías", value: "US$ 200.00" },
        { label: "Comisión", value: "US$ 2.00" },
        { label: "Tipo de cambio", value: "18.00 MXN" },
        { label: "Tiempo estimado", value: "~ 10 min" },
      ],
      quoteTotal: "Recibe",
      quoteTotalValue: "MXN 3,564.00",
      reviewTitle: "Revisa antes de confirmar",
      reviewRows: [
        { label: "Destinatario", value: "Ana R." },
        { label: "Monto", value: "US$ 200.00" },
        { label: "Comisión", value: "US$ 2.00" },
      ],
      confirm: "Confirmar envío",
      assistant: "El asistente explica los costos; tú confirmas.",
    },
    business: {
      balance: "Saldo",
      balanceValue: "US$ 48,200",
      pending: "Pagos pendientes",
      pendingValue: "3",
      activity: "Actividad",
      activityRows: [
        { name: "Proveedor A", status: "Pendiente de aprobación", amount: "US$ 5,400" },
        { name: "Proveedor B", status: "Programado", amount: "US$ 2,150" },
        { name: "Cobro cliente C", status: "Recibido", amount: "US$ 9,800" },
      ],
      agentTitle: "Agente financiero",
      agentMessage: "Preparé el pago a Proveedor A y comparé 3 rutas. La ruta 2 tiene el menor costo total. ¿Solicito aprobación?",
      approve: "Solicitar aprobación",
    },
  },

  notFound: {
    title: "Página no encontrada",
    body: "La página que buscas no existe o cambió de lugar.",
    cta: "Volver al inicio",
  },
};

export type Dictionary = typeof es;
