# Sitio web — Consultorías Empresariales

Sitio institucional en **HTML5 + CSS3 + JavaScript Vanilla**, sin frameworks ni pasos de build. Diseñado para presentar la empresa, generar confianza y captar contactos por WhatsApp/formulario — no es una tienda en línea ni procesa pagos.

## 1. Cómo ejecutarlo en XAMPP

1. Copie toda esta carpeta a `C:\xampp\htdocs\consultorias-empresariales\` (debe quedar `C:\xampp\htdocs\consultorias-empresariales\index.html`, no un subnivel adicional).
2. Abra el **Panel de Control de XAMPP** y encienda el módulo **Apache**.
3. Visite `http://localhost/consultorias-empresariales/` en el navegador.
4. No se requiere base de datos ni PHP: el sitio es 100% estático.

Para publicarlo luego en **Netlify**, basta con arrastrar esta misma carpeta (o conectarla por Git) — no necesita ninguna configuración de build ni variables de entorno.

## 2. Estructura de archivos

```
consultorias-empresariales/
├── index.html          → Página principal (one-page con todas las secciones de conversión)
├── servicios.html      → Detalle ampliado de cada servicio
├── nosotros.html       → Propósito, valores y enfoque de trabajo
├── contacto.html       → Formulario completo + canales de contacto
├── css/styles.css      → Sistema de diseño completo (tokens, componentes, responsive)
├── js/main.js          → Config editable, menú, acordeón FAQ, validación de formulario, etc.
├── assets/logo/        → Logotipo oficial (sin modificar) + recortes usados para favicons
├── assets/img/         → Favicons, apple-touch-icon, imagen de respaldo para redes sociales
├── assets/icons/       → (vacío a propósito — los íconos son SVG inline, ver README.txt ahí dentro)
├── robots.txt
└── sitemap.xml
```

## 3. Por qué esta arquitectura (one-page + páginas internas)

Se combinaron dos enfoques a propósito:

- **`index.html` es una página completa de conversión** (hero, servicios, cómo funciona, por qué elegirnos, nosotros, CTA, FAQ y formulario), pensada para tráfico de anuncios o redes sociales que debe encontrar todo en un solo scroll, sin fricción.
- **`servicios.html`, `nosotros.html` y `contacto.html` existen además como páginas independientes**, con contenido más profundo (no son resúmenes vacíos), para quienes llegan por buscadores o quieren compartir un enlace directo a un tema específico.

En la navegación, "Cómo funciona" y "Preguntas frecuentes" siempre apuntan a `index.html#proceso` / `index.html#faq`, porque esas dos secciones solo existen ahí.

## 4. Placeholders pendientes de reemplazar

Nada fue inventado (ni teléfono, ni dirección, ni cifras, ni testimonios). Antes de publicar el sitio en producción, reemplace lo siguiente:

| Dato | Dónde editarlo |
|---|---|
| **Número de WhatsApp real** | `js/main.js` → constante `SITE_CONFIG.BUSINESS_WHATSAPP` (formato internacional sin signos, ej. `"50688887777"`) |
| **Instagram y Facebook** | `js/main.js` → `SITE_CONFIG.INSTAGRAM_URL` y `SITE_CONFIG.FACEBOOK_URL` |
| **Correo electrónico** | Actualmente se muestra "Próximamente" en `index.html` y `contacto.html` (buscar comentario `<!-- PLACEHOLDER: [CORREO] -->`) |
| **Horario de atención** | Igual que el correo, buscar `<!-- PLACEHOLDER: [HORARIO] -->` |
| **Dirección física / mapa** | `contacto.html`, bloque `.map-placeholder`, actualmente honesto sobre que aún no hay dirección exacta |
| **Dominio real** | Reemplazar `https://[DOMINIO]/` en: `<link rel="canonical">`, meta Open Graph/Twitter de las 4 páginas, `sitemap.xml` y `robots.txt` |
| **Página de política de privacidad y términos de uso** | Los enlaces del footer y del checkbox del formulario apuntan a `href="#"` como preparación; cree esas páginas y actualice los enlaces |
| **Imagen para redes sociales (Open Graph)** | `assets/img/og-image-fallback.png` es un sustituto cuadrado generado del logo; lo ideal es una imagen horizontal de 1200×630px diseñada para ese fin |
| **Fotografías reales** | El sitio no usa fotos de stock genéricas; si se desean agregar fotos reales del equipo/oficina, hay espacio previsto en las secciones "Nosotros" |

Mientras estos datos no se completen, el sitio los muestra de forma elegante y transparente (nunca con corchetes feos ni datos inventados).

## 5. Sobre el formulario de contacto

La validación es **100% en el navegador** (campos requeridos, formato de correo, checkbox de privacidad). Esta primera versión **no envía los datos a ningún servidor** — se lo indica claramente al visitante antes y después de intentar enviar, y se le ofrece continuar la conversación por WhatsApp. Cuando exista un backend o servicio de envío de correo real, se debe conectar el `submit` del formulario en `js/main.js` (función `initContactForm`).

## 6. Accesibilidad y rendimiento

- Skip link, foco visible, `aria-*` en menú/acordeón/formulario, y soporte de `prefers-reduced-motion`.
- Contraste de color verificado (WCAG AA) en todos los textos.
- Sin imágenes externas rotas ni dependencias de CDN además de Google Fonts (con familias de respaldo del sistema si no cargan).
- Todos los íconos son SVG inline (sin archivos sueltos ni CDN de íconos) para máximo rendimiento.

## 7. Logotipo

El logotipo oficial (`assets/logo/logo-consultorias-empresariales.png`) se usó tal cual fue entregado, sin rediseñarlo. Todo el sistema de color (navy + dorado) y el motivo del "arco dorado" que se repite como firma visual del sitio fueron derivados directamente del logo.
