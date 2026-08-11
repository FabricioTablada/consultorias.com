/* ==========================================================================
   CONSULTORÍAS EMPRESARIALES — i18n.js
   Selector de idioma (Español / English) para index.html.
   Vanilla JS, sin dependencias. Guarda la preferencia en localStorage y
   aplica la traducción sin recargar la página.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'ce_lang';

  var I18N = {
    es: {
      'meta.title': 'Consultorías Empresariales | Consultoría empresarial y gestión de trámites',
      'brand.aria': 'Consultorías Empresariales — ir al inicio',
      'nav.aria': 'Navegación principal',
      'nav.inicio': 'Inicio',
      'nav.servicios': 'Servicios',
      'nav.nosotros': 'Nosotros',
      'nav.proceso': 'Cómo funciona',
      'nav.faq': 'Preguntas frecuentes',
      'nav.contacto': 'Contacto',
      'nav.whatsapp': 'WhatsApp',
      'nav.toggle': 'Abrir menú de navegación',
      'lang.aria': 'Seleccionar idioma',

      'hero.eyebrow': 'Consultoría empresarial · Gestión de trámites en Costa Rica',
      'hero.h1': 'Orden, <em>claridad</em> y acompañamiento en los trámites de su empresa',
      'hero.lede': 'Le ayudamos a ordenar sus trámites y tomar decisiones empresariales con claridad, acompañándolo de cerca desde la primera consulta hasta el cierre de cada gestión.',
      'cta.whatsapp': 'Consultar por WhatsApp',
      'wa.hero': 'Hola, quisiera más información sobre sus servicios de consultoría.',
      'hero.btn.services': 'Ver nuestros servicios',
      'hero.visual.aria': 'Ilustración abstracta que representa crecimiento y acompañamiento empresarial',

      'trust.heading': 'Nuestros principios de trabajo',
      'trust.item1.title': 'Atención personalizada',
      'trust.item1.desc': 'Conocemos su situación particular antes de sugerir cualquier trámite o solución.',
      'trust.item2.title': 'Procesos claros',
      'trust.item2.desc': 'Cada trámite avanza con pasos definidos, para que usted sepa qué sigue en todo momento.',
      'trust.item3.title': 'Confidencialidad',
      'trust.item3.desc': 'Su información y la de su empresa se manejan con total discreción.',
      'trust.item4.title': 'Comunicación directa',
      'trust.item4.desc': 'Puede escribirnos directamente para consultar dudas en cualquier etapa de su trámite.',

      'services.eyebrow': 'Qué hacemos',
      'services.heading': 'Servicios',
      'services.intro': 'Un panorama de las áreas en las que podemos acompañarle. Conozca el detalle de cada categoría en nuestra página de servicios.',
      'cta.learnmore': 'Conocer más',

      'card1.title': 'Apertura y formalización de negocios',
      'card1.desc': 'Le acompañamos en la formalización de su negocio ante las entidades correspondientes, desde la inscripción inicial hasta sus obligaciones de patente.',
      'card2.title': 'Servicios contables y tributarios',
      'card2.desc': 'Le apoyamos con sus obligaciones contables y tributarias, desde la presentación de declaraciones hasta la asesoría fiscal permanente.',
      'card3.title': 'Gestión empresarial',
      'card3.desc': 'Apoyo integral en la constitución y administración de su empresa, incluyendo trámites societarios, firma digital y facturación electrónica.',
      'card4.title': 'Licitaciones y contratación pública',
      'card4.desc': 'Le orientamos en su participación en procesos de contratación pública, desde la inscripción en SICOP hasta la revisión de requisitos.',
      'card5.title': 'Protección empresarial',
      'card5.desc': 'Asesoría para el registro y protección de su marca, nombre comercial y demás activos empresariales.',
      'card6.title': 'Gestión laboral',
      'card6.desc': 'Acompañamiento en sus obligaciones patronales, planillas y gestión de colaboradores ante la CCSS.',
      'card7.title': 'Regularización y cobro administrativo',
      'card7.desc': 'Le orientamos para regularizar su situación ante Hacienda y la CCSS, y evaluar alternativas frente a procesos de cobro.',
      'card8.title': 'Asesoría y crecimiento empresarial',
      'card8.desc': 'Diagnóstico y acompañamiento estratégico para ordenar su empresa y orientar sus próximos pasos de crecimiento.',

      'proceso.eyebrow': 'Cómo trabajamos',
      'proceso.heading': 'Cómo funciona',
      'proceso.intro': 'Un proceso simple, diseñado para que usted siempre sepa en qué etapa se encuentra su trámite.',
      'step1.title': 'Cuéntenos su necesidad',
      'step1.desc': 'Cuéntenos su situación o inquietud; conversar con nosotros no lo compromete a nada.',
      'step2.title': 'Analizamos el caso',
      'step2.desc': 'Revisamos la información que nos comparte y evaluamos qué opciones aplican a su situación.',
      'step3.title': 'Definimos la ruta',
      'step3.desc': 'Le explicamos con claridad los pasos a seguir y el orden en que deben realizarse.',
      'step4.title': 'Acompañamos el proceso',
      'step4.desc': 'Le damos seguimiento en cada etapa hasta finalizar su trámite.',

      'why.eyebrow': 'Nuestro enfoque',
      'why.heading': 'Por qué elegirnos',
      'why.intro': 'No prometemos resultados garantizados: ofrecemos acompañamiento honesto y ordenado en cada etapa de su trámite.',
      'why1.title': 'Claridad en cada explicación',
      'why1.desc': 'Le explicamos cada trámite en un lenguaje sencillo, sin tecnicismos innecesarios.',
      'why2.title': 'Atención personalizada',
      'why2.desc': 'Analizamos su caso particular antes de proponer cualquier solución.',
      'why3.title': 'Seguimiento constante',
      'why3.desc': 'Le damos seguimiento durante todo el trámite, no solo al iniciar la consulta.',
      'why4.title': 'Organización',
      'why4.desc': 'Organizamos la información y los pasos a seguir para que usted no pierda de vista su gestión.',
      'why5.title': 'Comunicación directa',
      'why5.desc': 'Puede contactarnos directamente, sin filtros ni pasos innecesarios, para resolver sus dudas.',

      'about.eyebrow': 'Nuestra empresa',
      'about.heading': 'Sobre Consultorías Empresariales',
      'about.p1': 'Consultorías Empresariales nace con un propósito claro: acompañar a personas y empresas en procesos que, muchas veces, resultan confusos o desgastantes de enfrentar solas.',
      'about.p2': 'Trabajamos bajo un mismo principio: cada gestión merece atención real, información honesta y un acompañamiento que no lo deje solo a mitad de camino.',
      'about.btn': 'Conocer más sobre nosotros',
      'about.visual.aria': 'Símbolo abstracto de progreso institucional',

      'cta.eyebrow': '¿Listo para avanzar?',
      'cta.heading': '¿Necesita orientación para un trámite o proceso empresarial?',
      'cta.intro': 'Cuéntenos su situación y le indicaremos cómo podemos ayudarle. La primera conversación es para entender su caso, sin compromiso.',
      'cta.sendinquiry': 'Enviar consulta',

      'faq.eyebrow': 'Dudas frecuentes',
      'faq.heading': 'Preguntas frecuentes',
      'faq1.q': '¿Cómo inicio una consulta?',
      'faq1.a': 'Puede escribirnos por WhatsApp o completar el formulario de contacto contándonos su situación. Nos pondremos en contacto para conversar sobre los siguientes pasos.',
      'faq2.q': '¿Qué información debo proporcionar?',
      'faq2.a': 'Basta con una descripción clara de su situación o del trámite que necesita resolver. Si ya cuenta con documentos relacionados, puede compartirlos para orientarlo mejor, aunque no son obligatorios para la primera consulta.',
      'faq3.q': '¿Atienden consultas personalizadas?',
      'faq3.a': 'Sí. Cada empresa y cada situación son distintas, por lo que revisamos su caso de forma individual antes de sugerir cómo proceder.',
      'faq4.q': '¿Cómo se da seguimiento al proceso?',
      'faq4.a': 'Le mantenemos informado en cada etapa de su trámite, para que siempre sepa en qué punto se encuentra su gestión.',
      'faq5.q': '¿Puedo consultar antes de contratar un servicio?',
      'faq5.a': 'Sí. La primera conversación es para entender su necesidad y explicarle cómo podemos ayudarle, sin ningún compromiso de su parte.',

      'contact.eyebrow': 'Hablemos',
      'contact.page.h1': 'Conversemos sobre su situación',
      'contact.page.intro': 'Complete el formulario o escríbanos directamente por WhatsApp. Con gusto le orientamos sobre los siguientes pasos, sin compromiso.',
      'contact.form.heading': 'Formulario y datos de contacto',
      'contact.channels.heading': 'Canales de contacto',
      'contact.channels.intro': 'Puede comunicarse con nosotros por nuestros canales disponibles. La atención se brinda de forma virtual en Costa Rica.',
      'contact.heading': 'Contacto',
      'contact.intro': 'Complete el formulario o escríbanos directamente. Con gusto le orientamos sobre los siguientes pasos.',
      'contact.info.heading': 'Conversemos',
      'contact.info.intro': 'Puede comunicarse con nosotros por nuestros canales disponibles. La atención se brinda de forma virtual en Costa Rica.',
      'contact.value.whatsapp': 'Escribir ahora',
      'contact.label.email': 'Correo electrónico',
      'contact.value.soon': 'Próximamente',
      'contact.label.location': 'Ubicación',
      'contact.value.location': 'Atención virtual · Costa Rica',
      'contact.label.hours': 'Horario de atención',
      'contact.value.hours': 'Lunes a viernes · 8:00 a. m. – 4:00 p. m.',
      'footer.contact.hours': 'Lunes a viernes · 8:00 a. m. – 4:00 p. m.',
      'contact.follow': 'Síganos',
      'social.instagram.aria': 'Instagram de Consultorías Empresariales',
      'social.facebook.aria': 'Facebook de Consultorías Empresariales',

      'form.notice': 'Envíenos su consulta y le responderemos lo antes posible.',
      'form.label.name': 'Nombre completo',
      'form.error.required': 'Este campo es obligatorio.',
      'form.label.email': 'Correo electrónico',
      'form.error.email': 'Ingrese un correo válido.',
      'form.label.phone': 'Teléfono',
      'form.optional': '(opcional)',
      'form.error.phone': 'Ingrese un teléfono válido.',
      'form.label.type': 'Tipo de consulta',
      'form.select.placeholder': 'Seleccione una opción',
      'form.opt.other': 'Otro / no estoy seguro',
      'form.error.select': 'Seleccione una opción.',
      'form.label.message': 'Mensaje',
      'form.error.message': 'Cuéntenos brevemente su situación.',
      'form.privacy': 'He leído y acepto la <span style="text-decoration:underline; text-underline-offset:2px; font-weight:600;">política de privacidad</span> para el tratamiento de mis datos.',
      'form.error.privacy': 'Debe aceptar la política de privacidad.',
      'form.success.heading': 'Consulta enviada correctamente',
      'form.success.text': 'Gracias por escribirnos. Hemos recibido su consulta y le responderemos al correo indicado lo antes posible.',
      'form.success.btn': 'Continuar por WhatsApp',
      'wa.success': 'Hola, acabo de completar el formulario de contacto y me gustaría continuar la conversación.',

      'footer.brand.desc': 'Consultoría empresarial y gestión de trámites, con acompañamiento claro y cercano en cada etapa.',
      'footer.nav.heading': 'Navegación',
      'footer.services.heading': 'Servicios',
      'footer.contact.heading': 'Contacto',
      'footer.contact.whatsapp': 'Escribir por WhatsApp',
      'footer.contact.email': 'Correo: info.consultoriaempresarialcr@gmail.com',
      'footer.contact.location': 'Ubicación: Costa Rica',
      'footer.copyright': '© <span data-current-year>2026</span> Consultorías Empresariales. Todos los derechos reservados.',
      'footer.legal.privacy': 'Política de privacidad',
      'footer.legal.terms': 'Términos de uso',
      "skip.main": "Saltar al contenido principal",
      "services.page.h1": "Servicios de consultoría empresarial y gestión de trámites",
      "services.page.intro": "Un panorama detallado de las áreas en las que podemos acompañarle, agrupado en ocho categorías principales para que ubique su necesidad con facilidad.",
      "services.detail.heading": "Detalle de servicios",
      "services.cta.eyebrow": "¿Cuál se ajusta a su caso?",
      "services.cta.heading": "Conversemos sobre lo que su empresa necesita",
      "services.cta.intro": "Si no está seguro de cuál categoría aplica a su situación, cuéntenos su caso y le indicamos cómo podemos ayudarle, sin compromiso.",
      "wa.float.aria": "Escribir por WhatsApp a Consultorías Empresariales",
      "svc1.title": "Apertura y formalización de negocios",
      "svc1.desc": "Le guiamos paso a paso en la inscripción y formalización de su negocio ante las entidades correspondientes, para que sepa qué trámite sigue en cada momento.",
      "svc1.item1": "Inscripción en Hacienda",
      "svc1.item2": "Patente Municipal",
      "svc1.item3": "Permiso de Funcionamiento del Ministerio de Salud",
      "svc1.item4": "Inscripción ante la CCSS",
      "svc1.item5": "Inscripción como Trabajador Independiente",
      "svc1.item6": "Póliza de Riesgos del Trabajo (INS)",
      "svc1.item7": "Trámite FODESAF",
      "svc1.item8": "Registro PYME",
      "svc1.item9": "Trámites de Patentes Comerciales",
      "svc1.item10": "Presentación Anual relacionada con Patentes Comerciales",
      "svc1.item11": "Acompañamiento en obligaciones relacionadas con Patentes Comerciales",
      "svc1.note": "El incumplimiento o la presentación tardía de obligaciones relacionadas con patentes comerciales puede generar multas, recargos u otras consecuencias administrativas, según la normativa y la municipalidad aplicable. Le ayudamos a revisar su situación para mantener estas obligaciones al día.",
      "svc2.title": "Servicios contables y tributarios",
      "svc2.desc": "Le apoyamos en el orden de su información contable y en el cumplimiento de sus obligaciones tributarias ante las entidades correspondientes.",
      "svc2.item1": "Presentación de Declaraciones Tributarias",
      "svc2.item2": "Estados Financieros",
      "svc2.item3": "Certificaciones de Ingresos (CPA)",
      "svc2.item4": "Inscripción y Desinscripción de Actividades Económicas",
      "svc2.item5": "Actualización de Obligaciones Tributarias",
      "svc2.item6": "Asesoría Tributaria",
      "svc3.title": "Gestión empresarial",
      "svc3.desc": "Le acompañamos en la constitución de su empresa y en los trámites administrativos que requiere su operación diaria.",
      "svc3.item1": "Constitución de Sociedades",
      "svc3.item2": "Personería Jurídica y Certificaciones",
      "svc3.item3": "Apertura de Cuentas Empresariales",
      "svc3.item4": "Firma Digital y Acompañamiento en su Uso",
      "svc3.item5": "Facturación Electrónica",
      "svc3.item6": "Actualización de Datos Empresariales",
      "svc4.title": "Licitaciones y contratación pública",
      "svc4.desc": "Le orientamos para inscribirse y participar en procesos de contratación con instituciones públicas, cumpliendo los requisitos que cada proceso exige.",
      "svc4.item1": "Inscripción en SICOP",
      "svc4.item2": "Actualización de Proveedores en SICOP",
      "svc4.item3": "Acompañamiento para Participar en Licitaciones",
      "svc4.item4": "Revisión de Requisitos y Documentación",
      "svc4.item5": "Asesoría en Contratación Pública",
      "svc5.title": "Protección empresarial",
      "svc5.desc": "Le asesoramos en el registro de su marca y otros activos empresariales, para proteger la identidad de su negocio.",
      "svc5.item1": "Registro de Marca",
      "svc5.item2": "Registro de Nombre Comercial",
      "svc5.item3": "Renovación de Marca",
      "svc5.item4": "Asesoría para Protección de Activos Empresariales",
      "svc6.title": "Gestión laboral",
      "svc6.desc": "Le acompañamos en sus obligaciones como patrono y en los trámites relacionados con la gestión de su personal ante la CCSS.",
      "svc6.item1": "Inscripción Patronal ante la CCSS",
      "svc6.item2": "Planillas y Reportes Laborales",
      "svc6.item3": "Inclusión y Exclusión de Colaboradores",
      "svc6.item4": "Asesoría en Obligaciones Patronales",
      "svc7.title": "Regularización y cobro administrativo",
      "svc7.desc": "Le ayudamos a revisar su situación ante Hacienda y la CCSS, y a valorar las alternativas disponibles según su caso. No garantizamos la eliminación de deudas ni resultados específicos; cada situación se analiza de forma individual.",
      "svc7.item1": "Prescripción de Deudas",
      "svc7.item2": "Arreglos de Pago",
      "svc7.item3": "Regularización ante Hacienda y CCSS",
      "svc7.item4": "Estudios de Situación Empresarial",
      "svc8.title": "Asesoría y crecimiento empresarial",
      "svc8.desc": "Le ayudamos a identificar prioridades y ordenar la administración de su empresa, para definir con claridad sus próximos pasos.",
      "svc8.item1": "Diagnóstico Empresarial",
      "svc8.item2": "Planificación Administrativa",
      "svc8.item3": "Asesoría para Emprendedores",
      "svc8.item4": "Acompañamiento en Procesos de Crecimiento",
      "svc8.item5": "Orientación para Acceso a Financiamiento"
    },

    en: {
      'meta.title': 'Consultorías Empresariales | Business Consulting and Administrative Process Support',
      'brand.aria': 'Consultorías Empresariales — go to homepage',
      'nav.aria': 'Main navigation',
      'nav.inicio': 'Home',
      'nav.servicios': 'Services',
      'nav.nosotros': 'About Us',
      'nav.proceso': 'How It Works',
      'nav.faq': 'FAQ',
      'nav.contacto': 'Contact',
      'nav.whatsapp': 'WhatsApp',
      'nav.toggle': 'Open navigation menu',
      'lang.aria': 'Select language',

      'hero.eyebrow': 'Business Consulting · Administrative Process Support in Costa Rica',
      'hero.h1': 'Order, <em>clarity</em>, and reliable support for your company’s administrative processes',
      'hero.lede': 'We help you organize administrative requirements and make business decisions with greater clarity, providing close support from the initial consultation through the completion of each engagement.',
      'cta.whatsapp': 'Chat with Us on WhatsApp',
      'wa.hero': 'Hello, I would like more information about your consulting services.',
      'hero.btn.services': 'View Our Services',
      'hero.visual.aria': 'Abstract illustration representing business growth and support',

      'trust.heading': 'Our Guiding Principles',
      'trust.item1.title': 'Personalized Attention',
      'trust.item1.desc': 'We take the time to understand your specific circumstances before recommending a procedure or course of action.',
      'trust.item2.title': 'Clear Processes',
      'trust.item2.desc': 'Each engagement is organized into clear steps, so you understand what comes next at every stage.',
      'trust.item3.title': 'Confidentiality',
      'trust.item3.desc': 'Your personal and business information is handled with strict discretion.',
      'trust.item4.title': 'Direct Communication',
      'trust.item4.desc': 'You can contact us directly to clarify questions at any stage of the process.',

      'services.eyebrow': 'What We Do',
      'services.heading': 'Services',
      'services.intro': 'Explore the areas in which we can assist you, with full details for each category available on our services page.',
      'cta.learnmore': 'Learn More',

      'card1.title': 'Business Formation & Registration',
      'card1.desc': 'Practical support for formalizing your business before the relevant authorities, from initial registrations to municipal licensing obligations.',
      'card2.title': 'Accounting & Tax Services',
      'card2.desc': 'Support in organizing accounting matters and meeting tax obligations, including return filing and ongoing tax advisory services.',
      'card3.title': 'Business Management',
      'card3.desc': 'Administrative support for establishing and operating your company, including corporate documentation, digital signatures, and electronic invoicing.',
      'card4.title': 'Public Bidding & Procurement',
      'card4.desc': 'Assistance with public procurement participation, from SICOP registration to the review of process-specific requirements and documentation.',
      'card5.title': 'Business Protection',
      'card5.desc': 'Advisory services focused on registering and protecting trademarks, trade names, and other business assets.',
      'card6.title': 'Labor & Payroll Management',
      'card6.desc': 'Support with employer obligations, payroll-related processes, and workforce administration before the CCSS.',
      'card7.title': 'Debt Regularization & Collections',
      'card7.desc': 'A structured review of your standing with Hacienda and the CCSS, together with available options for regularization or administrative collection matters.',
      'card8.title': 'Advisory & Business Growth',
      'card8.desc': 'Business assessment and strategic support to strengthen internal organization and define practical next steps for growth.',

      'proceso.eyebrow': 'How We Work',
      'proceso.heading': 'How It Works',
      'proceso.intro': 'A straightforward process designed to keep you informed about where your matter stands and what comes next.',
      'step1.title': 'Tell Us What You Need',
      'step1.desc': 'Tell us about your situation, concern, or objective. An initial conversation does not commit you to hiring a service.',
      'step2.title': 'We Review Your Case',
      'step2.desc': 'We review the information you provide and assess the options that may be relevant to your circumstances.',
      'step3.title': 'We Define the Path Forward',
      'step3.desc': 'You receive a clear explanation of the recommended steps and the order in which they should be addressed.',
      'step4.title': 'We Support You Throughout',
      'step4.desc': 'We maintain follow-up throughout the agreed process until the engagement is completed.',

      'why.eyebrow': 'Our Approach',
      'why.heading': 'Why Choose Us',
      'why.intro': 'We do not promise guaranteed outcomes. Our commitment is to provide honest, organized support throughout each stage of the process.',
      'why1.title': 'Clarity in Every Explanation',
      'why1.desc': 'Each procedure is explained in plain language, without unnecessary technical jargon.',
      'why2.title': 'Personalized Attention',
      'why2.desc': 'Your specific circumstances are reviewed before any course of action is recommended.',
      'why3.title': 'Ongoing Follow-Up',
      'why3.desc': 'Follow-up continues throughout the process rather than ending after the initial consultation.',
      'why4.title': 'Organization',
      'why4.desc': 'Information and next steps are organized so you can maintain a clear view of your matter.',
      'why5.title': 'Direct Communication',
      'why5.desc': 'You can contact us directly to address questions without unnecessary layers or complicated channels.',

      'about.eyebrow': 'Our Company',
      'about.heading': 'About Consultorías Empresariales',
      'about.p1': 'Consultorías Empresariales was created with a clear purpose: to assist individuals and businesses with processes that can be confusing, time-consuming, or difficult to manage alone.',
      'about.p2': 'Our work is guided by a simple principle: every engagement deserves genuine attention, honest information, and consistent support from beginning to end.',
      'about.btn': 'Learn More About Us',
      'about.visual.aria': 'Abstract symbol representing institutional progress',

      'cta.eyebrow': 'Ready to Get Started?',
      'cta.heading': 'Need Guidance with a Business or Administrative Process?',
      'cta.intro': 'Tell us about your situation and we will explain how we may be able to assist. The initial conversation is focused on understanding your case, with no obligation.',
      'cta.sendinquiry': 'Send an Inquiry',

      'faq.eyebrow': 'Common Questions',
      'faq.heading': 'Frequently Asked Questions',
      'faq1.q': 'How do I start a consultation?',
      'faq1.a': 'You can contact us through WhatsApp or complete the contact form with a brief description of your situation. We will follow up to better understand your needs and discuss the appropriate next steps.',
      'faq2.q': 'What information should I provide?',
      'faq2.a': 'A clear description of your situation or the matter you need to address is enough to begin. If you already have related documents, you may share them to provide additional context, although they are not required for the initial consultation.',
      'faq3.q': 'Do you handle personalized consultations?',
      'faq3.a': 'Yes. Every business and situation is different, so each case is reviewed individually before we recommend how to proceed.',
      'faq4.q': 'How is the process followed up on?',
      'faq4.a': 'We keep you informed as the process moves forward, so you understand its current status and the next relevant step.',
      'faq5.q': 'Can I ask questions before hiring a service?',
      'faq5.a': 'Yes. The initial conversation allows us to understand your needs and explain how our services may fit your situation, with no obligation to proceed.',

      'contact.eyebrow': 'Let\u2019s Talk',
      'contact.page.h1': 'Let\u2019s talk about your situation',
      'contact.page.intro': 'Complete the form or contact us directly through WhatsApp. We will be glad to review your inquiry and explain the next steps, with no obligation.',
      'contact.form.heading': 'Contact form and contact details',
      'contact.channels.heading': 'Contact channels',
      'contact.channels.intro': 'You can reach us through the available contact channels. Services are provided virtually throughout Costa Rica.',
      'contact.heading': 'Contact',
      'contact.intro': 'Complete the form or contact us directly. We will be glad to review your inquiry and explain the next steps.',
      'contact.info.heading': 'Let\u2019s Connect',
      'contact.info.intro': 'Reach us through any of our available contact channels. Services are provided virtually throughout Costa Rica.',
      'contact.value.whatsapp': 'Message Us Now',
      'contact.label.email': 'Email',
      'contact.value.soon': 'Coming Soon',
      'contact.label.location': 'Location',
      'contact.value.location': 'Virtual service · Costa Rica',
      'contact.label.hours': 'Business Hours',
      'contact.value.hours': 'Monday to Friday · 8:00 a.m. – 4:00 p.m.',
      'footer.contact.hours': 'Monday to Friday · 8:00 a.m. – 4:00 p.m.',
      'contact.follow': 'Follow Us',
      'social.instagram.aria': 'Consultorías Empresariales on Instagram',
      'social.facebook.aria': 'Consultorías Empresariales on Facebook',

      'form.notice': 'Send us your inquiry and we will respond as soon as possible.',
      'form.label.name': 'Full Name',
      'form.error.required': 'This field is required.',
      'form.label.email': 'Email Address',
      'form.error.email': 'Please enter a valid email address.',
      'form.label.phone': 'Phone',
      'form.optional': '(optional)',
      'form.error.phone': 'Please enter a valid phone number.',
      'form.label.type': 'Type of Inquiry',
      'form.select.placeholder': 'Select an option',
      'form.opt.other': 'Other / Not Sure',
      'form.error.select': 'Please select an option.',
      'form.label.message': 'Message',
      'form.error.message': 'Briefly tell us about your situation.',
      'form.privacy': 'I have read and accept the <span style="text-decoration:underline; text-underline-offset:2px; font-weight:600;">privacy policy</span> for the handling of my data.',
      'form.error.privacy': 'You must accept the privacy policy.',
      'form.success.heading': 'Inquiry Sent Successfully',
      'form.success.text': 'Thank you for reaching out. We\u2019ve received your inquiry and will reply to the email address you provided as soon as possible.',
      'form.success.btn': 'Continue on WhatsApp',
      'wa.success': 'Hello, I just filled out the contact form and would like to continue the conversation.',

      'footer.brand.desc': 'Business consulting and administrative process support, delivered with clarity, organization, and close attention at every stage.',
      'footer.nav.heading': 'Navigation',
      'footer.services.heading': 'Services',
      'footer.contact.heading': 'Contact',
      'footer.contact.whatsapp': 'Message Us on WhatsApp',
      'footer.contact.email': 'Email: info.consultoriaempresarialcr@gmail.com',
      'footer.contact.location': 'Location: Costa Rica',
      'footer.copyright': '© <span data-current-year>2026</span> Consultorías Empresariales. All rights reserved.',
      'footer.legal.privacy': 'Privacy Policy',
      'footer.legal.terms': 'Terms of Use',
      "skip.main": "Skip to main content",
      "services.page.h1": "Business Consulting and Administrative Process Support",
      "services.page.intro": "A detailed overview of our service areas, organized into eight main categories to help you identify the support most relevant to your needs.",
      "services.detail.heading": "Service details",
      "services.cta.eyebrow": "Which Service Fits Your Needs?",
      "services.cta.heading": "Let’s Talk About What Your Business Needs",
      "services.cta.intro": "If you are unsure which category applies to your situation, tell us about your case and we will explain how we may be able to assist, with no obligation.",
      "wa.float.aria": "Message Consultorías Empresariales on WhatsApp",
      "svc1.title": "Business Formation & Registration",
      "svc1.desc": "Step-by-step support with the registrations and formalization requirements relevant to your business, so you understand what needs to be addressed and in what order.",
      "svc1.item1": "Tax Registration with Hacienda",
      "svc1.item2": "Municipal Business License",
      "svc1.item3": "Operating Permit from the Ministry of Health",
      "svc1.item4": "Registration with the CCSS",
      "svc1.item5": "Registration as a Self-Employed Worker",
      "svc1.item6": "Occupational Risk Insurance Policy (INS)",
      "svc1.item7": "FODESAF Procedure",
      "svc1.item8": "SME (PYME) Registration",
      "svc1.item9": "Commercial License Procedures",
      "svc1.item10": "Annual Filing Related to Commercial Licenses",
      "svc1.item11": "Guidance on Obligations Related to Commercial Licenses",
      "svc1.note": "Late or incomplete compliance with commercial license obligations may lead to fines, surcharges, or other administrative consequences, depending on the applicable rules and municipality. We can review your situation and help you identify the steps needed to keep these obligations current.",
      "svc2.title": "Accounting & Tax Services",
      "svc2.desc": "Support in organizing accounting information and addressing the tax obligations applicable to your registered activities.",
      "svc2.item1": "Tax Return Filing",
      "svc2.item2": "Financial Statements",
      "svc2.item3": "Income Certifications (CPA)",
      "svc2.item4": "Registration and Deregistration of Economic Activities",
      "svc2.item5": "Updating Tax Obligations",
      "svc2.item6": "Tax Advisory",
      "svc3.title": "Business Management",
      "svc3.desc": "Administrative support for company formation and the procedures involved in day-to-day business operations.",
      "svc3.item1": "Company Incorporation",
      "svc3.item2": "Legal Standing and Certifications",
      "svc3.item3": "Opening Business Bank Accounts",
      "svc3.item4": "Digital Signature Setup and Guidance on Its Use",
      "svc3.item5": "Electronic Invoicing",
      "svc3.item6": "Updating Business Information",
      "svc4.title": "Public Bidding & Procurement",
      "svc4.desc": "Practical assistance with registration and participation in public procurement processes, including the requirements specific to each opportunity.",
      "svc4.item1": "SICOP Registration",
      "svc4.item2": "Updating Suppliers in SICOP",
      "svc4.item3": "Guidance for Participating in Public Tenders",
      "svc4.item4": "Review of Requirements and Documentation",
      "svc4.item5": "Public Procurement Advisory",
      "svc5.title": "Business Protection",
      "svc5.desc": "Advisory support for registering trademarks and other business assets that contribute to protecting your company’s identity.",
      "svc5.item1": "Trademark Registration",
      "svc5.item2": "Trade Name Registration",
      "svc5.item3": "Trademark Renewal",
      "svc5.item4": "Advisory for the Protection of Business Assets",
      "svc6.title": "Labor & Payroll Management",
      "svc6.desc": "Support with employer obligations and workforce-related administrative processes before the CCSS.",
      "svc6.item1": "Employer Registration with the CCSS",
      "svc6.item2": "Payroll and Labor Reports",
      "svc6.item3": "Employee Enrollment and Removal",
      "svc6.item4": "Advisory on Employer Obligations",
      "svc7.title": "Administrative Regularization & Collections",
      "svc7.desc": "A review of your standing with Hacienda and the CCSS, together with the alternatives that may be available in your circumstances. Debt elimination or any specific outcome is not guaranteed; each case is assessed individually.",
      "svc7.item1": "Debt Limitation Period Review",
      "svc7.item2": "Payment Arrangements",
      "svc7.item3": "Regularization with Hacienda and the CCSS",
      "svc7.item4": "Business Situation Assessments",
      "svc8.title": "Advisory & Business Growth",
      "svc8.desc": "A structured assessment of priorities and administrative needs to help your company define practical next steps with greater clarity.",
      "svc8.item1": "Business Assessment",
      "svc8.item2": "Administrative Planning",
      "svc8.item3": "Advisory for Entrepreneurs",
      "svc8.item4": "Guidance Through Growth Processes",
      "svc8.item5": "Guidance on Access to Financing"
    }
  };

  function getLang() {
    try {
      var v = window.localStorage.getItem(STORAGE_KEY);
      return (v === 'es' || v === 'en') ? v : 'es';
    } catch (e) {
      return 'es';
    }
  }

  function setLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* almacenamiento no disponible */ }
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.es;

    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'es-CR');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-wa]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-wa');
      if (dict[key] !== undefined) el.setAttribute('data-whatsapp-message', dict[key]);
    });

    if (dict['meta.title']) document.title = dict['meta.title'];

    document.querySelectorAll('.lang-switch-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function wireSwitch() {
    document.querySelectorAll('.lang-switch-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        setLang(lang);
        applyLang(lang);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    wireSwitch();
    applyLang(getLang());
  });
})();
