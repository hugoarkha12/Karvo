import type { Dictionary } from "./es";

// Misma forma que `es.ts` (la fuente de verdad). Las listas de opciones de los
// formularios (`volumeOptions`, `typeOptions`) deben conservar el orden: el
// servidor las guarda en español por posición.

export const en: Dictionary = {
  meta: {
    siteName: "ARKHA",
    ogDescription:
      "Blockchain and artificial intelligence technology to make moving value simpler, more efficient and accessible. We are starting with international payments.",
    keywords: [
      "ARKHA",
      "ARKHA Pay",
      "ARKHA Business",
      "international payments",
      "blockchain",
      "artificial intelligence",
      "Mexico",
      "Latin America",
    ],
    pages: {
      home: {
        title: "ARKHA: move value like information",
        description:
          "We are building blockchain and artificial intelligence technology to make moving value simpler, more efficient and accessible. We are starting with international payments.",
      },
      pay: {
        title: "ARKHA Pay: your money, without borders",
        description:
          "We are developing an experience to send, receive and hold digital money without having to understand the complexity of financial networks. In development.",
      },
      business: {
        title: "ARKHA Business: global business, connected finance",
        description:
          "We are building a platform to help businesses manage international payments and automate financial operations with greater control and clarity. In development.",
      },
      technology: {
        title: "Technology: ARKHA Settlement Engine",
        description:
          "Intelligent infrastructure for moving value: blockchain, routing, artificial intelligence and security as design requirements.",
      },
      about: {
        title: "About: ARKHA's origin, mission and team",
        description:
          "ARKHA is inspired by arkhḗ, a Greek concept meaning origin, principle or foundation. Building from Mexico with a global vision.",
      },
      contact: {
        title: "Contact: ARKHA",
        description:
          "Write to us if you are a user, a business, a partner or an investor. Tell us what you are interested in and we will get back to you.",
      },
      privacy: {
        title: "Privacy notice: ARKHA",
        description: "What data we collect on this site, what we use it for and how to contact us.",
      },
      terms: {
        title: "Terms of use: ARKHA",
        description: "Terms for using this informational site and the scope of products in development.",
      },
    },
  },

  common: {
    close: "Close",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skipToContent: "Skip to content",
    home: "ARKHA, home",
    backToTop: "Back to top",
    inDevelopment: "In development",
    demo: "Demo · fictional data",
    conceptual: "Conceptual visualization",
    planned: "Planned",
    mainNav: "Main",
    footerNav: "Footer",
  },

  nav: {
    products: {
      label: "Products",
      items: [
        { label: "ARKHA Pay", href: "/pay", desc: "For individuals" },
        { label: "ARKHA Business", href: "/business", desc: "For businesses" },
      ],
    },
    links: [
      { label: "Technology", href: "/technology" },
      { label: "About", href: "/about" },
    ],
    cta: "Get early access",
    ctaHref: "/#acceso",
  },

  home: {
    hero: {
      eyebrow: "Blockchain · Artificial intelligence",
      title: "Move value like information.",
      body: "We are building blockchain and artificial intelligence technology to make moving value simpler, more efficient and accessible. We are starting with international payments.",
      primaryCta: "Explore ARKHA",
      primaryHref: "/#productos",
      secondaryCta: "Get early access",
      secondaryHref: "/#acceso",
      visualAlt:
        "Abstract network of nodes and paths converging on the ARKHA symbol, an A with an integrated arrow.",
    },
    thesis: {
      eyebrow: "Thesis",
      headline: "Information moves freely. Value still faces barriers.",
      body: "Financial networks are fragmented. Our hypothesis is that interoperable, intelligent and programmable infrastructure can reduce the friction of moving value between people, businesses and systems.",
      points: [
        { title: "Interoperable", desc: "Connect networks and providers instead of relying on a single route." },
        { title: "Intelligent", desc: "Compare options and explain costs before moving a single dollar." },
        { title: "Programmable", desc: "Clear, verifiable rules for every operation." },
      ],
    },
    products: {
      eyebrow: "Products",
      headline: "A new way to move money.",
      sub: "Two products, one infrastructure.",
      items: [
        {
          key: "pay",
          name: "ARKHA Pay",
          audience: "For individuals",
          desc: "Send, receive and hold digital money without having to understand the complexity of financial networks.",
          cta: "Explore Pay",
          href: "/pay",
        },
        {
          key: "business",
          name: "ARKHA Business",
          audience: "For businesses",
          desc: "Manage international payments and automate financial operations with greater control and clarity.",
          cta: "Explore Business",
          href: "/business",
        },
      ],
    },
    tech: {
      eyebrow: "Shared technology",
      headline: "Intelligent infrastructure for moving value.",
      body: "Pay and Business share one proposed engine: ARKHA Settlement Engine. These are the steps an operation goes through.",
      steps: [
        { title: "Payment intent", desc: "The person or business states what they want to move." },
        { title: "Validation and authorization", desc: "Rules, limits and permissions are checked." },
        { title: "Routes and liquidity", desc: "Routes are compared by cost, time, risk and availability." },
        { title: "Execution", desc: "Through a compatible provider or network." },
        { title: "Record and reconciliation", desc: "Every operation is traced." },
      ],
      note: "Planned modules; not all of them are implemented integrations.",
      cta: "See the technology",
      href: "/technology",
    },
    useCases: {
      eyebrow: "Use cases",
      headline: "Scenarios we want to solve.",
      note: "These are potential scenarios, not testimonials or customers.",
      groups: [
        {
          title: "Individuals",
          items: [
            "Freelancers who receive international payments.",
            "Remote workers paid from another country.",
            "People with family members in other countries.",
          ],
        },
        {
          title: "Businesses",
          items: [
            "Importers and exporters.",
            "Small businesses with international suppliers.",
            "Digital businesses with customers in several countries.",
          ],
        },
      ],
    },
    vision: {
      eyebrow: "Vision",
      headline: "Payments are just the beginning.",
      body: "We present a conceptual evolution, not a launch calendar.",
      stages: [
        { title: "Applications", desc: "Pay and Business solve concrete use cases." },
        { title: "Shared infrastructure", desc: "A common engine both products use." },
        { title: "Own protocols", desc: "A possible evolution if the need is demonstrated." },
        { title: "Programmable value", desc: "Rules and automation on value itself." },
      ],
      disclaimer:
        "Tokenization, smart contracts, ARKHA Protocol and ARKHA Intelligence are future possibilities: they are not available products or launch commitments.",
    },
    origin: {
      eyebrow: "Origin",
      headline: "Building from Mexico with a global vision.",
      body: "ARKHA is inspired by arkhḗ, a Greek concept meaning origin, principle or foundation. We believe moving value requires new technological foundations.",
      cta: "Get to know ARKHA",
      href: "/about",
    },
    access: {
      eyebrow: "Early access",
      headline: "Be among the first to try ARKHA.",
      body: "Signing up does not open an account or guarantee availability: it lets us tell you when there is news.",
      cards: [
        {
          key: "pay",
          title: "ARKHA Pay",
          desc: "For people who send or receive money across countries.",
          cta: "Join early access",
        },
        {
          key: "business",
          title: "ARKHA Business",
          desc: "For businesses with international operations.",
          cta: "Let’s talk about your operations",
        },
      ],
    },
  },

  pay: {
    hero: {
      eyebrow: "ARKHA Pay",
      title: "Your money. Without borders.",
      body: "We are developing an experience to send, receive and hold digital money without having to understand the complexity of financial networks.",
      cta: "Join ARKHA Pay early access",
    },
    capabilities: {
      eyebrow: "Planned capabilities",
      headline: "What we are building.",
      note: "These are planned capabilities; availability will depend on each country and on enabled providers.",
      items: [
        "Digital dollar balance and transaction history.",
        "International sending and receiving through recipients and compatible networks.",
        "Upfront quote: amount, currency, fees, exchange rate and estimated time.",
        "Deposits and withdrawals through enabled providers, depending on country and availability.",
        "Intelligent assistant to prepare operations, compare options and explain costs, with explicit confirmation before executing.",
      ],
    },
    screens: {
      eyebrow: "Experience",
      headline: "This is how we imagine the experience.",
      body: "Demo screens with fictional data. They do not show real transfers.",
      labels: ["Home with balance", "Send with quote", "Operation review"],
    },
    useCases: {
      eyebrow: "Use cases",
      headline: "Who we are building for.",
      note: "Potential scenarios, not testimonials.",
      items: [
        { title: "Freelancers", desc: "Receive international payments knowing how much will arrive." },
        { title: "Remote workers", desc: "Get paid by an employer in another country and keep a balance in digital dollars." },
        { title: "Families", desc: "People with relatives in other countries who send and receive money with clarity." },
      ],
    },
    cta: {
      headline: "Join ARKHA Pay early access.",
      body: "Leave us your email and country. Confirming your registration does not open an account or guarantee availability.",
      button: "Sign me up",
      note: "We will not ask for identity documents or bank information on this site.",
    },
  },

  business: {
    hero: {
      eyebrow: "ARKHA Business",
      title: "Global business. Connected finance.",
      body: "We are building a platform to help businesses manage international payments and automate financial operations with greater control and clarity.",
      cta: "Let’s talk about your operations",
    },
    capabilities: {
      eyebrow: "Planned capabilities",
      headline: "What we are building.",
      note: "Planned capabilities, subject to policies, authorization and technical availability.",
      items: [
        "Supplier payments and international collections.",
        "Management of beneficiaries, quotes, balances and tracking.",
        "Roles, limits, approvals and traceability of operations.",
        "Built-in financial agent: payment preparation, invoice reading, route comparison and assisted reconciliation.",
        "Automation and programmable payments subject to policies, authorization and technical availability.",
      ],
    },
    demo: {
      eyebrow: "Demo",
      headline: "A payment to a foreign supplier, step by step.",
      body: "Example with simulated data; nothing is actually executed. The agent prepares and compares, and a person approves.",
      steps: [
        "Prepare the payment to a foreign supplier.",
        "Compare route alternatives.",
        "Review the fee and destination currency.",
        "Request approval.",
      ],
    },
    useCases: {
      eyebrow: "Use cases",
      headline: "Problem, planned flow and intended benefit.",
      labels: { problem: "Problem", flow: "Planned flow", benefit: "Intended benefit" },
      items: [
        {
          title: "Importers",
          problem: "Paying suppliers abroad involves unclear costs and timelines.",
          flow: "Quote, compare routes, approve and track the payment.",
          benefit: "More clarity on the total cost before paying.",
        },
        {
          title: "Exporters",
          problem: "Collecting from customers in other countries is slow and hard to track.",
          flow: "Receive international collections and reconcile them with the invoice.",
          benefit: "Less friction when collecting and better traceability.",
        },
        {
          title: "Small businesses with international suppliers",
          problem: "Few resources to manage several payments in different currencies.",
          flow: "One place with beneficiaries, limits and approvals.",
          benefit: "More control with less manual work.",
        },
        {
          title: "Digital businesses",
          problem: "Recurring payments and collections with teams and customers in several countries.",
          flow: "Programmable payments under policies and authorization.",
          benefit: "Repetitive operations with clear rules.",
        },
      ],
    },
    cta: {
      headline: "Let’s talk about your international operations.",
      body: "Tell us how you operate today. The ARKHA team will get back to you.",
      button: "Contact the team",
      note: "We will not ask for sensitive financial data on this site.",
    },
  },

  technology: {
    hero: {
      eyebrow: "Technology",
      title: "Intelligent infrastructure for moving value.",
      body: "ARKHA Settlement Engine is the proposed engine that Pay and Business will share.",
    },
    engine: {
      eyebrow: "ARKHA Settlement Engine",
      headline: "From payment intent to operation record.",
      body: "This is the flow we propose. We distinguish planned modules from integrations that are actually implemented.",
      steps: [
        { title: "Payment intent", desc: "A person or business states what they want to move and to whom." },
        { title: "Validation and authorization", desc: "Rules, limits and permissions decide whether the operation can continue." },
        { title: "Route and liquidity comparison", desc: "Total cost, availability, risk and time are compared." },
        { title: "Execution", desc: "Through a compatible provider or network." },
        { title: "Record and reconciliation", desc: "The operation is recorded and reconciled." },
      ],
      legend: { planned: "Planned", implemented: "Implemented" },
    },
    modules: {
      eyebrow: "Modules",
      headline: "Five pieces, one purpose.",
      items: [
        {
          key: "blockchain",
          title: "Blockchain",
          desc: "Representation and programmable settlement of value through compatible networks.",
        },
        {
          key: "routing",
          title: "Smart Routing",
          desc: "Compare the total cost, availability, risk and time of each route.",
        },
        {
          key: "liquidity",
          title: "Liquidity and netting",
          desc: "Research pooling and netting where legally and operationally viable.",
        },
        {
          key: "ai",
          title: "Artificial intelligence",
          desc: "Interpret instructions and assist decisions. Deterministic rules and authorization control execution.",
        },
        {
          key: "security",
          title: "Security",
          desc: "Permissions, auditing, key management and compliance controls as design requirements, not current certifications.",
        },
      ],
    },
    validation: {
      eyebrow: "Validation",
      headline: "Measure before promising.",
      body: "Our initial bet is to reduce the total cost of moving value. We will publish comparative results only when verifiable measurements exist, with corridor, amount, currency, date and methodology.",
    },
  },

  about: {
    hero: {
      eyebrow: "About",
      title: "Building from Mexico with a global vision.",
      body: "Mexico is our origin and Latin America our initial market. The architecture and the ambition are global.",
    },
    origin: {
      eyebrow: "Origin and purpose",
      headline: "Arkhḗ: origin, principle, foundation.",
      body: "ARKHA is inspired by arkhḗ, a Greek concept meaning origin, principle or foundation. We believe moving value requires new technological foundations.",
    },
    mission: {
      eyebrow: "Mission and vision",
      items: [
        {
          title: "Mission",
          body: "To make moving value simpler, more efficient and accessible for people and businesses, starting with international payments.",
        },
        {
          title: "Vision",
          body: "To develop a new architecture for the movement of value: interoperable, intelligent and programmable.",
        },
      ],
    },
    principles: {
      eyebrow: "How we do it",
      headline: "Communication principles.",
      items: [
        "ARKHA is the parent brand; Pay and Business are products of equal importance.",
        "We show prototypes and technology in development as such.",
        "We do not claim availability, licenses, customers, partners, fees or timelines that are not demonstrated.",
      ],
    },
    team: {
      eyebrow: "Team",
      headline: "The people behind ARKHA.",
      members: [
        { name: "Hugo Ontiveros", role: "Founder and CEO" },
        { name: "Ammy", role: "Co-founder" },
        { name: "Alex", role: "Technical co-founder" },
        { name: "Alejandro", role: "Technical co-founder" },
      ],
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Let’s talk.",
      body: "If you are a user, a business, a partner or an investor, tell us what you are interested in and we will get back to you.",
    },
    audiences: [
      { title: "Users", desc: "Questions about ARKHA Pay and early access." },
      { title: "Businesses", desc: "International operations and ARKHA Business." },
      { title: "Partners", desc: "Providers, networks and compatible organizations." },
      { title: "Investors", desc: "Conversations about the vision and the current stage." },
    ],
  },

  legal: {
    draftNotice: "Draft subject to legal review. This text is not the final version.",
    contactNote: "To exercise your rights or resolve questions, write to us from the contact page.",
    contactCta: "Go to contact",
    privacy: {
      eyebrow: "Privacy",
      title: "Privacy notice",
      sections: [
        {
          title: "What data we collect",
          body: "Only what you send us in the forms: email, country, name, company and the message you write. We collect the minimum necessary.",
        },
        {
          title: "What we use it for",
          body: "To record your interest in early access, answer your contact requests and tell you about ARKHA news.",
        },
        {
          title: "What we do not ask for",
          body: "On this site we do not request identity documents, bank information or sensitive financial data.",
        },
        {
          title: "Where it is stored",
          body: "In storage approved by the team, with restricted access. We do not sell your data.",
        },
        {
          title: "Analytics and cookies",
          body: "We do not enable non-essential analytics without reviewing applicable consent. We only store a cookie with your language preference.",
        },
      ],
    },
    terms: {
      eyebrow: "Terms",
      title: "Terms of use",
      sections: [
        {
          title: "Informational site",
          body: "This site presents ARKHA and its products in development. It is not an offer of financial services and does not let you open accounts.",
        },
        {
          title: "Products in development",
          body: "ARKHA Pay and ARKHA Business are prototypes and technology in development. Demo screens use fictional data. We do not guarantee availability, fees or timelines.",
        },
        {
          title: "Registration of interest",
          body: "Signing up for early access confirms your interest; it does not open an account or create a contractual relationship.",
        },
        {
          title: "Content",
          body: "Information on the site may change as development progresses. Mentions of future possibilities are not launch commitments.",
        },
      ],
    },
  },

  footer: {
    tagline: "Move value like information.",
    columns: [
      {
        title: "Products",
        links: [
          { label: "ARKHA Pay", href: "/pay" },
          { label: "ARKHA Business", href: "/business" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Technology", href: "/technology" },
          { label: "About", href: "/about" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy", href: "/privacy" },
          { label: "Terms", href: "/terms" },
        ],
      },
    ],
    stageNotice:
      "ARKHA is in a development stage. The products and capabilities described are prototypes or planned; they do not represent available services.",
    rights: "All rights reserved.",
  },

  forms: {
    requiredHint: "required",
    error: "We could not send your information. Check the details and try again.",
    privacyLink: "Privacy notice",
    pay: {
      eyebrow: "ARKHA Pay · In development",
      title: "Join early access",
      subtitle: "Confirming your registration does not open an account or guarantee availability.",
      fields: {
        email: { label: "Email", placeholder: "you@email.com" },
        country: { label: "Country", placeholder: "Mexico" },
        useCase: { label: "Main use (optional)", placeholder: "Receive payments from clients abroad" },
        consent: { label: "I agree that ARKHA may use this data to tell me about early access.", placeholder: "" },
      },
      submit: "Sign me up",
      submitting: "Sending…",
      successTitle: "Registration received",
      successMessage: "Thank you. We will let you know when there is news. This does not open an account.",
      note: "We do not ask for documents or bank details.",
    },
    business: {
      eyebrow: "ARKHA Business · In development",
      title: "Let’s talk about your international operations",
      subtitle: "Tell us how you operate today. We do not need sensitive financial data.",
      fields: {
        name: { label: "Name", placeholder: "" },
        email: { label: "Work email", placeholder: "name@company.com" },
        company: { label: "Company", placeholder: "" },
        country: { label: "Country", placeholder: "Mexico" },
        volume: { label: "Monthly volume (optional)", placeholder: "I prefer not to say" },
        need: { label: "Main need", placeholder: "For example: paying suppliers abroad" },
        consent: { label: "I agree that ARKHA may use this data to respond to my request.", placeholder: "" },
      },
      volumeOptions: [
        "Less than US$10,000",
        "US$10,000 to US$50,000",
        "US$50,000 to US$250,000",
        "More than US$250,000",
      ],
      submit: "Send request",
      submitting: "Sending…",
      successTitle: "Request received",
      successMessage: "Thank you. A member of the team will contact you.",
      note: "We do not ask for sensitive financial data.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Write to us",
      subtitle: "Tell us who you are and what you are interested in.",
      fields: {
        name: { label: "Name", placeholder: "" },
        email: { label: "Email", placeholder: "you@email.com" },
        type: { label: "I am a…", placeholder: "Select an option" },
        message: { label: "Message", placeholder: "" },
        consent: { label: "I agree that ARKHA may use this data to respond to my message.", placeholder: "" },
      },
      typeOptions: ["User", "Business", "Partner", "Investor"],
      submit: "Send message",
      submitting: "Sending…",
      successTitle: "Message received",
      successMessage: "Thank you for writing to us. We will get back to you soon.",
      note: "We use your data only to reply to you.",
    },
  },

  mock: {
    pay: {
      balance: "Balance",
      balanceValue: "US$ 1,250.00",
      recent: "Activity",
      rows: [
        { name: "Client payment", amount: "+ US$ 400.00" },
        { name: "Sent to family", amount: "− US$ 150.00" },
        { name: "Deposit", amount: "+ US$ 300.00" },
      ],
      send: "Send",
      receive: "Receive",
      quoteTitle: "Quote",
      quoteRows: [
        { label: "You send", value: "US$ 200.00" },
        { label: "Fee", value: "US$ 2.00" },
        { label: "Exchange rate", value: "18.00 MXN" },
        { label: "Estimated time", value: "~ 10 min" },
      ],
      quoteTotal: "They receive",
      quoteTotalValue: "MXN 3,564.00",
      reviewTitle: "Review before confirming",
      reviewRows: [
        { label: "Recipient", value: "Ana R." },
        { label: "Amount", value: "US$ 200.00" },
        { label: "Fee", value: "US$ 2.00" },
      ],
      confirm: "Confirm transfer",
      assistant: "The assistant explains the costs; you confirm.",
    },
    business: {
      balance: "Balance",
      balanceValue: "US$ 48,200",
      pending: "Pending payments",
      pendingValue: "3",
      activity: "Activity",
      activityRows: [
        { name: "Supplier A", status: "Pending approval", amount: "US$ 5,400" },
        { name: "Supplier B", status: "Scheduled", amount: "US$ 2,150" },
        { name: "Client C collection", status: "Received", amount: "US$ 9,800" },
      ],
      agentTitle: "Financial agent",
      agentMessage: "I prepared the payment to Supplier A and compared 3 routes. Route 2 has the lowest total cost. Shall I request approval?",
      approve: "Request approval",
    },
  },

  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has moved.",
    cta: "Back to home",
  },
};
