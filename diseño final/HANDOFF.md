# Handoff — Rediseño consultoriacr.com

Documento de implementación para migrar el rediseño al repo actual (`FabricioTablada/consultorias.com`). Escrito para Claude Code / cualquier desarrollador que continúe la implementación.

---

## 1. Alcance

- Se rediseña `index.html` (landing one-page) manteniendo **todo el contenido original** (copy, secciones, servicios, FAQ, contacto).
- `servicios.html`, `nosotros.html`, `contacto.html` siguen el mismo sistema — se aplican los mismos tokens y componentes.
- Se conserva la arquitectura: HTML + CSS + JS vanilla, sin build step, listo para XAMPP / Netlify.

**Fuera de alcance (no tocar sin decisión del cliente):**
- Números / cifras / testimonios inventados
- Nuevos servicios o cambio de precios
- Backend del formulario (queda como estaba: validación en cliente)

---

## 2. Sistema de diseño

### 2.1 Tipografía
```
--font-display : 'Fraunces', 'Times New Roman', serif;   /* titulares editoriales */
--font-body    : 'Manrope', system-ui, sans-serif;       /* cuerpo, UI, botones */
```
Cargar en `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&display=swap" rel="stylesheet">
```
**Regla:** Fraunces solo para H1/H2/H3 y citas destacadas. Todo lo demás en Manrope. Los `<em>` dentro de titulares van en **cursiva Fraunces color gold-700**.

### 2.2 Paleta (extendida desde la actual)
Se **mantienen** los tokens navy/gold del archivo `css/styles.css` existente. Se **añaden**:
```
--gold-50 : #FBF5E3;   /* wash muy claro para superficies destacadas */
--navy-975: #050D18;   /* extremo oscuro para gradientes */
--wa      : #25D366;   /* verde WhatsApp, uso puntual */
```

### 2.3 Tokens espaciales / radios
- Radios reales usados: `5px` (botones sobrios), `6px` (botones primarios), `10–14px` (tarjetas, contenedores).
- Section padding: `clamp(72px, 10vw, 128px)` vertical. Container max `1280px`.
- Grid gap estándar entre cards: `20–24px`.

### 2.4 Sombras
```
--shadow-card  : 0 20px 40px -20px rgba(11,31,51,0.15);
--shadow-cta   : 0 10px 30px -12px rgba(11,31,51,0.35);
--shadow-gold  : 0 20px 50px -20px rgba(216,181,102,0.6);
```

---

## 3. Cambios de estructura vs el `index.html` actual

| Bloque | Estado | Nota |
|---|---|---|
| Header | Rediseñar | Logo + nav (5 items) + lang-switch + CTA compacto "Consultar" + hamburguesa. Se **elimina** el toggle de tema oscuro (fuera de alcance). |
| Hero | Rediseñar | H1 en Fraunces, **un solo CTA primario** navy, link secundario. `hero-facts` reemplaza `hero-microtrust`. |
| Trust strip | **Eliminar** | Sus 4 principios se consolidan en la nueva sección "Principios". |
| Principios (nuevo) | Añadir | 4 cards con hover accent, numeradas 01–04. |
| Marquee band (nuevo) | Añadir | Loop CSS de los valores; separadores dorados; sobre navy. |
| Servicios | Rediseñar | Grid 6-col con **featured** 2×2 en navy; chips de pilar; 7 cards restantes 2-col. |
| Cómo funciona | Rediseñar | Fondo navy con orbes rotando; conector con luz recorriendo. Números en Fraunces con pulso concéntrico. |
| Por qué elegirnos | Simplificar | Split con emblema orbital rotando + lista de 5 con hover translateX. |
| Nosotros | Rediseñar | Split con quote card navy + orbit ring. Mantiene el copy exacto. |
| CTA banner | Mantener | Refinamiento visual: anillos concéntricos, uno rotando dashed. |
| FAQ | Mantener | Accordion; primer item abierto por defecto. |
| Contacto | Simplificar | 3 campos + chips opcionales; **eliminar** el `<select>` de 9 opciones y el checkbox de política (mover al footer). WhatsApp como CTA verde primario dentro del bloque info navy. |
| Footer | Mantener | Estructura idéntica; solo refinamiento tipográfico. |
| WhatsApp float | Mantener | Añadir label "Consultar" en desktop, círculo puro en mobile. |

---

## 4. Interacciones / motion

Todo hover/animación cumple `prefers-reduced-motion: reduce`.

- **Hero:** 3 SVG rings rotando (60s / 30s reverse / 18s). 3 orbit-nodes con etiquetas de servicio en órbita (24/30/36s). Badge central estático.
- **Marquee:** loop lineal de 40s. Contenido duplicado para continuidad.
- **Proceso:** anillo pulse concéntrico por paso (delay escalonado 0.6s). Track superior con gradient sliding (4s).
- **Servicios:** hover eleva 4px, muestra sombra + gold border.
- **CTA primario:** shine sweep en hover (transform translateX de un gradient interno).
- **Header:** clase `.scrolled` cuando `scrollY > 20`; fondo cream/96 con border-bottom y sombra sutil.

