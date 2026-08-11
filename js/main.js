/* ==========================================================================
   CONSULTORÍAS EMPRESARIALES — main.js
   JavaScript Vanilla. Sin dependencias externas, sin build step.
   Módulos:
     1. Configuración editable (WhatsApp, redes sociales)
     2. Encabezado con estado de scroll
     3. Menú móvil accesible
     4. Acordeón de preguntas frecuentes
     5. Botón flotante de WhatsApp
     6. Validación de formulario de contacto (front-end únicamente)
     7. Año dinámico en el footer
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CONFIGURACIÓN EDITABLE
     Sustituya estos valores por los datos reales de la empresa.
     ------------------------------------------------------------------------ */
  const SITE_CONFIG = {
    WHATSAPP_CONTACTS: [
      { name: 'Flor Damaris Espinoza', number: '50683268728' },
      { name: 'Nathalia Valerin', number: '50660090010' }
    ],
    WHATSAPP_DEFAULT_MESSAGE: 'Hola, deseo recibir información sobre sus servicios.',
    INSTAGRAM_URL: 'https://instagram.com/[INSTAGRAM]',
    FACEBOOK_URL: 'https://facebook.com/[FACEBOOK]',
  };

  // Se expone para que otras páginas/scripts o integraciones futuras
  // (por ejemplo, Meta Pixel) puedan reutilizar la misma configuración.
  window.SITE_CONFIG = SITE_CONFIG;

  /* ------------------------------------------------------------------------
     Utilidad: arma un enlace de WhatsApp con el mensaje codificado.
     ------------------------------------------------------------------------ */
  function buildWhatsAppLink(number, customMessage) {
    const base = 'https://wa.me/' + number;
    const message = encodeURIComponent(customMessage || SITE_CONFIG.WHATSAPP_DEFAULT_MESSAGE);
    return base + '?text=' + message;
  }

  function getCurrentLanguage() {
    try {
      return localStorage.getItem('siteLang') || localStorage.getItem('language') ||
        document.documentElement.lang || 'es';
    } catch (e) {
      return document.documentElement.lang || 'es';
    }
  }

  function injectWhatsAppChooserStyles() {
    if (document.getElementById('wa-chooser-styles')) return;
    const style = document.createElement('style');
    style.id = 'wa-chooser-styles';
    style.textContent = `
      .wa-chooser[hidden]{display:none!important}
      .wa-chooser{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px}
      .wa-chooser__backdrop{position:absolute;inset:0;background:rgba(5,20,36,.68);backdrop-filter:blur(5px)}
      .wa-chooser__dialog{position:relative;width:min(100%,480px);background:#fff;border:1px solid rgba(201,154,55,.28);border-radius:22px;padding:28px;box-shadow:0 24px 70px rgba(5,20,36,.28)}
      .wa-chooser__close{position:absolute;top:14px;right:14px;width:38px;height:38px;border:0;border-radius:50%;background:#f4f1ea;color:#081d34;font-size:22px;line-height:1;cursor:pointer}
      .wa-chooser__eyebrow{margin:0 44px 7px 0;color:#9b6d18;font-size:.75rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
      .wa-chooser__title{margin:0;color:#081d34;font-size:clamp(1.35rem,4vw,1.8rem);line-height:1.15}
      .wa-chooser__text{margin:10px 0 20px;color:#526171;line-height:1.55}
      .wa-chooser__options{display:grid;gap:11px}
      .wa-chooser__option{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;padding:16px 17px;border:1px solid #dde3e8;border-radius:15px;background:#fff;color:#081d34;text-align:left;cursor:pointer;transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
      .wa-chooser__option:hover{transform:translateY(-1px);border-color:#c99a37;box-shadow:0 8px 22px rgba(8,29,52,.08)}
      .wa-chooser__name{display:block;font-weight:800}
      .wa-chooser__meta{display:block;margin-top:3px;color:#6b7785;font-size:.86rem}
      .wa-chooser__arrow{color:#9b6d18;font-size:1.2rem}
      .wa-chooser__option:focus-visible,.wa-chooser__close:focus-visible{outline:3px solid rgba(201,154,55,.55);outline-offset:2px}
      @media(max-width:520px){.wa-chooser{padding:14px}.wa-chooser__dialog{padding:24px 18px 18px;border-radius:19px}}

      /* Modo oscuro — mismo componente, superficies oscuras y dorado como acento */
      html[data-theme="dark"] .wa-chooser__backdrop{background:rgba(2,8,14,.75)}
      html[data-theme="dark"] .wa-chooser__dialog{background:#16232F;border-color:rgba(216,181,102,.22);box-shadow:0 24px 70px rgba(0,0,0,.55)}
      html[data-theme="dark"] .wa-chooser__close{background:#101B27;color:#F5F3EE}
      html[data-theme="dark"] .wa-chooser__eyebrow{color:#E3C583}
      html[data-theme="dark"] .wa-chooser__title{color:#F5F3EE}
      html[data-theme="dark"] .wa-chooser__text{color:#93A2B0}
      html[data-theme="dark"] .wa-chooser__option{background:#101B27;border-color:rgba(216,181,102,.18);color:#F5F3EE}
      html[data-theme="dark"] .wa-chooser__option:hover{border-color:#C79A3B;box-shadow:0 8px 22px rgba(0,0,0,.4)}
      html[data-theme="dark"] .wa-chooser__meta{color:#93A2B0}
      html[data-theme="dark"] .wa-chooser__arrow{color:#E3C583}
    `;
    document.head.appendChild(style);
  }

  function createWhatsAppChooser() {
    if (document.getElementById('wa-chooser')) return document.getElementById('wa-chooser');
    injectWhatsAppChooserStyles();

    const chooser = document.createElement('div');
    chooser.id = 'wa-chooser';
    chooser.className = 'wa-chooser';
    chooser.hidden = true;
    chooser.innerHTML = `
      <div class="wa-chooser__backdrop" data-wa-close></div>
      <section class="wa-chooser__dialog" role="dialog" aria-modal="true" aria-labelledby="wa-chooser-title">
        <button class="wa-chooser__close" type="button" data-wa-close aria-label="Cerrar">×</button>
        <p class="wa-chooser__eyebrow" data-wa-eyebrow>Atención personalizada</p>
        <h2 class="wa-chooser__title" id="wa-chooser-title">¿Con quién desea comunicarse?</h2>
        <p class="wa-chooser__text" data-wa-text>Seleccione una persona para continuar por WhatsApp.</p>
        <div class="wa-chooser__options">
          ${SITE_CONFIG.WHATSAPP_CONTACTS.map(function (contact, index) {
            return `<button class="wa-chooser__option" type="button" data-wa-contact="${index}">
              <span><span class="wa-chooser__name">${contact.name}</span><span class="wa-chooser__meta">Atención por WhatsApp</span></span>
              <span class="wa-chooser__arrow" aria-hidden="true">→</span>
            </button>`;
          }).join('')}
        </div>
      </section>
    `;
    document.body.appendChild(chooser);
    return chooser;
  }

  function wireWhatsAppLinks() {
    const chooser = createWhatsAppChooser();
    const links = document.querySelectorAll('[data-whatsapp-link]');
    let activeMessage = '';
    let lastTrigger = null;

    function localizeChooser() {
      const isEn = getCurrentLanguage().toLowerCase().startsWith('en');
      chooser.querySelector('[data-wa-eyebrow]').textContent = isEn ? 'Personalized assistance' : 'Atención personalizada';
      chooser.querySelector('#wa-chooser-title').textContent = isEn ? 'Who would you like to contact?' : '¿Con quién desea comunicarse?';
      chooser.querySelector('[data-wa-text]').textContent = isEn ? 'Select a person to continue on WhatsApp.' : 'Seleccione una persona para continuar por WhatsApp.';
      chooser.querySelectorAll('.wa-chooser__meta').forEach(function (el) {
        el.textContent = isEn ? 'Contact via WhatsApp' : 'Atención por WhatsApp';
      });
      chooser.querySelector('.wa-chooser__close').setAttribute('aria-label', isEn ? 'Close' : 'Cerrar');
    }

    function closeChooser() {
      chooser.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    function openChooser(trigger, message) {
      lastTrigger = trigger;
      activeMessage = message || SITE_CONFIG.WHATSAPP_DEFAULT_MESSAGE;
      localizeChooser();
      chooser.hidden = false;
      document.body.style.overflow = 'hidden';
      chooser.querySelector('.wa-chooser__close').focus();
    }

    links.forEach(function (link) {
      link.setAttribute('href', '#');
      link.addEventListener('click', function (e) {
        e.preventDefault();
        openChooser(link, link.getAttribute('data-whatsapp-message'));
      });
    });

    chooser.querySelectorAll('[data-wa-contact]').forEach(function (button) {
      button.addEventListener('click', function () {
        const contact = SITE_CONFIG.WHATSAPP_CONTACTS[Number(button.getAttribute('data-wa-contact'))];
        window.open(buildWhatsAppLink(contact.number, activeMessage), '_blank', 'noopener');
        closeChooser();
      });
    });

    chooser.querySelectorAll('[data-wa-close]').forEach(function (el) {
      el.addEventListener('click', closeChooser);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !chooser.hidden) closeChooser();
    });

    const igLinks = document.querySelectorAll('[data-instagram-link]');
    if (SITE_CONFIG.INSTAGRAM_URL.indexOf('[') === -1) {
      igLinks.forEach(function (link) { link.setAttribute('href', SITE_CONFIG.INSTAGRAM_URL); });
    }

    const fbLinks = document.querySelectorAll('[data-facebook-link]');
    if (SITE_CONFIG.FACEBOOK_URL.indexOf('[') === -1) {
      fbLinks.forEach(function (link) { link.setAttribute('href', SITE_CONFIG.FACEBOOK_URL); });
    }
  }

  function updateVirtualLocationText() {
    const isEn = getCurrentLanguage().toLowerCase().startsWith('en');
    document.querySelectorAll('li').forEach(function (el) {
      const value = el.textContent.trim();
      if (value === 'Ubicación: Costa Rica' || value === 'Location: Costa Rica' ||
          value === 'Atención virtual · Costa Rica' || value === 'Virtual service · Costa Rica') {
        el.textContent = isEn ? 'Virtual service · Costa Rica' : 'Atención virtual · Costa Rica';
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. ENCABEZADO — cambia sutilmente al hacer scroll
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const THRESHOLD = 12;
    let ticking = false;

    function update() {
      if (window.scrollY > THRESHOLD) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
      ticking = false;
    }

    update();

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3. MENÚ MÓVIL ACCESIBLE
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú de navegación');
      nav.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    function openMenu() {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Cerrar menú de navegación');
      nav.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    toggle.addEventListener('click', function () {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu() : openMenu();
    });

    // Cierra el menú al elegir un enlace (navegación por anclas o páginas).
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Cierra el menú con la tecla Escape.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });

    // Si la ventana crece hasta el punto donde el menú de escritorio ya
    // tiene espacio (ver el mismo valor en css/styles.css, sección 7),
    // aseguramos que el menú móvil quede cerrado.
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1180) closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     4. ACORDEÓN DE PREGUNTAS FRECUENTES (accesible)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      const button = item.querySelector('.faq-question');
      const panel = item.querySelector('.faq-answer');
      if (!button || !panel) return;

      button.addEventListener('click', function () {
        const isOpen = button.getAttribute('aria-expanded') === 'true';

        // Comportamiento tipo acordeón: cierra los demás.
        items.forEach(function (other) {
          if (other === item) return;
          const otherButton = other.querySelector('.faq-question');
          const otherPanel = other.querySelector('.faq-answer');
          if (!otherButton || !otherPanel) return;
          otherButton.setAttribute('aria-expanded', 'false');
          otherPanel.style.maxHeight = null;
        });

        if (isOpen) {
          button.setAttribute('aria-expanded', 'false');
          panel.style.maxHeight = null;
        } else {
          button.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });

    // Recalcula la altura del panel abierto si la ventana cambia de tamaño
    // (por ejemplo, al rotar el dispositivo), para evitar contenido cortado.
    window.addEventListener('resize', function () {
      const openPanel = document.querySelector('.faq-question[aria-expanded="true"]');
      if (!openPanel) return;
      const panel = openPanel.closest('.faq-item').querySelector('.faq-answer');
      if (panel) panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  }

  /* ------------------------------------------------------------------------
     5. BOTÓN FLOTANTE DE WHATSAPP
     (el enlace ya se resuelve en wireWhatsAppLinks; aquí solo se controla
     su aparición diferida para no competir con el primer pintado de la página)
     ------------------------------------------------------------------------ */
  function initWhatsAppFloat() {
    const floatBtn = document.querySelector('.whatsapp-float');
    if (!floatBtn) return;
    floatBtn.setAttribute('aria-label', 'Escribir por WhatsApp a Consultorías Empresariales');
  }

  /* ------------------------------------------------------------------------
     6. VALIDACIÓN Y ENVÍO DEL FORMULARIO DE CONTACTO
     Validación en el navegador + envío real a Netlify Forms (data-netlify
     en el <form>). Los mensajes respetan el idioma actual (ES/EN).
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const successBox = document.querySelector('.form-success');
    const submitButton = form.querySelector('button[type="submit"]');

    function isEn() { return getCurrentLanguage().toLowerCase().startsWith('en'); }

    const MSG = {
      privacy: { es: 'Debe aceptar la política de privacidad para continuar.', en: 'You must accept the privacy policy to continue.' },
      required: { es: 'Este campo es obligatorio.', en: 'This field is required.' },
      email: { es: 'Ingrese un correo electrónico válido.', en: 'Please enter a valid email address.' },
      sending: { es: 'Enviando...', en: 'Sending...' },
      successHeading: { es: 'Consulta enviada correctamente', en: 'Inquiry Sent Successfully' },
      successText: { es: 'Gracias por escribirnos. Hemos recibido su consulta y le responderemos al correo indicado lo antes posible.', en: 'Thank you for reaching out. We\u2019ve received your inquiry and will reply to the email address you provided as soon as possible.' },
      closeAria: { es: 'Cerrar confirmación', en: 'Close confirmation' },
      sendError: { es: 'No se pudo enviar la consulta en este momento. Inténtelo nuevamente o contáctenos por WhatsApp.', en: 'We could not send your inquiry right now. Please try again or contact us on WhatsApp.' }
    };
    function t(key) { return isEn() ? MSG[key].en : MSG[key].es; }

    function setError(field, message) {
      const wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.add('has-error');
      const errorEl = wrap.querySelector('.field-error');
      if (errorEl) errorEl.textContent = message;
    }

    function clearError(field) {
      const wrap = field.closest('.field');
      if (wrap) wrap.classList.remove('has-error');
    }

    function isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validateField(field) {
      if (field.type === 'hidden' || field.name === 'bot-field') return true;

      if (field.type === 'checkbox') {
        if (field.hasAttribute('required') && !field.checked) {
          setError(field, t('privacy'));
          return false;
        }
        clearError(field);
        return true;
      }

      if (!field.hasAttribute('required') && field.value.trim() === '') {
        clearError(field);
        return true;
      }

      if (field.hasAttribute('required') && field.value.trim() === '') {
        setError(field, t('required'));
        return false;
      }

      if (field.type === 'email' && !isValidEmail(field.value.trim())) {
        setError(field, t('email'));
        return false;
      }

      clearError(field);
      return true;
    }

    const fields = form.querySelectorAll('input, textarea, select');

    fields.forEach(function (field) {
      if (field.type !== 'hidden' && field.name !== 'bot-field') {
        field.addEventListener('blur', function () {
          validateField(field);
        });
      }
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      let isFormValid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) isFormValid = false;
      });

      if (!isFormValid) {
        const firstError = form.querySelector('.has-error input, .has-error textarea, .has-error select');
        if (firstError) firstError.focus();
        return;
      }

      const originalText = submitButton ? submitButton.textContent : '';
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = t('sending');
      }

      try {
        const formData = new FormData(form);
        const encoded = new URLSearchParams();
        formData.forEach(function (value, key) {
          encoded.append(key, value);
        });

        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encoded.toString()
        });

        if (!response.ok) throw new Error('Error HTTP ' + response.status);

        form.reset();
        form.classList.add('is-hidden');

        if (successBox) {
          const heading = successBox.querySelector('h3');
          const text = successBox.querySelector('p');
          if (heading) heading.textContent = t('successHeading');
          if (text) text.textContent = t('successText');
          successBox.classList.add('is-visible');
          successBox.setAttribute('tabindex', '-1');

          let closeButton = successBox.querySelector('.form-success-close');
          if (!closeButton) {
            closeButton = document.createElement('button');
            closeButton.type = 'button';
            closeButton.className = 'form-success-close';
            closeButton.setAttribute('aria-label', t('closeAria'));
            closeButton.innerHTML = '&times;';
            closeButton.style.cssText = 'position:absolute;top:18px;right:18px;width:44px;height:44px;border:1px solid rgba(13,39,64,.18);border-radius:50%;background:#fff;color:#0d2740;font-size:30px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:5;box-shadow:0 4px 14px rgba(0,0,0,.06);';
            successBox.style.position = 'relative';
            successBox.appendChild(closeButton);

            closeButton.addEventListener('click', function () {
              successBox.classList.remove('is-visible');
              successBox.removeAttribute('tabindex');
              form.classList.remove('is-hidden');
              form.reset();
              const firstField = form.querySelector('input:not([type="hidden"]), textarea, select');
              if (firstField) firstField.focus();
              form.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          } else {
            closeButton.setAttribute('aria-label', t('closeAria'));
          }

          successBox.focus();
        }
      } catch (error) {
        console.error('Error al enviar el formulario:', error);
        alert(t('sendError'));
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalText;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     6.b MODO OSCURO
     Aplica/alterna data-theme="dark" en <html>, guarda la preferencia en
     localStorage y respeta prefers-color-scheme en la primera visita.
     (El "flash" inicial ya se evita con el script en el <head> de index.html;
     aquí solo se sincroniza el botón y se cablea el clic.)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const THEME_KEY = 'ce_theme';

    function isEnglish() {
      return (document.documentElement.lang || '').toLowerCase().startsWith('en');
    }

    function currentTheme() {
      return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function syncToggle() {
      const dark = currentTheme() === 'dark';
      toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
      const label = dark
        ? (isEnglish() ? 'Switch to light mode' : 'Activar modo claro')
        : (isEnglish() ? 'Switch to dark mode' : 'Activar modo oscuro');
      toggle.setAttribute('aria-label', label);
    }

    function applyTheme(theme, persist) {
      if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      if (persist) {
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* almacenamiento no disponible */ }
      }
      syncToggle();
    }

    toggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });

    // Si el idioma cambia (selector ES/EN), el aria-label se mantiene coherente.
    const langObserver = new MutationObserver(syncToggle);
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    syncToggle();
  }

  /* ------------------------------------------------------------------------
     7. RESPALDO DEL LOGOTIPO
     Si por alguna razón la imagen del logo no carga (ruta incorrecta,
     archivo aún no copiado, etc.), se sustituye por un texto de marca
     elegante en lugar de mostrar un ícono de imagen rota.
     ------------------------------------------------------------------------ */
  function initLogoFallback() {
    const logos = document.querySelectorAll('.brand img, .footer-brand img');
    logos.forEach(function (img) {
      img.addEventListener('error', function () {
        const fallback = document.createElement('span');
        fallback.className = 'brand-fallback';
        fallback.innerHTML = '<span class="l1">CONSULTORÍAS</span><span class="l2">EMPRESARIALES</span>';
        img.replaceWith(fallback);
      }, { once: true });
    });
  }

  /* ------------------------------------------------------------------------
     8. AÑO DINÁMICO EN EL FOOTER
     ------------------------------------------------------------------------ */
  function initDynamicYear() {
    const yearEls = document.querySelectorAll('[data-current-year]');
    const year = String(new Date().getFullYear());
    yearEls.forEach(function (el) { el.textContent = year; });
  }

  /* ------------------------------------------------------------------------
     9. SELECTOR INICIAL DE EXPERIENCIA
     Permite elegir Teléfono o Computadora cada vez que se abre o recarga
     una página. La elección afina la experiencia sin sustituir el responsive real.
     Incluye además un selector de idioma (Español/English) que reutiliza el
     sistema ES/EN existente (botones reales .lang-switch-btn / i18n.js):
     no crea un segundo sistema de traducción, solo dispara un click sobre
     el botón real correspondiente y reordena los textos propios de esta
     pantalla (que no forman parte del diccionario general del sitio).
     ------------------------------------------------------------------------ */
  

  /* ------------------------------------------------------------------------
     Inicialización
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {

    wireWhatsAppLinks();
    updateVirtualLocationText();

    // Mantiene la ubicación virtual coherente si el sistema ES/EN cambia textos.
    const locationObserver = new MutationObserver(function () {
      updateVirtualLocationText();
    });
    locationObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    initHeaderScroll();
    initMobileMenu();
    initFaqAccordion();
    initWhatsAppFloat();
    initContactForm();
    initThemeToggle();
    initLogoFallback();
    initDynamicYear();
  });


  /* ------------------------------------------------------------------------
     LOGOTIPO RESPONSIVE Y SEGÚN TEMA
     Un solo controlador para PC y móvil. No modifica el layout.
     ------------------------------------------------------------------------ */
  function initResponsiveThemeLogos() {
    const LIGHT_LOGO = 'assets/logo/logo-consultorias-empresariales.png';
    const DARK_LOGO  = 'assets/logo/logo-consultorias-empresariales-dark.png';

    function currentThemeIsDark() {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    }

    function updateLogos() {
      const src = currentThemeIsDark() ? DARK_LOGO : LIGHT_LOGO;
      document.querySelectorAll('.brand img, img[data-theme-logo]').forEach(function (img) {
        if (img.getAttribute('src') !== src) img.setAttribute('src', src);
        img.removeAttribute('srcset');
        img.style.filter = 'none';
        img.style.opacity = '1';
      });
    }

    updateLogos();

    const observer = new MutationObserver(function (mutations) {
      if (mutations.some(function (m) {
        return m.type === 'attributes' && m.attributeName === 'data-theme';
      })) updateLogos();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    window.addEventListener('pageshow', updateLogos);
    window.addEventListener('resize', updateLogos, { passive: true });
    document.addEventListener('ce:themechange', updateLogos);
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResponsiveThemeLogos, { once: true });
  } else {
    initResponsiveThemeLogos();
  }

})();


