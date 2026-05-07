export type Lang = 'en' | 'es'

export const translations = {
  en: {
    nav: {
      howItWorks: 'How it works',
      plans: 'Plans',
      contact: 'Contact',
      cta: 'Get started',
    },
    hero: {
      badge: '48-hour delivery',
      headline1: 'Get found.',
      headline2: 'Get clients.',
      sub: 'Landing pages that convert — built for entrepreneurs and growing businesses.',
      cta: 'See plans',
      ctaSecondary: 'How it works',
    },
    how: {
      title: 'How it works',
      sub: 'Three steps from idea to live.',
      steps: [
        {
          num: '01',
          title: 'Tell me about your business',
          desc: 'Fill a short form or jump on a 15-minute call. That\'s all I need to understand your vision.',
        },
        {
          num: '02',
          title: 'I build your page',
          desc: 'In 48 hours you receive a custom, bilingual landing page ready to publish.',
        },
        {
          num: '03',
          title: 'Go live — get clients',
          desc: 'Your business is online with a custom domain, SSL, and a lead-capture form.',
        },
      ],
    },
    plans: {
      title: 'Simple pricing',
      sub: 'No subscriptions. No surprises. One price, one page, done.',
      starter: {
        name: 'Starter',
        price: '$349',
        period: 'one-time',
        desc: 'Perfect for validating your idea or getting online fast.',
        features: [
          '1 custom landing page',
          'Bilingual (EN / ES)',
          'Contact form',
          'Deploy on Vercel',
          '48-hour delivery',
          '1 revision round',
        ],
        cta: 'Get started',
      },
      growth: {
        name: 'Growth',
        price: '$599',
        period: 'one-time',
        badge: 'Most popular',
        desc: 'For businesses serious about being found and growing.',
        features: [
          'Everything in Starter',
          'Basic SEO setup',
          'Google Analytics',
          'Custom domain setup',
          '1 year hosting included',
          '2 revision rounds',
          '72-hour delivery',
        ],
        cta: 'Get started',
      },
    },
    forWho: {
      title: 'Built for',
      items: [
        {
          icon: '🚀',
          title: 'Entrepreneurs',
          desc: 'Launching your idea and need a page that converts before you build the product.',
        },
        {
          icon: '🏪',
          title: 'Small businesses',
          desc: "You're busy running your business — let me handle your online presence.",
        },
        {
          icon: '🍽️',
          title: 'Restaurants',
          desc: 'Be found on Google and turn searches into reservations.',
        },
        {
          icon: '💡',
          title: 'Creators & coaches',
          desc: 'Your personal brand deserves more than an Instagram bio link.',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Do I need technical knowledge?',
          a: "None at all. You share your info and I handle everything — design, code, and deploy.",
        },
        {
          q: 'What do you need from me?',
          a: "Your logo (or none), brand colors (or I'll suggest them), your offer, and contact info. That's it.",
        },
        {
          q: 'Can I update the content later?',
          a: 'Minor text updates are free for 30 days. After that, a small fee per update — or I teach you to do it yourself.',
        },
        {
          q: "What's included in hosting?",
          a: 'Growth plan includes 1 year of hosting on Vercel. After that, $20/month — or we transfer it to your own account.',
        },
        {
          q: 'Do you work in both English and Spanish?',
          a: 'Yes — every page includes both languages with a built-in language switcher.',
        },
        {
          q: 'How do I pay?',
          a: 'Via Stripe (card) or PayPal. 50% upfront, 50% on delivery.',
        },
      ],
    },
    finalCta: {
      title: 'Your business deserves to be found.',
      sub: 'Get your landing page in 48 hours.',
      btn: 'Start today',
    },
    footer: {
      tagline: 'Landing pages that convert.',
      rights: '© 2025 Surge. All rights reserved.',
    },
    contact: {
      title: 'Ready to surge?',
      sub: "Tell me about your business and I'll get back to you in less than 24 hours.",
      name: 'Name',
      email: 'Email',
      business: 'Tell me about your business',
      plan: 'Plan you\'re interested in',
      planStarter: 'Starter — $349',
      planGrowth: 'Growth — $599',
      send: 'Send message',
      success: "Message sent! I'll be in touch shortly.",
    },
  },
  es: {
    nav: {
      howItWorks: 'Cómo funciona',
      plans: 'Planes',
      contact: 'Contacto',
      cta: 'Comenzar',
    },
    hero: {
      badge: 'Entrega en 48 horas',
      headline1: 'Sé encontrado.',
      headline2: 'Consigue clientes.',
      sub: 'Landing pages que convierten — diseñadas para emprendedores y negocios en crecimiento.',
      cta: 'Ver planes',
      ctaSecondary: 'Cómo funciona',
    },
    how: {
      title: 'Cómo funciona',
      sub: 'Tres pasos de la idea al lanzamiento.',
      steps: [
        {
          num: '01',
          title: 'Me cuentas tu negocio',
          desc: 'Llena un formulario corto o agenda una llamada de 15 minutos. Es todo lo que necesito.',
        },
        {
          num: '02',
          title: 'Construyo tu página',
          desc: 'En 48 horas recibes tu landing page personalizada y bilingüe, lista para publicar.',
        },
        {
          num: '03',
          title: 'Sales en vivo — consigues clientes',
          desc: 'Tu negocio en línea con dominio propio, SSL y formulario para capturar leads.',
        },
      ],
    },
    plans: {
      title: 'Precios simples',
      sub: 'Sin suscripciones. Sin sorpresas. Un precio, una página, listo.',
      starter: {
        name: 'Starter',
        price: '$349',
        period: 'pago único',
        desc: 'Perfecto para validar tu idea o estar en línea rápido.',
        features: [
          '1 landing page personalizada',
          'Bilingüe (EN / ES)',
          'Formulario de contacto',
          'Deploy en Vercel',
          'Entrega en 48 horas',
          '1 ronda de revisión',
        ],
        cta: 'Comenzar',
      },
      growth: {
        name: 'Growth',
        price: '$599',
        period: 'pago único',
        badge: 'Más popular',
        desc: 'Para negocios que quieren ser encontrados y crecer.',
        features: [
          'Todo lo del Starter',
          'SEO básico configurado',
          'Google Analytics',
          'Dominio personalizado',
          '1 año de hosting incluido',
          '2 rondas de revisión',
          'Entrega en 72 horas',
        ],
        cta: 'Comenzar',
      },
    },
    forWho: {
      title: 'Diseñado para',
      items: [
        {
          icon: '🚀',
          title: 'Emprendedores',
          desc: 'Lanzando tu idea y necesitas una página que convierta antes de construir el producto.',
        },
        {
          icon: '🏪',
          title: 'Pequeños negocios',
          desc: 'Estás ocupado corriendo tu negocio — déjame manejar tu presencia en línea.',
        },
        {
          icon: '🍽️',
          title: 'Restaurantes',
          desc: 'Sé encontrado en Google y convierte búsquedas en reservaciones.',
        },
        {
          icon: '💡',
          title: 'Creadores y coaches',
          desc: 'Tu marca personal merece más que un link en tu bio de Instagram.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Necesito conocimientos técnicos?',
          a: 'Para nada. Tú compartes tu info y yo me encargo de todo — diseño, código y deploy.',
        },
        {
          q: '¿Qué necesitas de mi parte?',
          a: 'Tu logo (o ninguno), colores de tu marca (o yo los sugiero), tu oferta y datos de contacto. Eso es todo.',
        },
        {
          q: '¿Puedo actualizar el contenido después?',
          a: 'Cambios menores de texto son gratis por 30 días. Después, una tarifa pequeña por actualización — o te enseño a hacerlo tú mismo.',
        },
        {
          q: '¿Qué incluye el hosting?',
          a: 'El plan Growth incluye 1 año de hosting en Vercel. Después, $20/mes — o lo transferimos a tu cuenta propia.',
        },
        {
          q: '¿Trabajas en inglés y español?',
          a: 'Sí — cada página incluye ambos idiomas con un switcher integrado.',
        },
        {
          q: '¿Cómo se paga?',
          a: 'Por Stripe (tarjeta) o PayPal. 50% por adelantado, 50% en la entrega.',
        },
      ],
    },
    finalCta: {
      title: 'Tu negocio merece ser encontrado.',
      sub: 'Obtén tu landing page en 48 horas.',
      btn: 'Empieza hoy',
    },
    footer: {
      tagline: 'Landing pages que convierten.',
      rights: '© 2025 Surge. Todos los derechos reservados.',
    },
    contact: {
      title: '¿Listo para surgir?',
      sub: 'Cuéntame sobre tu negocio y te respondo en menos de 24 horas.',
      name: 'Nombre',
      email: 'Correo',
      business: 'Cuéntame sobre tu negocio',
      plan: 'Plan de tu interés',
      planStarter: 'Starter — $349',
      planGrowth: 'Growth — $599',
      send: 'Enviar mensaje',
      success: '¡Mensaje enviado! Te contacto pronto.',
    },
  },
}