---

## 5. Migración concreta desde el CSS actual

En `css/styles.css`:

**Añadir en `:root`:**
```css
--font-display: 'Fraunces', 'Times New Roman', serif;
--gold-50: #FBF5E3;
--navy-975: #050D18;
--wa: #25D366;
```

**Modificar reglas de titulares:**
```css
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: 500; }
h1 em, h2 em, h3 em { font-style: italic; font-weight: 400; color: var(--gold-700); }
```

**Reemplazar el bloque `.btn-primary`** con el nuevo `.cta-primary` navy (ver `Rediseño.dc.html`, sección "Primary CTA"). Mantener el `.btn` como base para casos secundarios.

**Eliminar por completo** las secciones CSS 21, 22, 23 al final del archivo (fixes acumulados de "device-entry", modo oscuro, ajustes móvil V2). Reemplazar por el nuevo bloque responsive del rediseño (mobile-first correcto, sin selector de experiencia).

**HTML — cambios mínimos por sección:**
1. Envolver eyebrows con el nuevo pattern: `<span class="eyebrow"><!-- text --></span>` (dorado con línea prefix).
2. Cambiar `.hero-microtrust` (checks) por `.hero-facts` con 3 items: Atención · Cobertura · Horario.
3. Eliminar el `<section class="trust-strip">`.
4. Insertar `<div class="marquee-band">…</div>` justo después del hero.
5. Insertar la nueva sección `.principios` antes de `.servicios`.
6. En `.services-grid`, marcar la primera tarjeta con `class="service-card featured"` y añadir el span 2×2 (grid-column/row).
7. En `#contacto`, sustituir el `<form>` original por el simplificado (nombre, email, chips opcionales, mensaje).

---

## 6. Accesibilidad — no regresa nada de lo actual

- Skip link, `aria-*`, foco visible con `outline: 2.5px solid var(--gold-600)` — conservar.
- Contraste AA verificado: navy-900 sobre cream, graphite sobre paper, gold-800 (no gold-700) para texto pequeño sobre cream.
- Cada CTA con `aria-label` cuando el icono aporta significado.
- Reducir motion respetado en todos los loops (spin, marquee, orbit, pulse).

---

## 7. Archivos entregados en este proyecto

| Archivo | Descripción |
|---|---|
| `Index.dc.html` | Portada / índice de navegación |
| `Diagnostico.dc.html` | 5 problemas UX anotados sobre mocks de secciones |
| `Rediseño.dc.html` | Landing completa rediseñada (**referencia principal**) |
| `Antes-Despues.dc.html` | Deck 6 slides split-view para revisión con stakeholders |
| `HANDOFF.md` | Este documento |
| `assets/logo/` | Logotipos originales copiados sin modificar |

Los `.dc.html` incluyen todos los estilos inline y son autocontenidos — se pueden copiar los bloques de estilo directamente al `styles.css` de producción.

---

## 8. Checklist para portar a producción

- [ ] Añadir `Fraunces` a la línea de Google Fonts en las 4 páginas HTML
- [ ] Actualizar `css/styles.css` con los nuevos tokens + reglas de tipografía
- [ ] Reemplazar el HTML del hero, principios (nuevo), marquee (nuevo), servicios, proceso, contacto
- [ ] Eliminar `trust-strip` del HTML y sus estilos del CSS
- [ ] Verificar `hero-microtrust` → `hero-facts` en `js/i18n.js` (claves de traducción)
- [ ] Actualizar `js/main.js` para el nuevo chip-group del formulario (opcional, valor pasa como `data-consulta`)
- [ ] Probar en Lighthouse: mantener >90 en Performance, Accessibility, Best Practices, SEO
- [ ] Verificar responsive en 320 / 375 / 768 / 1024 / 1440 / 1920
- [ ] Test de reduced-motion (macOS: System Settings → Accessibility → Reduce motion)

---

## 9. Notas finales

- El logotipo se mantiene tal cual — el sistema navy + gold del rediseño ya se deriva de él.
- No se inventan testimonios, cifras, ni logos de clientes. Cuando se pueda mostrar prueba social real, hay slots pensados en la sección "Nosotros" (n-quote reemplazable) y en el hero (facts objetivos).
- El botón "Consultar" del header apunta a `#contacto` por consistencia con el resto de la página; cuando el número de WhatsApp esté configurado en `SITE_CONFIG.BUSINESS_WHATSAPP`, el `js/main.js` interceptará todos los links `[data-whatsapp-link]` como hoy — no cambia esa lógica.
