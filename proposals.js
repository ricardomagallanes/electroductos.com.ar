/* ==========================================================================
   ELECTRODUCTOS DE ARGENTINA S.A. — 20 PLANTILLAS INTERNACIONALES ALTO CONTRASTE
   Conserva 12 (Acordeón Ejecutivo) y 14 (Cristal Ártico Moderno) intactas.
   Las otras 18 reconstruidas con contraste impecable, sin texto sobre fotos
   e inspiradas en referentes globales de energía e ingeniería.
   Cambios 100% locales.
   ========================================================================== */
(function () {
  const PDF_URL = 'assets/catalogo/catalogo-electroductos.pdf';
  const PDF_NAME = 'Catalogo-Electroductos-de-Argentina.pdf';
  const WA_URL = 'https://wa.me/5493516336043?text=Hola,%20me%20comunico%20desde%20el%20sitio%20web%20de%20Electroductos%20de%20Argentina.%20Quisiera%20recibir%20asesoramiento%20t%C3%A9cnico.';

  const IMG = {
    mtSunset: 'assets/hero/tendido-mt-atardecer.jpg',
    substation: 'assets/hero/subestacion-potencia.jpg',
    btDay: 'assets/hero/tendido-bt-diurno.jpg',
    gridDusk: 'assets/hero/transmision-nocturna.jpg'
  };

  const INTRO = {
    kicker: 'TRANSMISIÓN · EQUIPOS DE POTENCIA · TENDIDOS MT / BT',
    headline: 'Especialistas en transmisión, equipos de potencia y tendidos eléctricos de Media y Baja Tensión.',
    lead: 'Con sólida experiencia en obras eléctricas e infraestructura energética, en Electroductos de Argentina S.A. brindamos asesoramiento técnico integral, montaje de equipos de potencia, ejecución de tendidos MT/BT y fabricación propia de pilares premoldeados normalizados en La Calera, Córdoba.',
    pillars: [
      { code: 'MT / BT', title: 'Tendidos Eléctricos', desc: 'Redes aéreas y subterráneas de Media y Baja Tensión para loteos, parques industriales y distribuidoras.' },
      { code: '630 kVA', title: 'Equipos de Potencia', desc: 'Instalación de subestaciones transformadoras, celdas de media tensión, barras y seccionadores 160 A.' },
      { code: 'TRAYECTORIA', title: 'Asesoramiento Integral', desc: 'Ingeniería con amplia experiencia en proyecto, normativa EPEC/cooperativas y dirección técnica.' },
      { code: 'SCADA IoT', title: 'Pilares & Telemedición', desc: 'Fabricación industrial de pilares premoldeados de hormigón armado y telemetría en tiempo real.' }
    ]
  };

  const PROPOSALS = [
    {
      id: 'p01', num: '01', name: 'Schneider Electric Clean', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Hero Split Blanco + Grilla Verde 3-Col',
      desc: 'Inspirada en Schneider Electric: blanco puro, verde energía de alto contraste, foto MT limpia y catálogo 3 columnas.',
      swatches: ['#FFFFFF', '#F7F9FA', '#00A859', '#111827']
    },
    {
      id: 'p02', num: '02', name: 'Apple / Polestar Showcase', category: 'minimal', categoryLabel: 'Minimal Pro',
      layoutTag: 'Titular Monumental + Foto Panorámica 21:9',
      desc: 'Estilo Apple Pro & Polestar: blanco puro, fotografía panorámica sin texto encima y vitrina amplia de 2 columnas.',
      swatches: ['#FFFFFF', '#F5F5F7', '#1D1D1F', '#0066CC']
    },
    {
      id: 'p03', num: '03', name: 'Ørsted Nordic Energy', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Editorial + Dúo de Fotos + Galería 1+2',
      desc: 'Inspirada en Ørsted: blanco cálido, azul petróleo, dúo fotográfico limpio, KPIs de potencia y galería asimétrica.',
      swatches: ['#FAF9F6', '#FFFFFF', '#0B3954', '#0077B6']
    },
    {
      id: 'p04', num: '04', name: 'ABB Precision Modular', category: 'tecnico', categoryLabel: 'Técnico / Pro',
      layoutTag: 'Cabecera ABB + Switch Tabla / Tarjetas',
      desc: 'Inspirada en ABB: blanco impecable, filete rojo técnico, buscador en vivo y cambio entre Tabla Técnica y Tarjetas.',
      swatches: ['#FFFFFF', '#F8FAFC', '#E60028', '#111111']
    },
    {
      id: 'p05', num: '05', name: 'Vestas Clean Carousel', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Tríptico de Fotos + Carrusel Horizontal',
      desc: 'Inspirada en Vestas: portada blanca limpia con tríptico fotográfico MT/BT y carrusel horizontal interactivo.',
      swatches: ['#F8FAFC', '#FFFFFF', '#003B73', '#0284C7']
    },
    {
      id: 'p06', num: '06', name: 'Rittal CAD Configurator', category: 'tecnico', categoryLabel: 'Técnico / Pro',
      layoutTag: 'Pantalla Partida Clara 50/50 Interactiva',
      desc: 'Inspirada en Rittal: lista de modelos a la izquierda y visor CAD técnico gigante sticky a la derecha sobre blanco.',
      swatches: ['#F3F6FA', '#FFFFFF', '#0284C7', '#0F172A']
    },
    {
      id: 'p07', num: '07', name: 'Stripe / Linear Light', category: 'minimal', categoryLabel: 'Minimal Pro',
      layoutTag: 'Lista Izquierda + Inspector CAD Sticky',
      desc: 'Inspirada en Stripe Light: contraste 14:1, tarjetas elevadas a la izquierda e inspector de planos fijo a la derecha.',
      swatches: ['#F8FAFC', '#FFFFFF', '#4F46E5', '#0F172A']
    },
    {
      id: 'p08', num: '08', name: 'Eaton Power Solutions', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Pestañas de Servicios MT/BT + 3-Col',
      desc: 'Inspirada en Eaton: azul industrial nítido sobre blanco, pestañas interactivas de servicios y catálogo técnico.',
      swatches: ['#FFFFFF', '#F1F5F9', '#005EB8', '#0F172A']
    },
    {
      id: 'p09', num: '09', name: 'Arup / WSP Engineering', category: 'minimal', categoryLabel: 'Editorial Pro',
      layoutTag: 'Consultora Global + Filas Técnicas Anchas',
      desc: 'Inspirada en Arup & WSP: estética editorial marfil/tinta, galería limpia y catálogo en filas de ingeniería.',
      swatches: ['#FBFBF9', '#FFFFFF', '#C2410C', '#111827']
    },
    {
      id: 'p10', num: '10', name: 'WAGO Sidebar Portal', category: 'tecnico', categoryLabel: 'Técnico / Pro',
      layoutTag: 'Sidebar Clara Fija + Buscador en Vivo',
      desc: 'Inspirada en WAGO: barra lateral blanca con filtros y buscador instantáneo + grilla limpia con chips de medidas.',
      swatches: ['#F4F6F9', '#FFFFFF', '#15803D', '#0F172A']
    },
    {
      id: 'p11', num: '11', name: 'Iberdrola Clean Grid', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Catálogo 2-Col + Rail Asesoría Sticky',
      desc: 'Inspirada en Iberdrola: blanco y menta ultra suave con columna lateral fija de asesoramiento técnico WhatsApp.',
      swatches: ['#F2F7F4', '#FFFFFF', '#0F6A43', '#0D2B20']
    },
    {
      id: 'p12', num: '12', name: 'Acordeón Ejecutivo ★', category: 'favoritas', categoryLabel: 'Conservada ★',
      layoutTag: 'Portada Foto + Acordeón 3 Columnas',
      desc: 'Tu favorita #12 intacta: portada limpia de subestación + catálogo 100% en filas expandibles panorámicas.',
      swatches: ['#F1F4F8', '#FFFFFF', '#0F172A', '#2563EB']
    },
    {
      id: 'p13', num: '13', name: 'Hilti Pro Portals', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: '3 Portales Visuales Grandes + 3-Col',
      desc: 'Inspirada en Hilti: 3 tarjetas-portal visuales (Aérea, Subterránea, 630 kVA) que filtran un catálogo nítido.',
      swatches: ['#F4F5F7', '#FFFFFF', '#D2051E', '#111827']
    },
    {
      id: 'p14', num: '14', name: 'Cristal Ártico Moderno ★', category: 'favoritas', categoryLabel: 'Conservada ★',
      layoutTag: 'Glassmorphism Claro + Grilla 2-Col Alineada',
      desc: 'Tu favorita #14: cristal esmerilado luminoso, foto de tendido diurno y grilla de 2 columnas perfectamente alineadas.',
      swatches: ['#EFF5FF', '#FFFFFF', '#3B82F6', '#7C3AED']
    },
    {
      id: 'p15', num: '15', name: 'Fronius Architecture', category: 'minimal', categoryLabel: 'Editorial Pro',
      layoutTag: 'Filas Blancas Alternadas Izq / Der',
      desc: 'Inspirada en Fronius: tarjetas panorámicas blancas alternadas izquierda/derecha con specs y componentes.',
      swatches: ['#F3F4F6', '#FFFFFF', '#DC2626', '#111827']
    },
    {
      id: 'p16', num: '16', name: 'GE Vernova Grid', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Hero Selector 3 Modelos + Verde Técnico',
      desc: 'Inspirada en GE Vernova: selector blanco interactivo de los 3 modelos estrella en portada + grilla de alta lectura.',
      swatches: ['#FFFFFF', '#ECFDF5', '#065F46', '#0EA5E9']
    },
    {
      id: 'p17', num: '17', name: 'Legrand B2B Cotizador', category: 'tecnico', categoryLabel: 'Técnico / Pro',
      layoutTag: 'Hero Blanco + Cotizador WhatsApp Vivo',
      desc: 'Inspirada en Legrand: portada luminosa de 2 columnas con formulario cotizador directo a WhatsApp y catálogo B2B.',
      swatches: ['#F4F6FA', '#FFFFFF', '#0F2D52', '#EB5B28']
    },
    {
      id: 'p18', num: '18', name: 'Vattenfall Nordic Light', category: 'minimal', categoryLabel: 'Minimal Pro',
      layoutTag: 'Escandinavo + Tarjetas Horizontales 2-Col',
      desc: 'Inspirada en Vattenfall: blanco puro, azul nórdico, foto panorámica limpia y catálogo en tarjetas horizontales.',
      swatches: ['#FFFFFF', '#F7F9FC', '#0B3B59', '#F59E0B']
    },
    {
      id: 'p19', num: '19', name: 'KUKA / Bosch Bento', category: 'corporativo', categoryLabel: 'Energía Global',
      layoutTag: 'Aluminio + Naranja Oficial + Bento Claro',
      desc: 'Inspirada en KUKA & Bosch Rexroth: gris aluminio, blanco, naranja Electroductos #EB5B28 y catálogo Bento asimétrico.',
      swatches: ['#EEF1F5', '#FFFFFF', '#EB5B28', '#141923']
    },
    {
      id: 'p20', num: '20', name: 'Vercel / Framer Bento Light', category: 'minimal', categoryLabel: 'Minimal Pro',
      layoutTag: 'Bento Grid 12-Col 100% Claro',
      desc: 'Inspirada en Vercel & Framer Light: mosaico Bento blanco de 12 columnas con foto MT, KPIs, SCADA, PDF y catálogo.',
      swatches: ['#F1F5F9', '#FFFFFF', '#2563EB', '#0F172A']
    },
    {
      id: 'p00', num: '00', name: 'Sitio Original', category: 'original', categoryLabel: 'Original Actual',
      layoutTag: 'Diseño Original Vigente',
      desc: 'Tu web actual de Electroductos de Argentina S.A. para comparar en cualquier momento.',
      swatches: ['#E9ECEF', '#0F172A', '#EB5B28', '#FFFFFF']
    }
  ];

  const CATEGORIES = [
    { key: 'all', label: 'Todas (20)' },
    { key: 'favoritas', label: 'Conservadas 12 & 14 (2)' },
    { key: 'corporativo', label: 'Energía Global' },
    { key: 'minimal', label: 'Minimal Pro' },
    { key: 'tecnico', label: 'Técnico / Pro' },
    { key: 'original', label: 'Original' }
  ];

  const GROUPS = [
    { key: 'all', label: 'Todos (10)' },
    { key: 'aerea', label: 'Acometida Aérea' },
    { key: 'subterranea', label: 'Acometida Subterránea' },
    { key: 'cajas', label: 'Cajas & Subestación' }
  ];

  let activeId = 'p01';
  let lastNonOriginalId = 'p01';
  let activeCategory = 'all';
  let searchQuery = '';
  let drawerOpen = false;
  let minimized = false;

  const tplState = {
    filter: 'all',
    selectedProdId: 'pam1u',
    p04View: 'table',
    p04Search: '',
    p08Tab: 0,
    p10Search: '',
    p12OpenId: 'pam1u',
    p16HeroIdx: 0
  };

  function getProducts() {
    return typeof products !== 'undefined' && Array.isArray(products) ? products : [];
  }

  function getFilteredProducts(groupKey, q = '') {
    const query = q.trim().toLowerCase();
    return getProducts().filter(p => {
      if (groupKey && groupKey !== 'all' && p.group !== groupKey) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.code.toLowerCase().includes(query) ||
        p.tag.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    });
  }

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function openTelemetryOverlay() {
    const tel = document.getElementById('telemedicion');
    if (!tel) return;
    if (!tel.querySelector('.ep-close-telemetry-bar')) {
      const bar = document.createElement('div');
      bar.className = 'ep-close-telemetry-bar';
      bar.innerHTML = `<button type="button" class="ep-close-telemetry-btn" id="ep-close-telemetry-btn">✕ Cerrar Telemedición y volver</button>`;
      tel.insertBefore(bar, tel.firstChild);
      bar.querySelector('#ep-close-telemetry-btn').addEventListener('click', () => {
        tel.classList.remove('active');
        document.body.classList.remove('no-scroll');
      });
    }
    tel.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  // Clean high-contrast light header helper
  function cleanHeader({ accent, sub = 'de Argentina S.A.', bg = '#FFFFFF', border = '#E2E8F0', ctaLabel = 'Asesoramiento', pill = false }) {
    return `
      <header style="background:${bg};border-bottom:1px solid ${border};padding:14px 0;position:sticky;top:0;z-index:50;">
        <div class="ep-container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <a href="#top" class="ep-brand">
            <img src="assets/logo.png" alt="Electroductos">
            <div class="ep-brand-text"><strong style="color:#0F172A;">ELECTRO<span style="color:${accent}">DUCTOS</span></strong><small style="color:#475569;">${esc(sub)}</small></div>
          </a>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
            <a href="#ep-cotizador" style="color:${accent};font-weight:800;font-size:0.84rem;padding:8px 12px;">Cotizador Rápido</a>
            <a href="${PDF_URL}" download="${PDF_NAME}" style="color:#334155;font-weight:700;font-size:0.84rem;padding:8px 12px;">Catálogo PDF ↓</a>
            <button type="button" data-action="telemetry" style="background:#F1F5F9;color:#0F172A;border:1px solid #CBD5E1;padding:9px 16px;border-radius:${pill ? '999px' : '8px'};font-weight:700;font-size:0.82rem;">Telemedición</button>
            <a href="${WA_URL}" target="_blank" style="background:${accent};color:#FFFFFF;padding:9px 18px;border-radius:${pill ? '999px' : '8px'};font-weight:700;font-size:0.82rem;">${esc(ctaLabel)}</a>
          </div>
        </div>
      </header>
    `;
  }

  // Clean high-contrast light Intro block (zero text over photos!)
  function lightIntroSplit({ accent, photo, caption, cardBg = '#FFFFFF', border = '#E2E8F0', reverse = false }) {
    return `
      <section style="padding:54px 0;">
        <div class="ep-split-2">
          <div style="${reverse ? 'order:2;' : ''}">
            <div style="font-size:0.74rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:${accent};margin-bottom:10px;">${INTRO.kicker}</div>
            <h2 style="font-size:clamp(1.7rem,3vw,2.45rem);line-height:1.15;color:#0F172A;margin-bottom:14px;">${INTRO.headline}</h2>
            <p style="font-size:0.96rem;color:#475569;line-height:1.68;margin-bottom:24px;">${INTRO.lead}</p>
            <div class="ep-grid-2" style="gap:14px;">
              ${INTRO.pillars.map(pl => `
                <div style="background:${cardBg};border:1px solid ${border};border-radius:14px;padding:16px;">
                  <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;font-weight:800;color:${accent};margin-bottom:4px;">${pl.code}</div>
                  <strong style="display:block;font-size:0.92rem;color:#0F172A;margin-bottom:4px;">${pl.title}</strong>
                  <span style="font-size:0.8rem;color:#475569;line-height:1.45;display:block;">${pl.desc}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div style="${reverse ? 'order:1;' : ''}">
            <div class="ep-photo-clean" style="height:410px;border:1px solid ${border};box-shadow:0 20px 44px rgba(15,23,42,0.08);">
              <img src="${photo}" alt="${esc(caption)}">
            </div>
            <div style="margin-top:10px;font-size:0.78rem;color:#64748B;display:flex;justify-content:space-between;align-items:center;">
              <span>${esc(caption)}</span>
              <strong style="color:${accent};">Electroductos S.A.</strong>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // Reusable Quick B2B WhatsApp Quote Builder adapted to every proposal
  function quickQuoteSection({ accent = '#EB5B28', titleColor = '#0F172A', shellBg = '#FFFFFF', shellBorder = '#DCE3EE', pill = false, glass = false, btnBg = '', wrapContainer = false }) {
    const allProds = getProducts();
    const buttonFill = btnBg || accent;
    const radius = pill ? '999px' : '10px';
    const inner = `
      <section class="ep-quote-section" id="ep-cotizador">
        <div class="ep-quote-shell ${glass ? 'p14-glass' : ''}" style="${glass ? '' : `background:${shellBg};border:1px solid ${shellBorder};box-shadow:0 14px 36px rgba(15,23,42,0.05);`}">
          <div>
            <span style="display:inline-block;padding:5px 12px;border-radius:${pill ? '999px' : '6px'};background:${accent}18;color:${accent};font-size:0.74rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:12px;">COTIZADOR RÁPIDO B2B</span>
            <h2 style="font-size:clamp(1.65rem,2.8vw,2.25rem);line-height:1.15;color:${titleColor};margin-bottom:12px;">Solicitá tu presupuesto de obra o pilares al instante</h2>
            <p style="font-size:0.94rem;color:#475569;line-height:1.65;margin-bottom:18px;">Elegí el servicio de ingeniería MT/BT o el modelo del catálogo, indicá cantidad y localidad, y enviá tu consulta directo al equipo técnico por WhatsApp.</p>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:0.82rem;color:#334155;font-weight:600;">
              <span>✓ Planos homologados EPEC</span>
              <span>✓ Tendidos MT/BT y potencia</span>
              <span>✓ Fabricación en La Calera</span>
              <span>✓ Despacho a todo el país</span>
            </div>
          </div>

          <form class="ep-quote-form ep-quote-form-card" style="border-top:4px solid ${accent};">
            <div style="font-size:0.72rem;font-weight:800;color:${accent};text-transform:uppercase;">Respuesta Directa de Ingeniería</div>
            <h3 style="font-size:1.18rem;color:${titleColor};margin-bottom:2px;">Presupuesto inmediato por WhatsApp</h3>
            <label>Servicio o Modelo
              <select class="ep-q-model">
                <option value="Asesoramiento / Tendido Eléctrico MT-BT">Asesoramiento en Tendido Eléctrico MT/BT</option>
                <option value="Instalación de Equipos de Potencia">Instalación de Equipos de Potencia</option>
                ${allProds.map(p => `<option value="${esc(p.code)} - ${esc(p.name)}">${p.code} · ${esc(p.name)}</option>`).join('')}
              </select>
            </label>
            <div class="ep-quote-row-2">
              <label>Cantidad<input class="ep-q-qty" type="number" min="1" value="10"></label>
              <label>Localidad / Obra<input class="ep-q-city" type="text" placeholder="Ej. Córdoba"></label>
            </div>
            <button type="submit" style="background:${buttonFill};color:#FFFFFF;border:none;padding:13px;border-radius:${radius};font-weight:800;font-size:0.88rem;margin-top:4px;">Enviar Cotización por WhatsApp →</button>
            <div style="font-size:0.74rem;color:#64748B;">Atención técnica: Av. Perón 52, La Calera · +54 9 3516 33-6043</div>
          </form>
        </div>
      </section>
    `;
    return wrapContainer ? `<div class="ep-container">${inner}</div>` : inner;
  }

  function cleanFooter({ accent, bg = '#0F172A', fg = '#F8FAFC', muted = '#CBD5E1' }) {
    return `
      <footer style="background:${bg};color:${fg};padding:56px 24px 36px 24px;margin-top:68px;">
        <div class="ep-container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:32px;">
          <div>
            <div class="ep-brand" style="margin-bottom:14px;">
              <img src="assets/logo.png" alt="Electroductos">
              <div class="ep-brand-text"><strong style="color:${fg};">ELECTRO<span style="color:${accent}">DUCTOS</span></strong><small style="color:${muted};">de Argentina S.A.</small></div>
            </div>
            <p style="font-size:0.86rem;color:${muted};line-height:1.6;">Especialistas en transmisión, instalación de equipos de potencia, tendidos eléctricos MT/BT, pilares premoldeados de hormigón armado y telemedición SCADA.</p>
          </div>
          <div>
            <div style="font-weight:800;margin-bottom:12px;font-size:0.9rem;color:${fg};">Planta &amp; Contacto</div>
            <div style="font-size:0.84rem;color:${muted};display:flex;flex-direction:column;gap:8px;">
              <span>Av. Perón 52, X5151CDN · La Calera, Córdoba</span>
              <a href="${WA_URL}" target="_blank" rel="noopener" style="color:#4ADE80;font-weight:700;">WhatsApp: +54 9 3516 33-6043</a>
              <a href="mailto:electroductosdeargentina@gmail.com" style="color:${muted};">electroductosdeargentina@gmail.com</a>
            </div>
          </div>
          <div>
            <div style="font-weight:800;margin-bottom:12px;font-size:0.9rem;color:${fg};">Accesos Directos</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:0.84rem;">
              <a href="${PDF_URL}" download="${PDF_NAME}" style="color:${accent};font-weight:700;">↓ Descargar Catálogo Oficial (PDF)</a>
              <button type="button" data-action="telemetry" style="text-align:left;background:none;border:none;color:${muted};padding:0;font-size:0.84rem;">→ Acceso Telemedición Cooperativas</button>
              <span style="color:${muted};font-size:0.78rem;margin-top:6px;">© 2026 Electroductos de Argentina S.A.</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  /* ========================================================================
     20 HIGH-CONTRAST INTERNATIONAL TEMPLATES (12 & 14 PRESERVED!)
     ======================================================================== */

  // 01: SCHNEIDER ELECTRIC CLEAN
  function renderP01() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p01">
        ${cleanHeader({ accent: '#00A859', ctaLabel: 'Asesoramiento WhatsApp' })}
        <div style="background:#FFFFFF;border-bottom:1px solid #E2E8F0;padding:54px 0;">
          <div class="ep-container ep-split-2">
            <div>
              <span style="display:inline-block;padding:6px 12px;border-radius:6px;background:#ECFDF5;color:#047857;font-size:0.74rem;font-weight:800;letter-spacing:0.06em;margin-bottom:16px;">TRANSMISIÓN · POTENCIA · MEDIA Y BAJA TENSIÓN</span>
              <h1 style="font-size:clamp(2.2rem,4.1vw,3.5rem);line-height:1.08;color:#111827;margin-bottom:16px;">Infraestructura Eléctrica de Alto Desempeño y Confiabilidad</h1>
              <p style="font-size:1.02rem;color:#475569;line-height:1.65;margin-bottom:26px;">${INTRO.lead}</p>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <a href="#p01-cat" style="background:#00A859;color:#FFFFFF;padding:13px 24px;border-radius:10px;font-weight:800;">Ver Catálogo Técnico ↓</a>
                <a href="${PDF_URL}" download="${PDF_NAME}" style="background:#F8FAFC;color:#111827;border:1.5px solid #CBD5E1;padding:13px 22px;border-radius:10px;font-weight:700;">Descargar PDF Oficial</a>
              </div>
            </div>
            <div>
              <div class="ep-photo-clean" style="height:370px;box-shadow:0 22px 48px rgba(15,23,42,0.1);"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
              <div class="ep-grid-3" style="gap:10px;margin-top:14px;">
                <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;"><strong style="color:#00A859;font-size:1.15rem;display:block;">MT / BT</strong><span style="font-size:0.74rem;color:#475569;">Tendidos completos</span></div>
                <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;"><strong style="color:#111827;font-size:1.15rem;display:block;">630 kVA</strong><span style="font-size:0.74rem;color:#475569;">Subestaciones</span></div>
                <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;"><strong style="color:#00A859;font-size:1.15rem;display:block;">SCADA</strong><span style="font-size:0.74rem;color:#475569;">Telemedición IoT</span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="ep-container" style="padding-top:46px;">
          <div class="ep-grid-4" style="margin-bottom:46px;">
            ${INTRO.pillars.map(pl => `
              <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-top:3px solid #00A859;border-radius:14px;padding:20px;">
                <span style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;font-weight:800;color:#00A859;">${pl.code}</span>
                <h3 style="font-size:1.05rem;color:#111827;margin:6px 0;">${pl.title}</h3>
                <p style="font-size:0.82rem;color:#475569;line-height:1.5;">${pl.desc}</p>
              </div>
            `).join('')}
          </div>

          <section id="p01-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
              <div><h2 style="font-size:1.95rem;color:#111827;">Pilares Premoldeados y Gabinetes</h2><p style="color:#475569;font-size:0.9rem;">Planos homologados y disponibilidad directa desde planta La Calera.</p></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid ${tplState.filter === g.key ? '#00A859' : '#CBD5E1'};background:${tplState.filter === g.key ? '#00A859' : '#FFFFFF'};color:${tplState.filter === g.key ? '#FFFFFF' : '#111827'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-grid-3">
              ${prods.map(p => `
                <article class="p01-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-family:'JetBrains Mono',monospace;font-size:0.76rem;font-weight:800;color:#047857;background:#ECFDF5;padding:4px 10px;border-radius:6px;">${p.code}</span><span style="font-size:0.74rem;color:#64748B;font-weight:600;">${esc(p.tag)}</span></div>
                  <div class="ep-cad-frame" style="height:215px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}" loading="lazy"></div>
                  <h3 style="font-size:1.05rem;color:#111827;line-height:1.3;">${esc(p.name)}</h3>
                  <ul style="list-style:none;font-size:0.8rem;color:#475569;display:flex;flex-direction:column;gap:5px;">${p.specs.slice(0, 3).map(s => `<li>✓ ${esc(s)}</li>`).join('')}</ul>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                    <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#111827;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                    <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:10px;border:none;background:#00A859;color:#FFFFFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#00A859', titleColor: '#111827', shellBg: '#FFFFFF', shellBorder: '#E2E8F0' })}
        </div>
        ${cleanFooter({ accent: '#00A859', bg: '#111827' })}
      </div>
    `;
  }

  // 02: APPLE / POLESTAR HARDWARE SHOWCASE
  function renderP02() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p02">
        ${cleanHeader({ accent: '#0066CC', pill: true, ctaLabel: 'Asesoramiento' })}
        <div class="ep-container">
          <section style="text-align:center;padding:64px 0 36px 0;">
            <span style="display:inline-block;padding:6px 14px;border-radius:999px;background:#EFF6FF;color:#0066CC;font-size:0.75rem;font-weight:700;margin-bottom:14px;">TRANSMISIÓN · POTENCIA · TENDIDOS MT / BT</span>
            <h1 style="font-size:clamp(2.5rem,5vw,4.4rem);font-weight:800;letter-spacing:-0.04em;color:#1D1D1F;max-width:920px;margin:0 auto 18px auto;line-height:1.05;">Ingeniería Eléctrica de Precisión.</h1>
            <p style="font-size:1.12rem;color:#515154;max-width:680px;margin:0 auto 28px auto;line-height:1.6;">Especialistas en tendidos eléctricos de Media y Baja Tensión, equipos de potencia, asesoramiento técnico y pilares premoldeados normalizados.</p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:44px;">
              <a href="#p02-cat" style="background:#1D1D1F;color:#FFFFFF;padding:14px 28px;border-radius:999px;font-weight:700;">Explorar Modelos</a>
              <a href="${PDF_URL}" download="${PDF_NAME}" style="background:#F5F5F7;color:#1D1D1F;padding:14px 26px;border-radius:999px;font-weight:700;">Descargar Catálogo PDF</a>
            </div>
            <div class="ep-photo-clean" style="height:440px;border-radius:28px;box-shadow:0 28px 60px rgba(0,0,0,0.09);">
              <img src="${IMG.mtSunset}" alt="Tendidos eléctricos de media tensión al atardecer">
            </div>
          </section>

          ${lightIntroSplit({ accent: '#0066CC', photo: IMG.substation, caption: 'Instalación de equipos de potencia y subestaciones de hasta 630 kVA', cardBg: '#F5F5F7', border: '#E5E5EA' })}

          <section id="p02-cat" style="padding-top:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:28px;">
              <h2 style="font-size:2.2rem;letter-spacing:-0.03em;color:#1D1D1F;">Catálogo Oficial</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 18px;border-radius:999px;border:none;background:${tplState.filter === g.key ? '#1D1D1F' : '#F5F5F7'};color:${tplState.filter === g.key ? '#FFFFFF' : '#1D1D1F'};font-weight:700;font-size:0.82rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-grid-2">
              ${prods.map(p => `
                <article class="p02-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="color:#0066CC;font-family:'JetBrains Mono',monospace;font-size:0.8rem;">${p.code}</strong><span style="font-size:0.76rem;color:#6E6E73;font-weight:600;">${esc(p.tag)}</span></div>
                  <h3 style="font-size:1.35rem;color:#1D1D1F;line-height:1.25;">${esc(p.name)}</h3>
                  <div class="ep-cad-frame" style="height:245px;border-radius:18px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}" loading="lazy"></div>
                  <p style="font-size:0.88rem;color:#515154;">${esc(p.description)}</p>
                  <div style="display:flex;gap:10px;margin-top:auto;">
                    <button type="button" data-modal="${p.id}" style="flex:1;padding:12px;border-radius:999px;border:1px solid #D2D2D7;background:#FFFFFF;color:#1D1D1F;font-weight:700;font-size:0.84rem;">Ver Plano</button>
                    <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="flex:1;padding:12px;border-radius:999px;border:none;background:#0066CC;color:#FFFFFF;font-weight:700;font-size:0.84rem;">Consultar</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#0066CC', titleColor: '#1D1D1F', shellBg: '#F5F5F7', shellBorder: '#E5E5EA', pill: true })}
        </div>
        ${cleanFooter({ accent: '#0066CC', bg: '#F5F5F7', fg: '#1D1D1F', muted: '#515154' })}
      </div>
    `;
  }

  // 03: ØRSTED NORDIC ENERGY
  function renderP03() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p03">
        ${cleanHeader({ accent: '#0077B6', bg: '#FAF9F6', border: '#E3E0D8', pill: true })}
        <div class="ep-container">
          <section class="ep-split-2" style="padding:52px 0;">
            <div>
              <span style="font-size:0.74rem;font-weight:800;letter-spacing:0.14em;color:#0077B6;text-transform:uppercase;">ENERGÍA · TRANSMISIÓN · MEDIA Y BAJA TENSIÓN</span>
              <h1 style="font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:clamp(2.8rem,5vw,4.6rem);line-height:1.01;color:#0B253A;margin:14px 0 18px 0;">Redes Eléctricas Sólidas, Respaldo y <em style="color:#0077B6;">Experiencia Real.</em></h1>
              <p style="font-size:1rem;color:#334E68;line-height:1.68;margin-bottom:26px;">${INTRO.lead}</p>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <a href="#p03-cat" style="background:#0B3954;color:#FFFFFF;padding:13px 26px;border-radius:999px;font-weight:700;">Ver Catálogo</a>
                <a href="${WA_URL}" target="_blank" style="border:1.5px solid #0B3954;color:#0B3954;padding:13px 24px;border-radius:999px;font-weight:700;">Solicitar Asesoramiento</a>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
              <div class="ep-photo-clean" style="height:360px;"><img src="${IMG.btDay}" alt="Tendidos eléctricos"></div>
              <div class="ep-photo-clean" style="height:360px;margin-top:26px;"><img src="${IMG.substation}" alt="Subestación de potencia"></div>
            </div>
          </section>

          <div class="ep-grid-4" style="padding:26px 0;border-top:1px solid #DDD8CE;border-bottom:1px solid #DDD8CE;margin-bottom:46px;">
            <div><strong style="font-size:2rem;color:#0B3954;display:block;">MT / BT</strong><span style="font-size:0.82rem;color:#486581;">Tendidos aéreos y subterráneos</span></div>
            <div><strong style="font-size:2rem;color:#0077B6;display:block;">630 kVA</strong><span style="font-size:0.82rem;color:#486581;">Equipos de potencia y subestaciones</span></div>
            <div><strong style="font-size:2rem;color:#0B3954;display:block;">100%</strong><span style="font-size:0.82rem;color:#486581;">Planos homologados distribuidoras</span></div>
            <div><strong style="font-size:2rem;color:#0077B6;display:block;">SCADA</strong><span style="font-size:0.82rem;color:#486581;">Telemedición inteligente cooperativas</span></div>
          </div>

          <section id="p03-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
              <h2 style="font-family:'Instrument Serif',serif;font-size:2.6rem;font-weight:400;color:#0B253A;">Catálogo de Pilares y Gabinetes</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:8px 16px;border-radius:999px;border:1px solid #0B3954;background:${tplState.filter === g.key ? '#0B3954' : 'transparent'};color:${tplState.filter === g.key ? '#FFF' : '#0B3954'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="p03-gallery">
              ${prods.map((p, idx) => `
                <article class="p03-card">
                  <div class="ep-cad-frame" style="height:${idx % 3 === 0 ? '285px' : '220px'};" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}" loading="lazy"></div>
                  <div style="display:flex;flex-direction:column;gap:10px;">
                    <span style="font-size:0.74rem;font-weight:800;color:#0077B6;text-transform:uppercase;">${p.code} · ${esc(p.tag)}</span>
                    <h3 style="font-family:'Instrument Serif',serif;font-size:1.75rem;font-weight:400;line-height:1.12;color:#0B253A;">${esc(p.name)}</h3>
                    <p style="font-size:0.88rem;color:#486581;">${esc(p.description)}</p>
                    <div style="display:flex;gap:10px;margin-top:8px;">
                      <button type="button" data-modal="${p.id}" style="padding:10px 18px;border-radius:999px;border:1px solid #0B3954;background:#FFF;color:#0B3954;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                      <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px 20px;border-radius:999px;border:none;background:#0077B6;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#0077B6', titleColor: '#0B253A', shellBg: '#FFFFFF', shellBorder: '#E3E0D8', pill: true })}
        </div>
        ${cleanFooter({ accent: '#38BDF8', bg: '#0B3954' })}
      </div>
    `;
  }

  // 04: ABB PRECISION MODULAR (White + Red Line + Table/Cards Switch + Search)
  function renderP04() {
    const prods = getFilteredProducts(tplState.filter, tplState.p04Search);
    return `
      <div class="ep-tpl tpl-p04">
        <div style="height:4px;background:#E60028;"></div>
        ${cleanHeader({ accent: '#E60028', sub: 'POTENCIA & INGENIERÍA' })}
        <div class="ep-container">
          ${lightIntroSplit({ accent: '#E60028', photo: IMG.substation, caption: 'Equipos de potencia, tendidos MT/BT y asesoramiento de obra', cardBg: '#F8FAFC', border: '#E5E7EB' })}

          <section style="padding-top:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;padding:18px 20px;background:#F8FAFC;border:1px solid #E5E7EB;border-top:3px solid #E60028;margin-bottom:22px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:8px 14px;border:1px solid ${tplState.filter === g.key ? '#111' : '#CBD5E1'};background:${tplState.filter === g.key ? '#111' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#111'};font-weight:700;font-size:0.78rem;">${g.label}</button>`).join('')}
              </div>
              <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
                <input type="search" id="p04-search-input" value="${esc(tplState.p04Search)}" placeholder="Buscar código o modelo..." style="padding:8px 14px;border:1px solid #CBD5E1;font-size:0.82rem;width:220px;">
                <div style="display:inline-flex;border:1px solid #CBD5E1;background:#FFF;">
                  <button type="button" data-p04-view="table" style="padding:8px 12px;border:none;font-weight:700;font-size:0.78rem;background:${tplState.p04View === 'table' ? '#E60028' : '#FFF'};color:${tplState.p04View === 'table' ? '#FFF' : '#111'};">Tabla</button>
                  <button type="button" data-p04-view="cards" style="padding:8px 12px;border:none;font-weight:700;font-size:0.78rem;background:${tplState.p04View === 'cards' ? '#E60028' : '#FFF'};color:${tplState.p04View === 'cards' ? '#FFF' : '#111'};">Tarjetas</button>
                </div>
              </div>
            </div>

            ${tplState.p04View === 'table' ? `
              <div style="overflow-x:auto;">
                <table class="p04-table">
                  <thead><tr><th>Plano</th><th>Código</th><th>Producto</th><th>Especificación Principal</th><th>Acciones</th></tr></thead>
                  <tbody>
                    ${prods.map(p => `
                      <tr>
                        <td><img src="${p.image}" alt="${p.code}" data-modal="${p.id}" style="width:54px;height:54px;object-fit:contain;border:1px solid #E5E7EB;padding:4px;cursor:pointer;background:#FFF;"></td>
                        <td><strong style="font-family:'JetBrains Mono',monospace;color:#E60028;">${p.code}</strong></td>
                        <td><strong style="color:#111;">${esc(p.name)}</strong><div style="font-size:0.75rem;color:#64748B;">${esc(p.plan)}</div></td>
                        <td style="color:#334155;">${esc(p.specs[0] || '')}<div style="font-size:0.75rem;color:#64748B;">${esc(p.specs[1] || '')}</div></td>
                        <td><div style="display:flex;gap:6px;"><button type="button" data-modal="${p.id}" style="padding:8px 12px;border:1px solid #111;background:#FFF;color:#111;font-weight:700;font-size:0.76rem;">Plano</button><button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:8px 12px;border:none;background:#E60028;color:#FFF;font-weight:700;font-size:0.76rem;">Cotizar</button></div></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            ` : `
              <div class="ep-grid-3">
                ${prods.map(p => `
                  <article style="background:#FFF;border:1px solid #E5E7EB;border-top:3px solid #111;padding:20px;display:flex;flex-direction:column;gap:12px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.75rem;font-weight:800;"><span style="color:#E60028;">${p.code}</span><span style="color:#64748B;">${esc(p.tag)}</span></div>
                    <div class="ep-cad-frame" style="height:205px;border-radius:4px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                    <h3 style="font-size:1.04rem;color:#111;">${esc(p.name)}</h3>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                      <button type="button" data-modal="${p.id}" style="padding:9px;border:1px solid #111;background:#FFF;color:#111;font-weight:700;font-size:0.78rem;">Ver Plano</button>
                      <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:9px;border:none;background:#E60028;color:#FFF;font-weight:700;font-size:0.78rem;">Consultar</button>
                    </div>
                  </article>
                `).join('')}
              </div>
            `}
          </section>
          ${quickQuoteSection({ accent: '#E60028', titleColor: '#111111', shellBg: '#F8FAFC', shellBorder: '#E5E7EB' })}
        </div>
        ${cleanFooter({ accent: '#E60028', bg: '#111111' })}
      </div>
    `;
  }

  // 05: VESTAS CLEAN CAROUSEL (White Triptych + Horizontal Snap Scroll)
  function renderP05() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p05">
        ${cleanHeader({ accent: '#003B73', pill: true })}
        <div class="ep-container">
          <section style="padding:52px 0 36px 0;">
            <div style="max-width:860px;margin-bottom:32px;">
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#E0F2FE;color:#003B73;font-size:0.75rem;font-weight:800;margin-bottom:14px;">TRANSMISIÓN · POTENCIA · TENDIDOS MT / BT</span>
              <h1 style="font-size:clamp(2.3rem,4.3vw,3.7rem);line-height:1.06;color:#0B1F3A;margin-bottom:14px;">Especialistas en Tendidos Eléctricos y Equipos de Potencia</h1>
              <p style="font-size:1.02rem;color:#475569;line-height:1.65;">${INTRO.lead}</p>
            </div>
            <div class="ep-grid-3" style="gap:16px;">
              <div><div class="ep-photo-clean" style="height:235px;"><img src="${IMG.btDay}" alt="Tendidos MT/BT"></div><div style="margin-top:8px;font-size:0.8rem;font-weight:700;color:#003B73;">01 · Tendidos Aéreos y Subterráneos MT/BT</div></div>
              <div><div class="ep-photo-clean" style="height:235px;"><img src="${IMG.substation}" alt="Subestaciones de potencia"></div><div style="margin-top:8px;font-size:0.8rem;font-weight:700;color:#003B73;">02 · Subestaciones y Equipos de Potencia</div></div>
              <div><div class="ep-photo-clean" style="height:235px;"><img src="${IMG.mtSunset}" alt="Redes eléctricas"></div><div style="margin-top:8px;font-size:0.8rem;font-weight:700;color:#003B73;">03 · Asesoramiento y Respaldo en Obra</div></div>
            </div>
          </section>
        </div>

        <section style="background:#FFFFFF;border-top:1px solid #E2E8F0;border-bottom:1px solid #E2E8F0;padding:48px 0;">
          <div class="ep-container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:18px;">
            <div>
              <h2 style="font-size:1.95rem;color:#0B1F3A;">Carrusel Interactivo de Modelos</h2>
              <p style="color:#475569;font-size:0.9rem;">Deslizá o usá las flechas para recorrer los pilares premoldeados y gabinetes.</p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:8px 15px;border-radius:999px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#003B73' : '#F8FAFC'};color:${tplState.filter === g.key ? '#FFF' : '#0B1F3A'};font-weight:700;font-size:0.78rem;">${g.label}</button>`).join('')}
              <button type="button" data-rail-scroll="-580" style="width:40px;height:40px;border-radius:50%;border:1.5px solid #003B73;background:#FFF;color:#003B73;font-size:1.15rem;font-weight:800;">‹</button>
              <button type="button" data-rail-scroll="580" style="width:40px;height:40px;border-radius:50%;border:1.5px solid #003B73;background:#003B73;color:#FFF;font-size:1.15rem;font-weight:800;">›</button>
            </div>
          </div>
          <div class="p05-rail" id="p05-rail">
            ${prods.map(p => `
              <article class="p05-slide">
                <div class="ep-cad-frame" style="border-radius:0;border:none;border-right:1px solid #E2E8F0;height:100%;min-height:285px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <div style="padding:22px;display:flex;flex-direction:column;gap:10px;">
                  <span style="color:#0284C7;font-family:'JetBrains Mono',monospace;font-size:0.76rem;font-weight:800;">${p.code} · ${esc(p.tag)}</span>
                  <h3 style="font-size:1.15rem;color:#0B1F3A;line-height:1.25;">${esc(p.name)}</h3>
                  <p style="font-size:0.84rem;color:#475569;">${esc(p.description)}</p>
                  <div style="display:flex;gap:8px;margin-top:auto;padding-top:10px;">
                    <button type="button" data-modal="${p.id}" style="flex:1;padding:10px;border-radius:999px;border:1px solid #003B73;background:#FFF;color:#003B73;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                    <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="flex:1;padding:10px;border-radius:999px;border:none;background:#003B73;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
        ${quickQuoteSection({ accent: '#003B73', titleColor: '#0B1F3A', shellBg: '#FFFFFF', shellBorder: '#DCE5F0', pill: true, wrapContainer: true })}
        ${cleanFooter({ accent: '#38BDF8', bg: '#00284F' })}
      </div>
    `;
  }

  // 06: RITTAL INDUSTRIAL CONFIGURATOR (Crisp Light 50/50 CAD Studio)
  function renderP06() {
    const prods = getFilteredProducts(tplState.filter);
    const active = prods.find(p => p.id === tplState.selectedProdId) || prods[0] || getProducts()[0];
    if (active) tplState.selectedProdId = active.id;

    return `
      <div class="ep-tpl tpl-p06">
        ${cleanHeader({ accent: '#0284C7', sub: 'CONFIGURADOR TÉCNICO CAD' })}
        <div class="ep-container" style="padding-top:26px;">
          <div style="background:#FFFFFF;border:1px solid #DCE5F0;border-radius:20px;padding:28px;margin-bottom:24px;" class="ep-split-2">
            <div>
              <span style="color:#0284C7;font-size:0.74rem;font-weight:800;letter-spacing:0.1em;">INGENIERÍA MT / BT &amp; EQUIPOS DE POTENCIA</span>
              <h1 style="font-size:clamp(1.8rem,3.2vw,2.6rem);color:#0F172A;margin:6px 0 10px 0;">Configurador de Planos y Especificaciones</h1>
              <p style="font-size:0.92rem;color:#475569;line-height:1.6;">${INTRO.lead}</p>
            </div>
            <div class="ep-photo-clean" style="height:220px;"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
          </div>

          <div class="p06-split">
            <aside style="display:flex;flex-direction:column;gap:12px;">
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:7px 12px;border-radius:8px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#0284C7' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#0F172A'};font-weight:700;font-size:0.75rem;">${g.label}</button>`).join('')}
              </div>
              ${prods.map(p => `
                <button type="button" class="p06-item ${active && p.id === active.id ? 'active' : ''}" data-select-prod="${p.id}">
                  <div style="width:56px;height:56px;border:1px solid #E2E8F0;border-radius:8px;padding:4px;display:flex;align-items:center;justify-content:center;background:#FFF;"><img src="${p.image}" alt="${p.code}"></div>
                  <div>
                    <strong style="font-family:'JetBrains Mono',monospace;font-size:0.76rem;color:#0284C7;">${p.code}</strong>
                    <div style="font-size:0.84rem;font-weight:700;color:#0F172A;margin-top:2px;">${esc(p.name)}</div>
                  </div>
                </button>
              `).join('')}
            </aside>

            <section class="p06-inspector">
              ${active ? `
                <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
                  <div>
                    <span style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:#0284C7;background:#E0F2FE;padding:4px 10px;border-radius:6px;font-weight:700;">${active.code} · ${esc(active.plan)}</span>
                    <h2 style="font-size:1.65rem;color:#0F172A;margin-top:8px;">${esc(active.name)}</h2>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" data-modal="${active.id}" style="padding:10px 16px;border-radius:8px;border:1.5px solid #0F172A;background:#FFF;color:#0F172A;font-weight:700;font-size:0.82rem;">Ampliar Plano</button>
                    <button type="button" data-wa-code="${esc(active.code)}" data-wa-name="${esc(active.name)}" style="padding:10px 18px;border-radius:8px;border:none;background:#0284C7;color:#FFF;font-weight:700;font-size:0.82rem;">Cotizar WhatsApp</button>
                  </div>
                </div>
                <div class="ep-cad-frame" style="height:340px;margin-bottom:20px;background:#F8FAFC;" data-modal="${active.id}"><img src="${active.sheet}" alt="${active.code}"></div>
                <div class="ep-grid-2" style="gap:16px;">
                  <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:16px;">
                    <h3 style="font-size:0.8rem;text-transform:uppercase;color:#0284C7;margin-bottom:8px;">Especificaciones</h3>
                    <ul style="list-style:none;font-size:0.82rem;color:#334155;display:flex;flex-direction:column;gap:6px;">${active.specs.map(s => `<li>• ${esc(s)}</li>`).join('')}</ul>
                  </div>
                  <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:16px;">
                    <h3 style="font-size:0.8rem;text-transform:uppercase;color:#0F172A;margin-bottom:8px;">Componentes Incluidos</h3>
                    <ul style="list-style:none;font-size:0.82rem;color:#334155;display:flex;flex-direction:column;gap:6px;">${(active.components || []).map(c => `<li>✓ ${esc(c)}</li>`).join('')}</ul>
                  </div>
                </div>
              ` : ''}
            </section>
          </div>
          ${quickQuoteSection({ accent: '#0284C7', titleColor: '#0F172A', shellBg: '#FFFFFF', shellBorder: '#CBD5E1' })}
        </div>
        ${cleanFooter({ accent: '#38BDF8', bg: '#0F172A' })}
      </div>
    `;
  }

  // 07: STRIPE / LINEAR LIGHT STORYTELLING
  function renderP07() {
    const prods = getFilteredProducts(tplState.filter);
    const active = prods.find(p => p.id === tplState.selectedProdId) || prods[0] || getProducts()[0];
    return `
      <div class="ep-tpl tpl-p07">
        ${cleanHeader({ accent: '#4F46E5', pill: true })}
        <div class="ep-container">
          ${lightIntroSplit({ accent: '#4F46E5', photo: IMG.mtSunset, caption: 'Tendidos eléctricos de media tensión y acompañamiento técnico integral', cardBg: '#FFFFFF', border: '#E2E8F0' })}

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:22px;">
            <div><h2 style="font-size:1.95rem;color:#0F172A;">Explorador con Visor Técnico Fijo</h2><p style="color:#475569;font-size:0.9rem;">Hacé clic en cualquier producto de la izquierda para inspeccionar su plano a la derecha.</p></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:8px 15px;border-radius:999px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#4F46E5' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#0F172A'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
            </div>
          </div>

          <div class="p07-story">
            <div>
              ${prods.map(p => `
                <div class="p07-step ${active && p.id === active.id ? 'active' : ''}" data-select-prod="${p.id}">
                  <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><strong style="font-family:'JetBrains Mono',monospace;color:#4F46E5;font-size:0.8rem;">${p.code}</strong><span style="font-size:0.74rem;color:#64748B;">${esc(p.tag)}</span></div>
                  <h3 style="font-size:1.12rem;color:#0F172A;margin-bottom:6px;">${esc(p.name)}</h3>
                  <p style="font-size:0.84rem;color:#475569;">${esc(p.description)}</p>
                </div>
              `).join('')}
            </div>
            <aside class="p07-sticky">
              ${active ? `
                <div style="display:flex;justify-content:space-between;margin-bottom:12px;"><strong style="color:#4F46E5;font-family:'JetBrains Mono',monospace;">PLANO ACTIVO · ${active.code}</strong><span style="font-size:0.74rem;color:#64748B;">${esc(active.plan)}</span></div>
                <div class="ep-cad-frame" style="height:300px;margin-bottom:16px;" data-modal="${active.id}"><img src="${active.image}" alt="${active.code}"></div>
                <h3 style="font-size:1.25rem;color:#0F172A;margin-bottom:10px;">${esc(active.name)}</h3>
                <ul style="list-style:none;font-size:0.83rem;color:#334155;display:flex;flex-direction:column;gap:6px;margin-bottom:18px;">${active.specs.map(s => `<li>✓ ${esc(s)}</li>`).join('')}</ul>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                  <button type="button" data-modal="${active.id}" style="padding:11px;border-radius:10px;border:1.5px solid #4F46E5;background:#FFF;color:#4F46E5;font-weight:700;">Ver Plano Full</button>
                  <button type="button" data-wa-code="${esc(active.code)}" data-wa-name="${esc(active.name)}" style="padding:11px;border-radius:10px;border:none;background:#4F46E5;color:#FFF;font-weight:700;">Consultar</button>
                </div>
              ` : ''}
            </aside>
          </div>
          ${quickQuoteSection({ accent: '#4F46E5', titleColor: '#0F172A', shellBg: '#FFFFFF', shellBorder: '#C7D2FE', pill: true })}
        </div>
        ${cleanFooter({ accent: '#818CF8', bg: '#0F172A' })}
      </div>
    `;
  }

  // 08: EATON POWER SOLUTIONS (White + Industrial Blue + Interactive Service Tabs)
  function renderP08() {
    const prods = getFilteredProducts(tplState.filter);
    const activeTab = INTRO.pillars[tplState.p08Tab] || INTRO.pillars[0];
    const tabPhotos = [IMG.btDay, IMG.substation, IMG.mtSunset, IMG.gridDusk];
    return `
      <div class="ep-tpl tpl-p08">
        ${cleanHeader({ accent: '#005EB8', sub: 'ENERGÍA & EQUIPOS DE POTENCIA' })}
        <div style="background:#F1F5F9;border-bottom:1px solid #DCE4EE;padding:52px 0;">
          <div class="ep-container ep-split-2">
            <div>
              <span style="color:#005EB8;font-size:0.75rem;font-weight:800;letter-spacing:0.12em;">SOLUCIONES INTEGRALES EN MEDIA Y BAJA TENSIÓN</span>
              <h1 style="font-size:clamp(2.2rem,4vw,3.5rem);line-height:1.08;color:#0F172A;margin:10px 0 16px 0;">Transmisión, Equipos de Potencia y Asesoramiento Técnico</h1>
              <p style="font-size:1rem;color:#334155;line-height:1.65;margin-bottom:26px;">${INTRO.lead}</p>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <a href="#p08-cat" style="background:#005EB8;color:#FFF;padding:13px 24px;border-radius:8px;font-weight:800;">Explorar Catálogo ↓</a>
                <a href="${WA_URL}" target="_blank" style="background:#FFF;color:#005EB8;border:1.5px solid #005EB8;padding:13px 22px;border-radius:8px;font-weight:700;">Solicitar Asesoramiento</a>
              </div>
            </div>
            <div class="ep-photo-clean" style="height:370px;box-shadow:0 20px 44px rgba(0,94,184,0.12);"><img src="${IMG.substation}" alt="Subestación eléctrica"></div>
          </div>
        </div>

        <div class="ep-container" style="padding-top:46px;">
          <section style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:20px;padding:28px;margin-bottom:46px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px;">
              ${INTRO.pillars.map((pl, idx) => `<button type="button" data-p08-tab="${idx}" style="padding:10px 18px;border-radius:10px;border:1px solid ${tplState.p08Tab === idx ? '#005EB8' : '#CBD5E1'};background:${tplState.p08Tab === idx ? '#005EB8' : '#FFF'};color:${tplState.p08Tab === idx ? '#FFF' : '#0F172A'};font-weight:700;font-size:0.84rem;">${pl.title}</button>`).join('')}
            </div>
            <div class="ep-split-2" style="gap:28px;">
              <div>
                <span style="font-family:'JetBrains Mono',monospace;color:#005EB8;font-weight:800;font-size:0.78rem;">${activeTab.code}</span>
                <h2 style="font-size:1.8rem;color:#0F172A;margin:6px 0 12px 0;">${activeTab.title}</h2>
                <p style="font-size:0.98rem;color:#334155;line-height:1.65;margin-bottom:18px;">${activeTab.desc}</p>
                <a href="${WA_URL}" target="_blank" style="display:inline-block;background:#0F172A;color:#FFF;padding:11px 20px;border-radius:8px;font-weight:700;font-size:0.84rem;">Consultar con un Ingeniero →</a>
              </div>
              <div class="ep-photo-clean" style="height:250px;"><img src="${tabPhotos[tplState.p08Tab % 4]}" alt="${activeTab.title}"></div>
            </div>
          </section>

          <section id="p08-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:22px;">
              <h2 style="font-size:1.95rem;color:#0F172A;">Catálogo Normalizado</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:8px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#005EB8' : '#F8FAFC'};color:${tplState.filter === g.key ? '#FFF' : '#0F172A'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-grid-3">
              ${prods.map(p => `
                <article style="background:#FFF;border:1px solid #DCE4EE;border-top:4px solid #005EB8;border-radius:12px;padding:20px;display:flex;flex-direction:column;gap:12px;">
                  <div style="display:flex;justify-content:space-between;font-size:0.75rem;font-weight:800;"><span style="color:#005EB8;">${p.code}</span><span style="color:#64748B;">${esc(p.tag)}</span></div>
                  <div class="ep-cad-frame" style="height:205px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                  <h3 style="font-size:1.05rem;color:#0F172A;">${esc(p.name)}</h3>
                  <ul style="list-style:none;font-size:0.8rem;color:#475569;display:flex;flex-direction:column;gap:4px;">${p.specs.slice(0, 3).map(s => `<li>• ${esc(s)}</li>`).join('')}</ul>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                    <button type="button" data-modal="${p.id}" style="padding:9px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0F172A;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                    <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:9px;border-radius:8px;border:none;background:#005EB8;color:#FFF;font-weight:700;font-size:0.8rem;">Cotizar</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#005EB8', titleColor: '#0F172A', shellBg: '#F8FAFC', shellBorder: '#DCE4EE' })}
        </div>
        ${cleanFooter({ accent: '#60A5FA', bg: '#0B1D36' })}
      </div>
    `;
  }

  // 09: ARUP / WSP ENGINEERING STUDIO (Editorial Ivory + Wide Tech Rows)
  function renderP09() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p09">
        ${cleanHeader({ accent: '#C2410C', bg: '#FBFBF9', border: '#E5E3DC' })}
        <div class="ep-container">
          <section style="padding:52px 0 36px 0;border-bottom:1px solid #E5E3DC;">
            <span style="font-size:0.74rem;font-weight:800;letter-spacing:0.14em;color:#C2410C;text-transform:uppercase;">CONSULTORÍA, INGENIERÍA Y FABRICACIÓN ELÉCTRICA</span>
            <h1 style="font-family:'Playfair Display',Georgia,serif;font-size:clamp(2.4rem,4.4vw,4rem);line-height:1.06;color:#111827;max-width:920px;margin:12px 0 22px 0;">Transmisión, Equipos de Potencia y Tendidos de Media y Baja Tensión.</h1>
            <div class="ep-grid-2" style="margin-top:26px;">
              <div class="ep-photo-clean" style="height:290px;"><img src="${IMG.mtSunset}" alt="Tendidos eléctricos MT"></div>
              <div style="display:flex;flex-direction:column;justify-content:space-between;background:#FFFFFF;border:1px solid #E5E3DC;border-radius:18px;padding:28px;">
                <p style="font-size:1rem;color:#374151;line-height:1.7;">${INTRO.lead}</p>
                <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:18px;">
                  <a href="${WA_URL}" target="_blank" style="background:#C2410C;color:#FFF;padding:12px 22px;border-radius:8px;font-weight:700;">Solicitar Asesoramiento</a>
                  <a href="${PDF_URL}" download="${PDF_NAME}" style="border:1.5px solid #111827;color:#111827;padding:12px 20px;border-radius:8px;font-weight:700;">Descargar PDF</a>
                </div>
              </div>
            </div>
          </section>

          <section style="padding-top:40px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:22px;">
              <h2 style="font-family:'Playfair Display',serif;font-size:2rem;color:#111827;">Especificaciones de Catálogo</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:8px 15px;border-radius:8px;border:1px solid #111827;background:${tplState.filter === g.key ? '#111827' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#111827'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            ${prods.map(p => `
              <article class="p09-row">
                <div class="ep-cad-frame" style="height:155px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <div>
                  <span style="font-family:'JetBrains Mono',monospace;font-size:0.74rem;font-weight:800;color:#C2410C;">${p.code} · ${esc(p.tag)}</span>
                  <h3 style="font-family:'Playfair Display',serif;font-size:1.3rem;color:#111827;margin:4px 0 8px 0;">${esc(p.name)}</h3>
                  <p style="font-size:0.84rem;color:#4B5563;">${esc(p.description)}</p>
                </div>
                <ul style="list-style:none;font-size:0.8rem;color:#374151;display:flex;flex-direction:column;gap:5px;">
                  ${p.specs.slice(0, 4).map(s => `<li>— ${esc(s)}</li>`).join('')}
                </ul>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:8px;border:1px solid #111827;background:#FFF;color:#111827;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:8px;border:none;background:#C2410C;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                </div>
              </article>
            `).join('')}
          </section>
          ${quickQuoteSection({ accent: '#C2410C', titleColor: '#111827', shellBg: '#FFFFFF', shellBorder: '#E5E3DC' })}
        </div>
        ${cleanFooter({ accent: '#FB923C', bg: '#111827' })}
      </div>
    `;
  }

  // 10: WAGO TECHNICAL PORTAL (Light Fixed Left Sidebar + Live Search)
  function renderP10() {
    const prods = getFilteredProducts(tplState.filter, tplState.p10Search);
    return `
      <div class="ep-tpl tpl-p10">
        <aside class="p10-sidebar">
          <div class="ep-brand">
            <img src="assets/logo.png" alt="Logo">
            <div class="ep-brand-text"><strong style="color:#0F172A;">ELECTRO<span style="color:#15803D">DUCTOS</span></strong><small style="color:#475569;">PORTAL TÉCNICO</small></div>
          </div>
          <input type="search" id="p10-search-input" value="${esc(tplState.p10Search)}" placeholder="Buscar código, ej. PST..." style="width:100%;padding:10px 12px;border-radius:10px;border:1.5px solid #CBD5E1;background:#F8FAFC;color:#0F172A;font-size:0.84rem;">
          <div>
            <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.1em;color:#64748B;font-weight:800;margin-bottom:8px;">Categorías</div>
            ${GROUPS.map(g => {
              const cnt = g.key === 'all' ? getProducts().length : getProducts().filter(x => x.group === g.key).length;
              return `<button type="button" data-filter="${g.key}" style="width:100%;text-align:left;padding:10px 12px;border-radius:10px;border:none;margin-bottom:4px;background:${tplState.filter === g.key ? '#15803D' : 'transparent'};color:${tplState.filter === g.key ? '#FFF' : '#1E293B'};font-weight:700;font-size:0.84rem;display:flex;justify-content:space-between;"><span>${g.label.replace(/\s*\(\d+\)/, '')}</span><span>${cnt}</span></button>`;
            }).join('')}
          </div>
          <div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;border-top:1px solid #E2E8F0;padding-top:16px;">
            <a href="#ep-cotizador" style="padding:10px;border-radius:10px;background:#15803D;color:#FFF;font-weight:700;font-size:0.82rem;text-align:center;">Cotizador Rápido →</a>
            <button type="button" data-action="telemetry" style="padding:10px;border-radius:10px;border:1px solid #15803D;background:#F0FDF4;color:#15803D;font-weight:700;font-size:0.82rem;">⚡ Telemedición SCADA</button>
            <a href="${PDF_URL}" download="${PDF_NAME}" style="padding:10px;border-radius:10px;background:#0F172A;color:#FFF;font-weight:700;font-size:0.82rem;text-align:center;">↓ Catálogo PDF</a>
          </div>
        </aside>

        <div class="p10-main">
          <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:20px;padding:28px;margin-bottom:26px;" class="ep-split-2">
            <div>
              <span style="color:#15803D;font-size:0.74rem;font-weight:800;letter-spacing:0.1em;">TRANSMISIÓN · POTENCIA · TENDIDOS MT / BT</span>
              <h1 style="font-size:clamp(1.8rem,3vw,2.5rem);color:#0F172A;margin:6px 0 10px 0;">Ingeniería Eléctrica y Pilares Homologados</h1>
              <p style="font-size:0.92rem;color:#475569;line-height:1.6;">${INTRO.lead}</p>
            </div>
            <div class="ep-photo-clean" style="height:230px;"><img src="${IMG.substation}" alt="Subestación eléctrica"></div>
          </div>

          <div class="ep-grid-2">
            ${prods.map(p => `
              <article style="background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-family:'JetBrains Mono',monospace;background:#DCFCE7;color:#166534;padding:4px 10px;border-radius:6px;font-size:0.76rem;">${p.code}</strong><span style="font-size:0.74rem;color:#64748B;">${esc(p.tag)}</span></div>
                <div class="ep-cad-frame" style="height:200px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <h3 style="font-size:1.06rem;color:#0F172A;">${esc(p.name)}</h3>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${p.specs.slice(0, 2).map(s => `<span style="font-size:0.74rem;background:#F1F5F9;color:#334155;padding:4px 9px;border-radius:6px;">${esc(s)}</span>`).join('')}</div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                  <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0F172A;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:8px;border:none;background:#15803D;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                </div>
              </article>
            `).join('')}
          </div>
          ${quickQuoteSection({ accent: '#15803D', titleColor: '#0F172A', shellBg: '#FFFFFF', shellBorder: '#E2E8F0' })}
        </div>
      </div>
    `;
  }

  // 11: IBERDROLA CLEAN GRID (White + Sage + Sticky Advisory Rail)
  function renderP11() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p11">
        ${cleanHeader({ accent: '#0F6A43', pill: true })}
        <div class="ep-container" style="padding-top:24px;">
          <section style="background:#FFFFFF;border:1px solid #D1E3D8;border-radius:28px;padding:38px;margin-bottom:30px;" class="ep-split-2">
            <div>
              <span style="display:inline-block;padding:6px 14px;border-radius:999px;background:#ECFDF5;color:#0F6A43;font-size:0.75rem;font-weight:800;margin-bottom:14px;">REDES MT / BT · EQUIPOS DE POTENCIA</span>
              <h1 style="font-size:clamp(2.1rem,3.8vw,3.3rem);line-height:1.08;color:#0D2B20;margin-bottom:14px;">Energía Confiable y Asesoramiento Técnico de Alta Experiencia</h1>
              <p style="font-size:0.98rem;color:#3F5E52;line-height:1.65;margin-bottom:22px;">${INTRO.lead}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid #0F6A43;background:${tplState.filter === g.key ? '#0F6A43' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#0F6A43'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-photo-clean" style="height:340px;border-radius:22px;"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
          </section>

          <div class="p11-body">
            <div class="ep-grid-2">
              ${prods.map(p => `
                <article style="background:#FFF;border-radius:22px;padding:20px;border:1px solid #D1E3D8;display:flex;flex-direction:column;gap:12px;">
                  <div class="ep-cad-frame" style="height:205px;border-radius:16px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                  <span style="font-size:0.74rem;font-weight:800;color:#0F6A43;">${p.code} · ${esc(p.tag)}</span>
                  <h3 style="font-size:1.06rem;color:#0D2B20;">${esc(p.name)}</h3>
                  <p style="font-size:0.82rem;color:#4B6B5F;">${esc(p.specs[0] || '')}</p>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                    <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:999px;border:1px solid #B7D6C4;background:#F2F7F4;color:#0D2B20;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                    <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:999px;border:none;background:#0F6A43;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                  </div>
                </article>
              `).join('')}
            </div>

            <aside class="p11-aside">
              <div style="font-size:0.72rem;font-weight:800;color:#0F6A43;text-transform:uppercase;margin-bottom:6px;">Asesoramiento de Ingeniería</div>
              <h3 style="font-size:1.28rem;color:#0D2B20;margin-bottom:10px;">¿Proyectás un tendido MT/BT o subestación?</h3>
              <p style="font-size:0.84rem;color:#4B6B5F;line-height:1.55;margin-bottom:18px;">Acompañamos tu obra con planos homologados, equipos de potencia y despacho desde La Calera.</p>
              <a href="${WA_URL}" target="_blank" style="display:block;text-align:center;background:#16A34A;color:#FFF;padding:12px;border-radius:999px;font-weight:800;margin-bottom:10px;">Hablar por WhatsApp</a>
              <a href="${PDF_URL}" download="${PDF_NAME}" style="display:block;text-align:center;background:#0D2B20;color:#FFF;padding:12px;border-radius:999px;font-weight:700;font-size:0.84rem;">Descargar Catálogo PDF</a>
            </aside>
          </div>
          ${quickQuoteSection({ accent: '#0F6A43', titleColor: '#0D2B20', shellBg: '#FFFFFF', shellBorder: '#D1E3D8', pill: true })}
        </div>
        ${cleanFooter({ accent: '#4ADE80', bg: '#0D2B20' })}
      </div>
    `;
  }

  // 12: ACORDEÓN EJECUTIVO (PRESERVED EXACTLY AS USER REQUESTED!)
  function renderP12() {
    const prods = getFilteredProducts(tplState.filter);
    if (prods.length && !prods.some(p => p.id === tplState.p12OpenId)) tplState.p12OpenId = prods[0].id;
    return `
      <div class="ep-tpl tpl-p12">
        <header style="background:#FFF;border-bottom:1px solid #CBD5E1;padding:14px 0;">
          <div class="ep-container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
            <div class="ep-brand">
              <img src="assets/logo.png" alt="Logo">
              <div class="ep-brand-text"><strong style="color:#0F172A;">ELECTRO<span style="color:#2563EB">DUCTOS</span></strong><small style="color:#475569;">INGENIERÍA &amp; ESPECIFICACIONES</small></div>
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <a href="#ep-cotizador" style="padding:9px 14px;border-radius:8px;color:#2563EB;font-weight:800;font-size:0.82rem;">Cotizador Rápido</a>
              <button type="button" data-action="telemetry" style="padding:9px 16px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0F172A;font-weight:700;font-size:0.82rem;">Telemedición</button>
              <a href="${PDF_URL}" download="${PDF_NAME}" style="padding:9px 16px;border-radius:8px;background:#0F172A;color:#FFF;font-weight:700;font-size:0.82rem;">↓ Catálogo PDF</a>
            </div>
          </div>
        </header>

        <div class="ep-container" style="padding-top:26px;">
          ${lightIntroSplit({ accent: '#2563EB', photo: IMG.substation, caption: 'Montaje de subestaciones y equipos de potencia MT/BT', cardBg: '#FFFFFF', border: '#CBD5E1' })}

          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;margin:12px 0 22px 0;">
            <div>
              <span style="font-family:'JetBrains Mono',monospace;font-size:0.74rem;color:#2563EB;font-weight:700;">FICHERO EXPANDIBLE · 10 MODELOS</span>
              <h2 style="font-size:2rem;color:#0F172A;">Hacé clic en cada fila para ver el plano y componentes</h2>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:10px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#2563EB' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#0F172A'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
            </div>
          </div>

          ${prods.map((p, i) => {
            const isOpen = tplState.p12OpenId === p.id;
            return `
              <div class="p12-acc-item ${isOpen ? 'open' : ''}">
                <button type="button" class="p12-acc-head" data-acc-toggle="${p.id}">
                  <span style="font-family:'JetBrains Mono',monospace;color:#64748B;font-weight:700;">${String(i + 1).padStart(2, '0')}</span>
                  <span style="font-family:'JetBrains Mono',monospace;background:#EFF6FF;color:#2563EB;padding:4px 10px;border-radius:6px;font-weight:700;font-size:0.8rem;text-align:center;">${p.code}</span>
                  <div><strong style="font-size:1.04rem;display:block;color:#0F172A;">${esc(p.name)}</strong><span style="font-size:0.78rem;color:#64748B;">${esc(p.tag)}</span></div>
                  <span style="font-size:0.78rem;color:#475569;font-weight:600;">${esc((p.specs[0] || '').slice(0, 42))}</span>
                  <span style="width:34px;height:34px;border-radius:50%;background:${isOpen ? '#2563EB' : '#F1F5F9'};color:${isOpen ? '#FFF' : '#0F172A'};display:inline-flex;align-items:center;justify-content:center;font-weight:800;">${isOpen ? '−' : '+'}</span>
                </button>
                <div class="p12-acc-body">
                  <div class="ep-cad-frame" style="height:255px;background:#F8FAFC;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                  <div>
                    <div style="font-size:0.72rem;font-weight:800;color:#2563EB;text-transform:uppercase;margin-bottom:8px;">Especificaciones</div>
                    <p style="font-size:0.85rem;color:#475569;margin-bottom:10px;">${esc(p.description)}</p>
                    <ul style="list-style:none;display:flex;flex-direction:column;gap:5px;font-size:0.82rem;color:#1E293B;">${p.specs.map(s => `<li>✓ ${esc(s)}</li>`).join('')}</ul>
                  </div>
                  <div style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
                    <div>
                      <div style="font-size:0.72rem;font-weight:800;color:#0F172A;text-transform:uppercase;margin-bottom:8px;">Componentes</div>
                      <ul style="list-style:none;display:flex;flex-direction:column;gap:4px;font-size:0.8rem;color:#475569;">${(p.components || []).map(c => `<li>• ${esc(c)}</li>`).join('')}</ul>
                    </div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                      <button type="button" data-modal="${p.id}" style="padding:11px;border-radius:8px;border:1px solid #0F172A;background:#FFF;color:#0F172A;font-weight:700;font-size:0.8rem;">Ver Plano Full</button>
                      <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:11px;border-radius:8px;border:none;background:#2563EB;color:#FFF;font-weight:700;font-size:0.8rem;">Cotizar</button>
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
          ${quickQuoteSection({ accent: '#2563EB', titleColor: '#0F172A', shellBg: '#FFFFFF', shellBorder: '#CBD5E1' })}
        </div>
        ${cleanFooter({ accent: '#38BDF8', bg: '#0F172A' })}
      </div>
    `;
  }

  // 13: HILTI PRO PORTALS (White + 3 Large Visual Category Portals + Red Accent)
  function renderP13() {
    const prods = getFilteredProducts(tplState.filter);
    const portals = [
      { key: 'aerea', title: 'Acometida Aérea', sub: 'PAM1U · PAM2U · PAT1U', img: 'assets/catalogo/pilares/pam1u.png', count: '3 Modelos' },
      { key: 'subterranea', title: 'Acometida Subterránea', sub: 'PST1U · PST2U · PST2U-CT · PST2U-1', img: 'assets/catalogo/pilares/pst2u-1.png', count: '4 Modelos' },
      { key: 'cajas', title: 'Cajas & Subestación 630 kVA', sub: 'CBP-DIST · CSF-160 · SET-630', img: 'assets/catalogo/pilares/set-630kva.png', count: '3 Modelos' }
    ];
    return `
      <div class="ep-tpl tpl-p13">
        ${cleanHeader({ accent: '#D2051E', sub: 'PROVEEDOR INDUSTRIAL MT/BT' })}
        <div class="ep-container" style="padding-top:32px;">
          <section style="background:#FFFFFF;border:1px solid #E5E7EB;border-radius:20px;padding:34px;margin-bottom:26px;" class="ep-split-2">
            <div>
              <span style="color:#D2051E;font-size:0.75rem;font-weight:800;letter-spacing:0.1em;">TRANSMISIÓN · POTENCIA · OBRA ELÉCTRICA</span>
              <h1 style="font-size:clamp(2.1rem,3.8vw,3.2rem);line-height:1.06;color:#111827;margin:10px 0 14px 0;">Equipos de Potencia, Tendidos MT/BT y Pilares Listos para Obra</h1>
              <p style="font-size:0.96rem;color:#4B5563;line-height:1.65;">${INTRO.lead}</p>
            </div>
            <div class="ep-photo-clean" style="height:290px;"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
          </section>

          <div class="ep-grid-3" style="margin-bottom:28px;">
            ${portals.map(pt => `
              <button type="button" class="p13-portal ${tplState.filter === pt.key ? 'active' : ''}" data-filter="${tplState.filter === pt.key ? 'all' : pt.key}">
                <div class="ep-cad-frame" style="height:88px;padding:6px;"><img src="${pt.img}" alt="${pt.title}"></div>
                <div>
                  <span style="font-size:0.72rem;font-weight:800;color:#D2051E;text-transform:uppercase;">${pt.count} ${tplState.filter === pt.key ? '· ACTIVO' : ''}</span>
                  <strong style="display:block;font-size:1.05rem;color:#111827;margin:3px 0;">${pt.title}</strong>
                  <span style="font-size:0.76rem;color:#6B7280;">${pt.sub}</span>
                </div>
              </button>
            `).join('')}
          </div>

          <div class="ep-grid-3">
            ${prods.map(p => `
              <article style="background:#FFF;border:1px solid #E5E7EB;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;font-weight:800;"><span style="color:#D2051E;">${p.code}</span><span style="color:#6B7280;">${esc(p.tag)}</span></div>
                <div class="ep-cad-frame" style="height:205px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <h3 style="font-size:1.04rem;color:#111827;">${esc(p.name)}</h3>
                <ul style="list-style:none;font-size:0.8rem;color:#4B5563;display:flex;flex-direction:column;gap:4px;">${p.specs.slice(0, 3).map(s => `<li>• ${esc(s)}</li>`).join('')}</ul>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                  <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:8px;border:1px solid #D1D5DB;background:#F9FAFB;color:#111827;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:8px;border:none;background:#D2051E;color:#FFF;font-weight:700;font-size:0.8rem;">Cotizar</button>
                </div>
              </article>
            `).join('')}
          </div>
          ${quickQuoteSection({ accent: '#D2051E', titleColor: '#111827', shellBg: '#FFFFFF', shellBorder: '#E5E7EB' })}
        </div>
        ${cleanFooter({ accent: '#F87171', bg: '#111827' })}
      </div>
    `;
  }

  // 14: CRISTAL ÁRTICO MODERNO (PRESERVED EXACTLY AS USER REQUESTED!)
  function renderP14() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p14">
        <div class="ep-container" style="padding-top:18px;">
          <header class="p14-glass" style="padding:12px 22px;display:flex;justify-content:space-between;align-items:center;border-radius:999px;">
            <div class="ep-brand">
              <img src="assets/logo.png" alt="Logo">
              <div class="ep-brand-text"><strong style="color:#0F172A;">ELECTRO<span style="color:#4F46E5">DUCTOS</span></strong><small style="color:#475569;">REDES MT / BT</small></div>
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <a href="#ep-cotizador" style="padding:8px 14px;border-radius:999px;color:#2563EB;font-weight:800;font-size:0.8rem;">Cotizador</a>
              <button type="button" data-action="telemetry" style="padding:8px 16px;border-radius:999px;border:1px solid rgba(79,70,229,0.3);background:rgba(255,255,255,0.75);color:#4F46E5;font-weight:700;font-size:0.8rem;">Telemedición</button>
              <a href="${PDF_URL}" download="${PDF_NAME}" style="padding:8px 18px;border-radius:999px;background:linear-gradient(90deg,#2563EB,#7C3AED);color:#FFF;font-weight:700;font-size:0.8rem;">Catálogo PDF</a>
            </div>
          </header>

          <section class="p14-glass p14-hero-grid" style="padding:40px;margin:22px 0 34px 0;">
            <div>
              <span style="display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(59,130,246,0.12);color:#2563EB;font-weight:700;font-size:0.75rem;margin-bottom:14px;">TRANSMISIÓN · POTENCIA · ASESORAMIENTO MT/BT</span>
              <h1 style="font-size:clamp(2.1rem,3.9vw,3.4rem);line-height:1.06;margin-bottom:14px;color:#0F172A;">Tendidos Eléctricos y Pilares con <span style="background:linear-gradient(90deg,#2563EB,#7C3AED);-webkit-background-clip:text;background-clip:text;color:transparent;">Ingeniería Moderna</span></h1>
              <p style="color:#475569;margin-bottom:22px;">${INTRO.lead}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid rgba(59,130,246,0.28);background:${tplState.filter === g.key ? 'linear-gradient(90deg,#2563EB,#7C3AED)' : 'rgba(255,255,255,0.8)'};color:${tplState.filter === g.key ? '#FFF' : '#1E293B'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-photo-clean" style="height:310px;border-radius:20px;box-shadow:0 20px 44px rgba(59,130,246,0.16);"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
          </section>

          <div class="p14-stagger">
            ${prods.map(p => `
              <article class="p14-glass p14-card" style="padding:24px;display:flex;flex-direction:column;gap:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="padding:4px 12px;border-radius:999px;background:rgba(59,130,246,0.12);color:#2563EB;font-weight:800;font-size:0.75rem;">${p.code}</span>
                  <span style="font-size:0.76rem;color:#64748B;font-weight:600;">${esc(p.tag)}</span>
                </div>
                <div class="ep-cad-frame" style="height:225px;border-radius:16px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <h3 style="font-size:1.2rem;color:#0F172A;">${esc(p.name)}</h3>
                <p style="font-size:0.86rem;color:#475569;">${esc(p.description)}</p>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto;">
                  <button type="button" data-modal="${p.id}" style="padding:11px;border-radius:14px;border:1px solid rgba(59,130,246,0.3);background:rgba(255,255,255,0.88);color:#1E293B;font-weight:700;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:11px;border-radius:14px;border:none;background:linear-gradient(90deg,#2563EB,#7C3AED);color:#FFF;font-weight:700;">Consultar</button>
                </div>
              </article>
            `).join('')}
          </div>
          ${quickQuoteSection({ accent: '#2563EB', titleColor: '#0F172A', glass: true, pill: true, btnBg: 'linear-gradient(90deg,#2563EB,#7C3AED)' })}
        </div>
        ${cleanFooter({ accent: '#60A5FA', bg: '#0F172A' })}
      </div>
    `;
  }

  // 15: FRONIUS ENERGY ARCHITECTURE (Platinum + Alternating White Rows)
  function renderP15() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p15">
        ${cleanHeader({ accent: '#DC2626', pill: true })}
        <div class="ep-container">
          ${lightIntroSplit({ accent: '#DC2626', photo: IMG.mtSunset, caption: 'Tendidos de media tensión y asesoramiento técnico especializado', cardBg: '#FFFFFF', border: '#E5E7EB' })}

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
            <h2 style="font-size:2rem;color:#111827;">Portafolio de Ingeniería Alternado</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#DC2626' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#111827'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
            </div>
          </div>

          ${prods.map((p, i) => `
            <article class="p15-alt-card ${i % 2 === 1 ? 'rev' : ''}">
              <div class="p15-alt-media">
                <div class="ep-cad-frame" style="height:290px;border-radius:16px;background:#F9FAFB;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <span style="font-family:'JetBrains Mono',monospace;background:#FEF2F2;color:#DC2626;padding:4px 10px;border-radius:6px;font-weight:800;font-size:0.76rem;">${p.code}</span>
                  <span style="font-size:0.78rem;color:#6B7280;font-weight:600;">${esc(p.tag)}</span>
                </div>
                <h3 style="font-size:1.55rem;color:#111827;line-height:1.2;margin-bottom:10px;">${esc(p.name)}</h3>
                <p style="font-size:0.9rem;color:#4B5563;margin-bottom:14px;">${esc(p.description)}</p>
                <ul style="list-style:none;font-size:0.84rem;color:#1F2937;display:flex;flex-direction:column;gap:5px;margin-bottom:20px;">${p.specs.slice(0, 4).map(s => `<li>✓ ${esc(s)}</li>`).join('')}</ul>
                <div style="display:flex;gap:10px;">
                  <button type="button" data-modal="${p.id}" style="padding:11px 20px;border-radius:999px;border:1.5px solid #111827;background:#FFF;color:#111827;font-weight:700;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:11px 22px;border-radius:999px;border:none;background:#DC2626;color:#FFF;font-weight:700;">Consultar</button>
                </div>
              </div>
            </article>
          `).join('')}
          ${quickQuoteSection({ accent: '#DC2626', titleColor: '#111827', shellBg: '#FFFFFF', shellBorder: '#E5E7EB', pill: true })}
        </div>
        ${cleanFooter({ accent: '#EF4444', bg: '#111827' })}
      </div>
    `;
  }

  // 16: GE VERNOVA GRID MODERN (White + Forest Teal + 3-Model Interactive Hero Deck)
  function renderP16() {
    const prods = getFilteredProducts(tplState.filter);
    const deckModels = [getProducts()[0], getProducts()[3], getProducts()[9]].filter(Boolean);
    const activeDeck = deckModels[tplState.p16HeroIdx % deckModels.length] || deckModels[0];
    return `
      <div class="ep-tpl tpl-p16">
        ${cleanHeader({ accent: '#065F46', sub: 'GRID & POWER SOLUTIONS' })}
        <div style="background:#F0FDF9;border-bottom:1px solid #CCFBF1;padding:50px 0;">
          <div class="ep-container ep-split-2">
            <div>
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#CCFBF1;color:#065F46;font-size:0.75rem;font-weight:800;margin-bottom:14px;">TRANSMISIÓN · POTENCIA · REDES MT / BT</span>
              <h1 style="font-size:clamp(2.2rem,4vw,3.4rem);line-height:1.06;color:#0B1F1A;margin-bottom:14px;">Infraestructura de Potencia y Tendidos de Alta Confiabilidad</h1>
              <p style="font-size:0.98rem;color:#33544B;line-height:1.65;margin-bottom:24px;">${INTRO.lead}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid #065F46;background:${tplState.filter === g.key ? '#065F46' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#065F46'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>

            <div style="background:#FFFFFF;border:1.5px solid #99F6E4;border-radius:22px;padding:22px;box-shadow:0 20px 44px rgba(6,95,70,0.08);">
              <div style="font-size:0.72rem;font-weight:800;color:#065F46;margin-bottom:10px;text-transform:uppercase;">Modelos Insignia · Vista Rápida</div>
              <div style="display:flex;gap:6px;margin-bottom:14px;">
                ${deckModels.map((m, idx) => `<button type="button" data-p16-idx="${idx}" style="flex:1;padding:8px;border-radius:10px;border:1px solid #065F46;background:${idx === tplState.p16HeroIdx % deckModels.length ? '#065F46' : '#F0FDF9'};color:${idx === tplState.p16HeroIdx % deckModels.length ? '#FFF' : '#065F46'};font-family:'JetBrains Mono',monospace;font-weight:800;font-size:0.75rem;">${m.code}</button>`).join('')}
              </div>
              ${activeDeck ? `
                <div class="ep-cad-frame" style="height:220px;margin-bottom:12px;" data-modal="${activeDeck.id}"><img src="${activeDeck.image}" alt="${activeDeck.code}"></div>
                <strong style="display:block;font-size:1.05rem;color:#0B1F1A;margin-bottom:4px;">${esc(activeDeck.name)}</strong>
                <div style="font-size:0.8rem;color:#475569;">${esc(activeDeck.specs[0] || '')}</div>
              ` : ''}
            </div>
          </div>
        </div>

        <div class="ep-container">
          ${lightIntroSplit({ accent: '#065F46', photo: IMG.substation, caption: 'Montaje de equipos de potencia, celdas y centros de transformación', cardBg: '#F8FAFC', border: '#E2E8F0', reverse: true })}
          <div class="ep-grid-3">
            ${prods.map(p => `
              <article style="background:#FFF;border:1px solid #E2E8F0;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;font-weight:800;"><span style="color:#065F46;">${p.code}</span><span style="color:#0284C7;">${esc(p.tag)}</span></div>
                <div class="ep-cad-frame" style="height:205px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <h3 style="font-size:1.05rem;color:#0B1F1A;">${esc(p.name)}</h3>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                  <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0B1F1A;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:10px;border:none;background:#065F46;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                </div>
              </article>
            `).join('')}
          </div>
          ${quickQuoteSection({ accent: '#065F46', titleColor: '#0B1F1A', shellBg: '#F0FDF9', shellBorder: '#99F6E4', pill: true })}
        </div>
        ${cleanFooter({ accent: '#34D399', bg: '#062C22' })}
      </div>
    `;
  }

  // 17: LEGRAND B2B COTIZADOR (Crisp Light Hero + Live WhatsApp Quote Builder)
  function renderP17() {
    const allProds = getProducts();
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p17">
        ${cleanHeader({ accent: '#EB5B28', sub: 'DIVISIÓN OBRAS & LICITACIONES B2B' })}
        <div style="background:#FFFFFF;border-bottom:1px solid #DCE3EE;padding:48px 0;">
          <div class="ep-container ep-split-2">
            <div>
              <span style="display:inline-block;padding:5px 12px;border-radius:6px;background:#FFF7ED;color:#C2410C;font-size:0.75rem;font-weight:800;margin-bottom:12px;">TRANSMISIÓN · EQUIPOS DE POTENCIA · TENDIDOS MT / BT</span>
              <h1 style="font-size:clamp(2.1rem,3.9vw,3.2rem);line-height:1.08;color:#0F2D52;margin-bottom:14px;">Cotizá tu Obra Eléctrica y Pilares Normalizados al Instante</h1>
              <p style="font-size:0.98rem;color:#475569;line-height:1.65;margin-bottom:22px;">${INTRO.lead}</p>
              <div class="ep-photo-clean" style="height:215px;"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
            </div>

            <form class="p17-quote-box ep-quote-form" id="ep-cotizador">
              <div style="font-size:0.74rem;font-weight:800;color:#EB5B28;text-transform:uppercase;">Cotizador Rápido B2B</div>
              <h3 style="font-size:1.3rem;color:#0F2D52;">Presupuesto inmediato por WhatsApp</h3>
              <label style="font-size:0.8rem;font-weight:700;color:#1E293B;">Servicio o Modelo
                <select class="ep-q-model" style="margin-top:4px;">
                  <option value="Asesoramiento / Tendido Eléctrico MT-BT">Asesoramiento en Tendido Eléctrico MT/BT</option>
                  <option value="Instalación de Equipos de Potencia">Instalación de Equipos de Potencia</option>
                  ${allProds.map(p => `<option value="${esc(p.code)} - ${esc(p.name)}">${p.code} · ${esc(p.name)}</option>`).join('')}
                </select>
              </label>
              <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px;">
                <label style="font-size:0.8rem;font-weight:700;color:#1E293B;">Cantidad<input class="ep-q-qty" type="number" min="1" value="10" style="margin-top:4px;"></label>
                <label style="font-size:0.8rem;font-weight:700;color:#1E293B;">Localidad / Obra<input class="ep-q-city" type="text" placeholder="Ej. Córdoba" style="margin-top:4px;"></label>
              </div>
              <button type="submit" style="background:#EB5B28;color:#FFF;border:none;padding:13px;border-radius:10px;font-weight:800;font-size:0.9rem;margin-top:4px;">Enviar Cotización por WhatsApp →</button>
              <div style="font-size:0.76rem;color:#64748B;">Respuesta directa de ingeniería · Av. Perón 52, La Calera</div>
            </form>
          </div>
        </div>

        <section class="ep-container" style="padding-top:40px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:24px;">
            <h2 style="font-size:1.9rem;color:#0F2D52;">Catálogo Técnico Oficial (${prods.length})</h2>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:8px 15px;border-radius:8px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#0F2D52' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#0F2D52'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
            </div>
          </div>
          <div class="ep-grid-3">
            ${prods.map(p => `
              <article style="background:#FFF;border:1px solid #CBD5E1;border-top:4px solid #0F2D52;border-radius:12px;padding:20px;display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;justify-content:space-between;font-size:0.74rem;font-weight:800;"><span style="color:#0F2D52;">${p.code}</span><span style="color:#EB5B28;">${esc(p.tag)}</span></div>
                <div class="ep-cad-frame" style="height:200px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                <h3 style="font-size:1.04rem;color:#0F2D52;">${esc(p.name)}</h3>
                <ul style="list-style:none;font-size:0.8rem;color:#475569;display:flex;flex-direction:column;gap:4px;">${p.specs.slice(0, 3).map(s => `<li>• ${esc(s)}</li>`).join('')}</ul>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                  <button type="button" data-modal="${p.id}" style="padding:9px;border-radius:8px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0F2D52;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                  <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:9px;border-radius:8px;border:none;background:#0F2D52;color:#FFF;font-weight:700;font-size:0.8rem;">Cotizar</button>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
        ${cleanFooter({ accent: '#EB5B28', bg: '#0F2D52' })}
      </div>
    `;
  }

  // 18: VATTENFALL SCANDINAVIAN LIGHT
  function renderP18() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p18">
        ${cleanHeader({ accent: '#0B3B59', pill: true })}
        <div class="ep-container">
          <section style="padding:50px 0 28px 0;">
            <div style="display:grid;grid-template-columns:1.25fr 0.85fr;gap:36px;align-items:end;margin-bottom:32px;">
              <div>
                <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#FEF3C7;color:#92400E;font-size:0.74rem;font-weight:800;margin-bottom:12px;">INGENIERÍA NÓRDICA DE ALTA CLARIDAD</span>
                <h1 style="font-size:clamp(2.2rem,4.2vw,3.6rem);line-height:1.06;color:#0B2538;">Tendidos Eléctricos MT/BT y Equipos de Potencia</h1>
              </div>
              <p style="font-size:0.98rem;color:#475569;line-height:1.65;">${INTRO.lead}</p>
            </div>
            <div class="ep-photo-clean" style="height:400px;border-radius:24px;"><img src="${IMG.btDay}" alt="Tendidos eléctricos MT/BT"></div>
          </section>

          <div class="ep-grid-4" style="margin:26px 0 46px 0;">
            ${INTRO.pillars.map(pl => `<div style="background:#F7F9FC;border:1px solid #E2E8F0;border-radius:16px;padding:20px;"><strong style="color:#0B3B59;font-size:0.74rem;display:block;margin-bottom:5px;">${pl.code}</strong><div style="font-weight:800;font-size:1rem;color:#0B2538;margin-bottom:5px;">${pl.title}</div><div style="font-size:0.8rem;color:#475569;">${pl.desc}</div></div>`).join('')}
          </div>

          <section>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
              <h2 style="font-size:1.95rem;color:#0B2538;">Pilares Premoldeados y Subestaciones</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#0B3B59' : '#F7F9FC'};color:${tplState.filter === g.key ? '#FFF' : '#0B3B59'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-grid-2">
              ${prods.map(p => `
                <article class="p18-hcard">
                  <div class="ep-cad-frame" style="height:195px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;font-weight:800;color:#0B3B59;background:#E0F2FE;padding:3px 9px;border-radius:6px;">${p.code}</span><span style="font-size:0.72rem;color:#B45309;font-weight:700;">${esc(p.tag)}</span></div>
                    <h3 style="font-size:1.05rem;color:#0B2538;">${esc(p.name)}</h3>
                    <p style="font-size:0.8rem;color:#475569;">${esc(p.specs[0] || '')}</p>
                    <div style="display:flex;gap:8px;margin-top:6px;">
                      <button type="button" data-modal="${p.id}" style="flex:1;padding:9px;border-radius:999px;border:1px solid #CBD5E1;background:#FFF;color:#0B3B59;font-weight:700;font-size:0.78rem;">Ver Plano</button>
                      <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="flex:1;padding:9px;border-radius:999px;border:none;background:#0B3B59;color:#FFF;font-weight:700;font-size:0.78rem;">Consultar</button>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#0B3B59', titleColor: '#0B2538', shellBg: '#F7F9FC', shellBorder: '#E2E8F0', pill: true })}
        </div>
        ${cleanFooter({ accent: '#F59E0B', bg: '#0B3B59' })}
      </div>
    `;
  }

  // 19: KUKA / BOSCH REXROTH PRECISION (Aluminum + Electroductos Orange + Asymmetric Bento)
  function renderP19() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p19">
        ${cleanHeader({ accent: '#EB5B28', sub: 'POTENCIA & PREMOLDEADO' })}
        <div class="ep-container">
          ${lightIntroSplit({ accent: '#EB5B28', photo: IMG.substation, caption: 'Subestaciones, equipos de potencia y tendidos eléctricos MT/BT', cardBg: '#FFFFFF', border: '#DCE2EA' })}

          <section style="padding-top:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:24px;">
              <div><span style="color:#EB5B28;font-size:0.74rem;font-weight:800;letter-spacing:0.12em;">CATÁLOGO BENTO DE INGENIERÍA</span><h2 style="font-size:2rem;color:#141923;">Modelos Homologados</h2></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:10px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#EB5B28' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#141923'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="p19-bento-cat">
              ${prods.map(p => `
                <article class="p19-bcard">
                  <div class="ep-cad-frame" style="height:220px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                  <div style="display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:0.74rem;"><span style="color:#EB5B28;font-weight:800;">${p.code}</span><span style="color:#64748B;">${esc(p.tag)}</span></div>
                    <h3 style="font-size:1.12rem;color:#141923;">${esc(p.name)}</h3>
                    <p style="font-size:0.83rem;color:#475569;">${esc(p.description)}</p>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                      <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#141923;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                      <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:10px;border:none;background:#EB5B28;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                    </div>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#EB5B28', titleColor: '#141923', shellBg: '#FFFFFF', shellBorder: '#DCE2EA' })}
        </div>
        ${cleanFooter({ accent: '#EB5B28', bg: '#141923' })}
      </div>
    `;
  }

  // 20: VERCEL / FRAMER LIGHT BENTO OS (12-Col Light Bento Grid)
  function renderP20() {
    const prods = getFilteredProducts(tplState.filter);
    return `
      <div class="ep-tpl tpl-p20">
        ${cleanHeader({ accent: '#2563EB', pill: true })}
        <div class="ep-container">
          <section class="p20-bento">
            <div class="p20-tile" style="grid-column:span 7;display:flex;flex-direction:column;justify-content:space-between;gap:18px;">
              <div>
                <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#EFF6FF;color:#2563EB;font-size:0.74rem;font-weight:800;margin-bottom:14px;">TRANSMISIÓN · POTENCIA · TENDIDOS MT / BT</span>
                <h1 style="font-size:clamp(2.1rem,3.8vw,3.3rem);line-height:1.06;color:#0F172A;margin-bottom:14px;">Ingeniería Eléctrica y Pilares Premoldeados de Precisión</h1>
                <p style="color:#475569;font-size:0.96rem;line-height:1.65;">${INTRO.lead}</p>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="#p20-cat" style="background:#0F172A;color:#FFF;padding:12px 22px;border-radius:12px;font-weight:700;">Ver los 10 Modelos ↓</a>
                <a href="${WA_URL}" target="_blank" style="background:#EFF6FF;color:#2563EB;padding:12px 22px;border-radius:12px;font-weight:700;">Asesoramiento Técnico</a>
              </div>
            </div>

            <div class="p20-tile" style="grid-column:span 5;padding:14px;display:flex;flex-direction:column;gap:10px;">
              <div class="ep-photo-clean" style="height:290px;border-radius:16px;"><img src="${IMG.mtSunset}" alt="Tendidos MT al atardecer"></div>
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;padding:0 6px;"><strong style="color:#0F172A;">Tendidos Eléctricos MT / BT</strong><span style="color:#2563EB;font-weight:700;">Córdoba · Argentina</span></div>
            </div>

            <div class="p20-tile" style="grid-column:span 3;"><strong style="font-size:2rem;color:#2563EB;display:block;">630 kVA</strong><div style="font-weight:800;margin:4px 0;color:#0F172A;">Equipos de Potencia</div><div style="font-size:0.8rem;color:#64748B;">Subestaciones, celdas y gabinetes.</div></div>
            <div class="p20-tile" style="grid-column:span 5;display:flex;justify-content:space-between;align-items:center;gap:14px;"><div><span style="font-size:0.72rem;font-weight:800;color:#2563EB;">SCADA · IoT</span><h3 style="font-size:1.2rem;color:#0F172A;margin:4px 0;">Telemedición Cooperativas</h3><p style="font-size:0.82rem;color:#64748B;">Monitoreo de transformadores y redes.</p></div><button type="button" data-action="telemetry" style="background:#0F172A;color:#FFF;border:none;padding:11px 16px;border-radius:12px;font-weight:700;white-space:nowrap;">Abrir Panel →</button></div>
            <a href="${PDF_URL}" download="${PDF_NAME}" class="p20-tile" style="grid-column:span 4;background:#2563EB;color:#FFF;border-color:#2563EB;display:flex;flex-direction:column;justify-content:space-between;"><span style="font-size:0.72rem;font-weight:700;opacity:0.85;">CATÁLOGO OFICIAL V2</span><div><strong style="font-size:1.3rem;display:block;">Descargar PDF Completo</strong><span style="font-size:0.82rem;opacity:0.9;">10 planos técnicos normalizados ↓</span></div></a>
          </section>

          <section id="p20-cat">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:22px;">
              <h2 style="font-size:1.95rem;color:#0F172A;">Catálogo de Productos</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${GROUPS.map(g => `<button type="button" data-filter="${g.key}" style="padding:9px 16px;border-radius:999px;border:1px solid #CBD5E1;background:${tplState.filter === g.key ? '#0F172A' : '#FFF'};color:${tplState.filter === g.key ? '#FFF' : '#0F172A'};font-weight:700;font-size:0.8rem;">${g.label}</button>`).join('')}
              </div>
            </div>
            <div class="ep-grid-3">
              ${prods.map(p => `
                <article style="background:#FFF;border:1px solid #E2E8F0;border-radius:20px;padding:20px;display:flex;flex-direction:column;gap:12px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-family:'JetBrains Mono',monospace;background:#EFF6FF;color:#2563EB;padding:4px 10px;border-radius:999px;font-weight:800;font-size:0.74rem;">${p.code}</span><span style="font-size:0.74rem;color:#64748B;">${esc(p.tag)}</span></div>
                  <div class="ep-cad-frame" style="height:205px;" data-modal="${p.id}"><img src="${p.image}" alt="${p.code}"></div>
                  <h3 style="font-size:1.05rem;color:#0F172A;">${esc(p.name)}</h3>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;">${(p.components || []).slice(0, 2).map(c => `<span style="font-size:0.72rem;background:#F1F5F9;color:#334155;padding:4px 8px;border-radius:6px;">${esc(c)}</span>`).join('')}</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
                    <button type="button" data-modal="${p.id}" style="padding:10px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#0F172A;font-weight:700;font-size:0.8rem;">Ver Plano</button>
                    <button type="button" data-wa-code="${esc(p.code)}" data-wa-name="${esc(p.name)}" style="padding:10px;border-radius:10px;border:none;background:#2563EB;color:#FFF;font-weight:700;font-size:0.8rem;">Consultar</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          ${quickQuoteSection({ accent: '#2563EB', titleColor: '#0F172A', shellBg: '#FFFFFF', shellBorder: '#E2E8F0', pill: true })}
        </div>
        ${cleanFooter({ accent: '#60A5FA', bg: '#0F172A' })}
      </div>
    `;
  }

  const RENDERERS = {
    p01: renderP01, p02: renderP02, p03: renderP03, p04: renderP04, p05: renderP05,
    p06: renderP06, p07: renderP07, p08: renderP08, p09: renderP09, p10: renderP10,
    p11: renderP11, p12: renderP12, p13: renderP13, p14: renderP14, p15: renderP15,
    p16: renderP16, p17: renderP17, p18: renderP18, p19: renderP19, p20: renderP20
  };

  function ensureStage() {
    let stage = document.getElementById('ep-template-stage');
    if (!stage) {
      stage = document.createElement('div');
      stage.id = 'ep-template-stage';
      document.body.insertBefore(stage, document.body.firstChild);
    }
    return stage;
  }

  function bindStageEvents(stage) {
    stage.querySelectorAll('[data-modal]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof window.openTechnicalModal === 'function') window.openTechnicalModal(el.getAttribute('data-modal'));
      });
    });

    stage.querySelectorAll('[data-wa-code]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof window.contactViaWhatsApp === 'function') {
          window.contactViaWhatsApp(el.getAttribute('data-wa-code'), el.getAttribute('data-wa-name'));
        }
      });
    });

    stage.querySelectorAll('[data-filter]').forEach(el => {
      el.addEventListener('click', () => {
        tplState.filter = el.getAttribute('data-filter') || 'all';
        renderActiveTemplate();
      });
    });

    stage.querySelectorAll('[data-action="telemetry"]').forEach(el => {
      el.addEventListener('click', openTelemetryOverlay);
    });

    stage.querySelectorAll('[data-select-prod]').forEach(el => {
      el.addEventListener('click', () => {
        tplState.selectedProdId = el.getAttribute('data-select-prod');
        renderActiveTemplate();
      });
    });

    stage.querySelectorAll('[data-p04-view]').forEach(el => {
      el.addEventListener('click', () => { tplState.p04View = el.getAttribute('data-p04-view'); renderActiveTemplate(); });
    });

    const p04Search = stage.querySelector('#p04-search-input');
    if (p04Search) {
      p04Search.addEventListener('input', (e) => {
        tplState.p04Search = e.target.value || '';
        const pos = e.target.selectionStart;
        renderActiveTemplate();
        const next = document.getElementById('p04-search-input');
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }

    const p10Search = stage.querySelector('#p10-search-input');
    if (p10Search) {
      p10Search.addEventListener('input', (e) => {
        tplState.p10Search = e.target.value || '';
        const pos = e.target.selectionStart;
        renderActiveTemplate();
        const next = document.getElementById('p10-search-input');
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }

    stage.querySelectorAll('[data-p08-tab]').forEach(el => {
      el.addEventListener('click', () => { tplState.p08Tab = Number(el.getAttribute('data-p08-tab')) || 0; renderActiveTemplate(); });
    });

    stage.querySelectorAll('[data-rail-scroll]').forEach(el => {
      el.addEventListener('click', () => {
        const rail = document.getElementById('p05-rail');
        if (rail) rail.scrollBy({ left: Number(el.getAttribute('data-rail-scroll')), behavior: 'smooth' });
      });
    });

    stage.querySelectorAll('[data-acc-toggle]').forEach(el => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-acc-toggle');
        tplState.p12OpenId = tplState.p12OpenId === target ? '' : target;
        renderActiveTemplate();
      });
    });

    stage.querySelectorAll('[data-p16-idx]').forEach(el => {
      el.addEventListener('click', () => { tplState.p16HeroIdx = Number(el.getAttribute('data-p16-idx')) || 0; renderActiveTemplate(); });
    });

    stage.querySelectorAll('.ep-quote-form').forEach(qForm => {
      qForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const model = (qForm.querySelector('.ep-q-model') || {}).value || 'Asesoramiento MT/BT';
        const qty = (qForm.querySelector('.ep-q-qty') || {}).value || '1';
        const city = (qForm.querySelector('.ep-q-city') || {}).value || 'sin especificar';
        const msg = `Hola Electroductos de Argentina, solicito cotización / asesoramiento:\n• Ítem: ${model}\n• Cantidad: ${qty}\n• Localidad / Obra: ${city}`;
        window.open(`https://wa.me/5493516336043?text=${encodeURIComponent(msg)}`, '_blank');
      });
    });
  }

  function renderActiveTemplate() {
    const stage = ensureStage();
    const tel = document.getElementById('telemedicion');
    if (tel) tel.classList.remove('active');
    document.body.classList.remove('no-scroll');

    if (activeId === 'p00') {
      document.body.classList.remove('ep-template-active');
      document.body.setAttribute('data-proposal', 'p00');
      stage.innerHTML = '';
      return;
    }

    document.body.classList.add('ep-template-active');
    document.body.setAttribute('data-proposal', activeId);

    const renderer = RENDERERS[activeId] || RENDERERS.p01;
    stage.innerHTML = renderer();
    bindStageEvents(stage);
  }

  /* ========================================================================
     STUDIO SWITCHER & FILTER BAR
     ======================================================================== */
  function getFilteredProposals() {
    const q = searchQuery.trim().toLowerCase();
    return PROPOSALS.filter(p => {
      if (activeCategory === 'all' && p.id === 'p00' && !q) return false;
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.layoutTag.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.num.includes(q)
      );
    });
  }

  function applyProposal(id, scrollTop = true) {
    const prop = PROPOSALS.find(p => p.id === id) || PROPOSALS[0];
    activeId = prop.id;
    if (prop.id !== 'p00') lastNonOriginalId = prop.id;

    renderActiveTemplate();

    try {
      localStorage.setItem('electroductos_proposal_v4', prop.id);
      const url = new URL(window.location.href);
      url.searchParams.set('propuesta', prop.id);
      window.history.replaceState({}, '', url.toString());
    } catch (_) {}

    renderStudioUI();
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function cycleProposal(dir) {
    let list = getFilteredProposals();
    if (!list.length) list = PROPOSALS.filter(p => p.id !== 'p00');
    const idx = list.findIndex(p => p.id === activeId);
    const nextIdx = idx === -1 ? 0 : (idx + dir + list.length) % list.length;
    applyProposal(list[nextIdx].id, true);
  }

  function buildStudioUI() {
    if (document.getElementById('ep-studio-root')) return;
    const root = document.createElement('div');
    root.id = 'ep-studio-root';
    root.innerHTML = `
      <div class="ep-drawer" id="ep-studio-drawer" role="dialog" aria-label="Selector de 20 plantillas internacionales">
        <div class="ep-drawer-header">
          <div class="ep-drawer-top">
            <div class="ep-drawer-heading">
              <h3>20 Plantillas Internacionales de Alto Contraste · Electroductos</h3>
              <p>12 y 14 conservadas intactas + 18 nuevas inspiradas en líderes globales (Schneider, ABB, Ørsted, Vestas, Rittal, Hilti, Stripe, Eaton, etc.).</p>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <input type="search" id="ep-search-input" class="ep-search-input" placeholder="Buscar (schneider, abb, apple, rittal)...">
              <button type="button" class="ep-dock-btn" id="ep-drawer-close" title="Cerrar">✕</button>
            </div>
          </div>
          <div class="ep-cat-filters" id="ep-cat-filters"></div>
        </div>
        <div class="ep-drawer-grid" id="ep-drawer-grid"></div>
        <div class="ep-drawer-footer">
          <span id="ep-drawer-count">Mostrando 20 plantillas</span>
          <span>Teclas ← / → para recorrer · Esc cerrar panel · Cambios 100% locales</span>
        </div>
      </div>

      <div class="ep-dock" id="ep-studio-dock">
        <button type="button" class="ep-dock-btn ep-dock-hideable" id="ep-prev-btn" title="Plantilla anterior (←)">‹</button>
        <button type="button" class="ep-dock-current ep-dock-hideable" id="ep-current-pill" title="Abrir selector">
          <span class="ep-dock-swatches" id="ep-dock-swatches"></span>
          <span class="ep-dock-label">
            <span class="ep-dock-title" id="ep-dock-title">01 · Schneider Electric Clean</span>
            <span class="ep-dock-sub" id="ep-dock-sub">Hero Split Blanco + Grilla Verde</span>
          </span>
        </button>
        <button type="button" class="ep-dock-btn ep-dock-hideable" id="ep-next-btn" title="Plantilla siguiente (→)">›</button>
        <button type="button" class="ep-dock-btn ep-accent ep-dock-hideable" id="ep-toggle-drawer-btn">Filtrar (20)</button>
        <button type="button" class="ep-dock-btn ep-dock-hideable" id="ep-compare-original-btn">Original</button>
        <button type="button" class="ep-dock-btn" id="ep-minimize-btn" title="Minimizar">—</button>
      </div>
    `;
    document.body.appendChild(root);

    document.getElementById('ep-prev-btn').addEventListener('click', () => cycleProposal(-1));
    document.getElementById('ep-next-btn').addEventListener('click', () => cycleProposal(1));

    const toggleDrawer = () => { drawerOpen = !drawerOpen; renderStudioUI(); };
    document.getElementById('ep-current-pill').addEventListener('click', toggleDrawer);
    document.getElementById('ep-toggle-drawer-btn').addEventListener('click', toggleDrawer);
    document.getElementById('ep-drawer-close').addEventListener('click', () => { drawerOpen = false; renderStudioUI(); });
    document.getElementById('ep-compare-original-btn').addEventListener('click', () => applyProposal(activeId === 'p00' ? lastNonOriginalId : 'p00', true));
    document.getElementById('ep-minimize-btn').addEventListener('click', () => { minimized = !minimized; if (minimized) drawerOpen = false; renderStudioUI(); });
    document.getElementById('ep-search-input').addEventListener('input', (e) => { searchQuery = e.target.value || ''; renderDrawerCards(); });

    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const modal = document.getElementById('technical-sheet-modal');
      if (modal && modal.classList.contains('active')) return;
      if (e.key === 'ArrowRight') cycleProposal(1);
      else if (e.key === 'ArrowLeft') cycleProposal(-1);
      else if (e.key === 'Escape' && drawerOpen) { drawerOpen = false; renderStudioUI(); }
    });
  }

  function renderStudioUI() {
    const root = document.getElementById('ep-studio-root');
    const drawer = document.getElementById('ep-studio-drawer');
    if (!root || !drawer) return;

    root.classList.toggle('ep-minimized', minimized);
    drawer.classList.toggle('open', drawerOpen && !minimized);

    const prop = PROPOSALS.find(p => p.id === activeId) || PROPOSALS[0];
    document.getElementById('ep-dock-swatches').innerHTML = prop.swatches.map(c => `<span style="background:${c}"></span>`).join('');
    document.getElementById('ep-dock-title').textContent = `${prop.num} · ${prop.name}`;
    document.getElementById('ep-dock-sub').textContent = prop.layoutTag;
    document.getElementById('ep-compare-original-btn').textContent = activeId === 'p00' ? 'Volver' : 'Original';
    document.getElementById('ep-minimize-btn').textContent = minimized ? '✦ 20 Plantillas' : '—';

    renderCategoryPills();
    renderDrawerCards();
  }

  function renderCategoryPills() {
    const wrap = document.getElementById('ep-cat-filters');
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map(cat => {
      const count = cat.key === 'all' ? 20 : PROPOSALS.filter(p => p.category === cat.key).length;
      const label = cat.key === 'all' ? cat.label : `${cat.label.replace(/\s*\(\d+\)/, '')} (${count})`;
      return `<button type="button" class="ep-cat-pill ${activeCategory === cat.key ? 'active' : ''}" data-cat="${cat.key}">${label}</button>`;
    }).join('');
    wrap.querySelectorAll('.ep-cat-pill').forEach(btn => {
      btn.addEventListener('click', () => { activeCategory = btn.getAttribute('data-cat'); renderCategoryPills(); renderDrawerCards(); });
    });
  }

  function renderDrawerCards() {
    const grid = document.getElementById('ep-drawer-grid');
    const countEl = document.getElementById('ep-drawer-count');
    if (!grid) return;
    const list = getFilteredProposals();
    if (countEl) countEl.textContent = `Mostrando ${list.length} ${list.length === 1 ? 'plantilla' : 'plantillas'}`;
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:#CBD5E1;">No se encontraron plantillas con ese filtro.</div>`;
      return;
    }
    grid.innerHTML = list.map(p => `
      <button type="button" class="ep-card ${p.id === activeId ? 'active' : ''}" data-prop-id="${p.id}">
        <div class="ep-card-preview">${p.swatches.map(c => `<span style="background:${c}"></span>`).join('')}</div>
        <div class="ep-card-meta"><span class="ep-card-num">#${p.num}</span><span class="ep-card-cat">${p.categoryLabel}</span></div>
        <div class="ep-card-name">${p.name}</div>
        <div class="ep-card-layout-badge">⊞ ${p.layoutTag}</div>
        <div class="ep-card-desc">${p.desc}</div>
      </button>
    `).join('');
    grid.querySelectorAll('.ep-card').forEach(card => {
      card.addEventListener('click', () => { drawerOpen = false; applyProposal(card.getAttribute('data-prop-id'), true); });
    });
  }

  function resolveInitialProposal() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = params.get('propuesta');
      if (fromUrl && PROPOSALS.some(p => p.id === fromUrl)) return fromUrl;
      const fromStorage = localStorage.getItem('electroductos_proposal_v4');
      if (fromStorage && PROPOSALS.some(p => p.id === fromStorage)) return fromStorage;
    } catch (_) {}
    return 'p01';
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildStudioUI();
    applyProposal(resolveInitialProposal(), false);
    const preloader = document.getElementById('welcome-preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => { preloader.style.display = 'none'; }, 280);
      }, 280);
    }
  });
})();
