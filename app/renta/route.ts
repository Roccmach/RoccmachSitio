// Documento independiente para conservar la landing aprobada y aislar sus estilos.
// Los recursos viven en public/renta. No utiliza el layout ni la navegación React.
// El contenedor GTM existente solo se carga en el dominio oficial.
export const dynamic = 'force-static';

// Contacto de renta. WhatsApp conserva el prefijo móvil 1 de México.
const rentalPhone = '33 1958 5432';
const digits = rentalPhone.replaceAll(' ', '');
const phoneUrl = 'tel:+52' + digits;
const whatsappUrl = 'https://wa.me/521' + digits;

const html = `<!doctype html>
<html lang="es-MX">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0b0c">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <title>Renta mensual de montacargas para empresas | ROCCMACH</title>
  <meta name="description" content="Cotiza renta de montacargas desde un mes para tu almacén, planta o centro de distribución. Comparte plazo, capacidad y municipio con ROCCMACH en Guadalajara.">
  <meta property="og:title" content="ROCCMACH · Tu operación, equipada por mes">
  <meta property="og:description" content="Renta mensual de montacargas para empresas. Una cotización según tu operación, ubicación y plazo.">
  <meta property="og:type" content="website">
  <link rel="canonical" href="https://www.roccmach.com/renta">
  <meta property="og:url" content="https://www.roccmach.com/renta">
  <meta property="og:image" content="https://www.roccmach.com/renta/assets/flotilla-roccmach.jpeg">
  <meta property="og:image:width" content="1600">
  <meta property="og:image:height" content="665">
  <meta property="og:image:alt" content="Tráiler ROCCMACH en carretera con cuatro montacargas Toyota">
  <link rel="icon" href="/renta/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/renta/assets/poppins-900.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/renta/assets/flotilla-roccmach.jpeg" as="image" fetchpriority="high">
  <link rel="stylesheet" href="/renta/assets/fonts.css">
  <link rel="stylesheet" href="/renta/styles.css?v=mensual-20261221">
  <script defer src="/renta/app.js?v=mensual-20261221"></script>
  <script>
  if (['www.roccmach.com','roccmach.com'].includes(location.hostname)) {
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
    var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
    j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-57X9PQ9C');
  }
  </script>
</head>
<body>
<div id="rocc-rental-root">
  <a class="skip-link" href="#cotizar">Ir a la cotización</a>
  <header class="site-header">
    <div class="nav-inner">
      <a class="brand" href="#inicio" aria-label="ROCCMACH, inicio de renta mensual"><img src="/renta/assets/logo-roccmach.png" width="225" height="65" alt="ROCCMACH · Maquinaria Industrial"></a>
      <nav class="desktop-nav" aria-label="Navegación principal">
        <a href="#equipos">Equipos</a><a href="#condiciones">La renta</a><a href="#preguntas">Preguntas</a>
      </nav>
      <a class="btn btn-red nav-cta" href="#cotizar" data-cta="header">Cotización detallada</a>
      <button class="menu-toggle" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
    </div>
    <nav id="mobile-menu" class="mobile-menu" aria-label="Navegación móvil" hidden><a href="#equipos">Equipos para tu operación</a><a href="#guia-equipo">Guía para elegir equipo</a><a href="#planea-tu-renta">Planea tus unidades</a><a href="#condiciones">Condiciones de renta</a><a href="#prepara-la-entrega">Prepara la entrega</a><a href="#preguntas">Preguntas frecuentes</a><a href="#cotizar">Cotizar renta mensual</a></nav>
  </header>

  <main>
    <section class="hero" id="inicio" aria-labelledby="hero-title">
      <div class="hero-scene">
        <img class="hero-photo" src="/renta/assets/flotilla-roccmach.jpeg" width="1600" height="665" fetchpriority="high" alt="Tráiler de ROCCMACH en carretera con cuatro montacargas Toyota">
      </div>
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow light-red">Renta empresarial · Guadalajara</p>
          <h1 id="hero-title">RENTA DE<br>MONTACARGAS<br><span>DESDE UN MES.</span></h1>
        </div>
        <div class="hero-offer">
          <p class="hero-description">Cotiza uno o varios montacargas para tu empresa. Si aún no sabes qué capacidad necesitas, te ayudamos a elegir.</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-green" data-quick-wa="hero" aria-describedby="quick-note" hidden><svg aria-hidden="true"><use href="#icon-whatsapp"/></svg>Cotizar por WhatsApp</button>
            <a href="#cotizar" class="text-link light" data-cta="hero">Cotizar con más detalles</a>
          </div>
          <p id="quick-note" class="hero-detail" hidden>Para rentas de un mes o más. Puedes revisar y enviar el mensaje en WhatsApp sin llenar el formulario.</p>
        </div>
      </div>
      <div class="hero-bottom container"><span><strong>1 mes o más</strong>Plazo de renta</span><span><strong>Una o varias unidades</strong>Según tu necesidad</span><span><strong>Cotización a medida</strong>Equipo, ubicación y uso</span></div>
    </section>

    <div class="red-ribbon" aria-hidden="true"><div>ALMACENES <span>✦</span> PLANTAS <span>✦</span> CENTROS DE DISTRIBUCIÓN <span>✦</span> RENTA MENSUAL</div></div>

    <section class="quote-section section-pad" id="cotizar" aria-labelledby="quote-title">
      <div class="container quote-layout">
        <div class="quote-overview">
          <figure class="quote-vehicle">
            <div class="cab-frame"><img src="/renta/assets/cabina-roccmach.jpeg" width="1600" height="665" alt="Cabina del tráiler con el logotipo de ROCCMACH Maquinaria Industrial en la puerta" loading="lazy" decoding="async"></div>
            <figcaption>ROCCMACH EN MOVIMIENTO</figcaption>
          </figure>
          <div class="quote-intro">
            <p class="eyebrow light-red">Cotización empresarial</p>
            <h2 id="quote-title">TU SIGUIENTE<br>EQUIPO.<br><span class="outline-text">TU PLAZO.</span></h2>
            <p>Cuéntanos qué necesita tu operación. Preparamos una solicitud clara para que nuestro equipo revise disponibilidad y condiciones contigo.</p>
            <ul class="quote-benefits"><li>Renta desde un mes para empresas.</li><li>Opciones según capacidad y tipo de trabajo.</li><li>Atención personalizada por WhatsApp.</li></ul>
            <div class="help-block"><span>¿No sabes qué equipo elegir?</span><p>Selecciona «Necesito asesoría». El peso, la altura y el espacio de trabajo nos ayudan a orientarte.</p></div>
            <a class="phone-link" href="${phoneUrl}" data-event="phone_click"><svg aria-hidden="true"><use href="#icon-phone"/></svg>${rentalPhone}</a>
          </div>
        </div>
        <div class="quote-card">
          <div class="quick-option" hidden>
            <strong>¿Buscas renta desde un mes?</strong>
            <button type="button" class="quick-link" data-quick-wa="form" hidden><svg aria-hidden="true"><use href="#icon-whatsapp"/></svg>Abrir WhatsApp sin llenar el formulario</button>
          </div>
          <div class="form-heading"><span class="form-kicker">COTIZACIÓN DETALLADA</span><span id="step-count">Paso 1 de 3</span></div>
          <ol class="stepper" aria-label="Progreso de cotización"><li aria-current="step">Plazo y empresa</li><li>Tu operación</li><li>Contacto</li></ol>
          <form id="rental-form" novalidate>
            <div class="form-step" data-step="1">
              <h3>¿Por cuánto tiempo lo necesitas?</h3>
              <p class="form-description">Elige el plazo estimado de tu renta.</p>
              <fieldset class="duration-field"><legend class="sr-only">Plazo de renta</legend><div class="duration-options">
                <label><input type="radio" name="duration" value="1 mes" required><span>1 mes</span></label>
                <label><input type="radio" name="duration" value="2 a 3 meses"><span>2–3 meses</span></label>
                <label><input type="radio" name="duration" value="4 a 6 meses"><span>4–6 meses</span></label>
                <label><input type="radio" name="duration" value="Más de 6 meses"><span>Más de 6 meses</span></label>
                <label class="short-option"><input type="radio" name="duration" value="Menos de un mes"><span>Menos de un mes</span></label>
              </div></fieldset>
              <div class="short-notice" id="short-notice" hidden role="status"><h4>Tu solicitud requiere otra modalidad</h4><p>Esta página está dedicada a rentas de un mes o más. Para un servicio por día, semana o una maniobra, escríbenos para revisar si podemos ayudarte.</p><a id="short-contact" class="btn btn-dark" href="${whatsappUrl}?text=Hola%20ROCCMACH%2C%20mi%20consulta%20es%20por%20un%20servicio%20menor%20a%20un%20mes.%20Quiero%20revisar%20si%20pueden%20ayudarme." target="_blank" rel="noopener noreferrer">Consultar otra modalidad</a><p class="microcopy">Se abrirá WhatsApp. Tú decides cuándo enviar el mensaje.</p></div>
              <div id="monthly-fields">
                <div class="field"><label for="company">Nombre de la empresa <span>*</span></label><input id="company" name="company" autocomplete="organization" maxlength="100" placeholder="¿Para qué empresa será la renta?" required></div>
                <div class="field"><label for="municipality">Municipio donde operará el equipo <span>*</span></label><input id="municipality" name="municipality" autocomplete="address-level2" list="municipalities" maxlength="100" placeholder="Ej. Guadalajara, Jalisco" required aria-describedby="coverage-help"><datalist id="municipalities"><option value="Guadalajara, Jalisco"><option value="Zapopan, Jalisco"><option value="San Pedro Tlaquepaque, Jalisco"><option value="Tonalá, Jalisco"><option value="Tlajomulco de Zúñiga, Jalisco"><option value="El Salto, Jalisco"></datalist><p class="field-help" id="coverage-help">Confirmaremos cobertura y traslado según la ubicación de tu operación.</p></div>
                <button class="btn btn-red next-step" type="button" data-next="2">Continuar con el equipo</button>
              </div>
            </div>
            <div class="form-step" data-step="2" hidden>
              <h3>Cuéntanos cómo lo vas a usar</h3><p class="form-description">Si no conoces alguna especificación, podemos orientarte.</p>
              <div class="field"><label for="equipment">Tipo de equipo <span>*</span></label><select id="equipment" name="equipment" required><option value="">Selecciona una opción</option><option>Montacargas de combustión</option><option>Montacargas eléctrico</option><option>Apilador eléctrico</option><option>Necesito asesoría</option></select></div>
              <div class="field-row"><div class="field"><label for="quantity">Cantidad de equipos <span>*</span></label><input id="quantity" name="quantity" type="number" min="1" max="100" step="1" inputmode="numeric" value="1" required></div><div class="field"><label for="capacity">Capacidad aproximada <span>*</span></label><select id="capacity" name="capacity" required><option value="">Selecciona</option><option>Hasta 1.5 toneladas</option><option>Más de 1.5 a 3 toneladas</option><option>Más de 3 a 5 toneladas</option><option>Más de 5 toneladas</option><option>Necesito asesoría</option></select></div></div>
              <div class="field">
                <label for="industry">Giro de la empresa <span>*</span></label>
                <select id="industry" name="industry" required>
                  <option value="">Selecciona el giro</option>
                  <option>Empresa constructora</option>
                  <option>Almacén de materiales</option>
                  <option>Maderera</option>
                  <option>Metalúrgica</option>
                  <option>Farmacéutica</option>
                  <option>Ferretera</option>
                  <option>Alimenticia</option>
                  <option>Frigorífica</option>
                  <option>Mercado de abastos</option>
                  <option>Otra</option>
                </select>
              </div>
              <div class="field" id="other-industry-field" hidden>
                <label for="other-industry">¿A qué se dedica tu empresa? <span>*</span></label>
                <input id="other-industry" name="other_industry" type="text" maxlength="100" placeholder="Ej. Fabricación de envases de vidrio" disabled>
              </div>
              <div class="field"><label for="start">Inicio estimado <span class="optional">Opcional</span></label><input id="start" name="start" type="date" aria-describedby="date-help"><p class="field-help" id="date-help">Si aún no tienes fecha, déjalo vacío.</p></div>
              <div class="attached-brief" id="attached-use" hidden>
                <strong>Operación seleccionada</strong><p id="attached-use-text"></p>
                <div><button id="remove-use" class="back-step" type="button">Quitar operación</button></div>
              </div>
              <input type="hidden" name="use" value="">
              <div class="attached-brief" id="attached-fleet" hidden><strong>Planeación de tus unidades</strong><p id="attached-fleet-text"></p><div><a href="#planea-tu-renta" class="back-step">Editar planeación</a><button id="remove-fleet" class="back-step" type="button">Quitar detalle</button></div></div>
              <div class="attached-brief" id="attached-guide" hidden><strong>Tu guía de operación está añadida</strong><p id="attached-guide-text"></p><div><a href="#guia-equipo" class="back-step">Editar guía</a><button id="remove-guide" class="back-step" type="button">Quitar guía</button></div></div>
              <input type="hidden" name="guide_brief" value="">
              <input type="hidden" name="fleet_brief" value="">
              <details class="more-details"><summary>Añadir detalles de la operación <span>Opcional</span></summary><div class="field-row"><div class="field"><label for="height">Altura de elevación</label><input id="height" name="height" maxlength="40" placeholder="Ej. 4 metros"></div><div class="field"><label for="shifts">Horas o turnos</label><input id="shifts" name="shifts" maxlength="50" placeholder="Ej. 1 turno, 8 h/día"></div></div><div class="field"><label for="operator">¿Requieres operador?</label><select id="operator" name="operator"><option>Por definir</option><option>No, contamos con operador</option><option>Sí, quiero consultar esa modalidad</option></select></div><div class="field"><label for="notes">Algo más que debamos conocer</label><textarea id="notes" name="notes" rows="3" maxlength="700" placeholder="Tipo de carga, uso interior o exterior, piso, accesos o necesidades especiales."></textarea></div></details>
              <div class="form-actions"><button class="back-step" type="button" data-back="1">Volver</button><button class="btn btn-red next-step" type="button" data-next="3">Continuar con contacto</button></div>
            </div>
            <div class="form-step" data-step="3" hidden>
              <h3>¿Con quién revisamos la cotización?</h3><p class="form-description">Usaremos estos datos para atender tu solicitud de renta.</p>
              <div class="field"><label for="contact">Nombre de contacto <span>*</span></label><input id="contact" name="contact" autocomplete="name" maxlength="100" placeholder="Tu nombre" required></div>
              <div class="field"><label for="phone">Teléfono / WhatsApp <span>*</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="22" placeholder="Ej. 33 1234 5678" required aria-describedby="phone-help"><p id="phone-help" class="field-help">Número de contacto de 10 dígitos en México, o con clave de país.</p></div>
              <div class="field"><label for="email">Correo de trabajo <span class="optional">Opcional</span></label><input id="email" name="email" type="email" autocomplete="email" maxlength="120" placeholder="nombre@empresa.com"></div>
              <label class="privacy-check"><input name="privacy" type="checkbox" required><span>He leído el <a href="https://www.roccmach.com/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">Aviso de Privacidad</a> y acepto ser contactado para atender esta solicitud.</span></label>
              <div class="form-actions"><button class="back-step" type="button" data-back="2">Volver</button><button class="btn btn-red" type="submit">Revisar mi solicitud</button></div>
              <p class="microcopy">Revisarás el mensaje antes de abrir WhatsApp. La renta y sus condiciones se confirman con nuestro equipo.</p>
            </div>
            <p class="form-error" id="form-error" role="alert" hidden></p>
          </form>
          <div id="quote-review" hidden>
            <div class="review-icon"><svg aria-hidden="true"><use href="#icon-check"/></svg></div><h3>Tu solicitud está lista</h3><p class="form-description">Revisa los datos y continúa por WhatsApp para enviarlos a ROCCMACH.</p>
            <dl id="review-details" class="review-details"></dl>
            <details class="message-details"><summary>Ver el mensaje completo</summary><pre id="message-preview"></pre></details>
            <button id="whatsapp-send" class="btn btn-green" type="button" data-whatsapp-url="${whatsappUrl}"><svg aria-hidden="true"><use href="#icon-whatsapp"/></svg>Abrir WhatsApp</button>
            <p class="microcopy">Tu solicitud aún no se ha enviado. Al abrir WhatsApp podrás revisar y enviar el mensaje.</p>
            <div class="review-actions"><button id="edit-quote" class="back-step" type="button">Editar solicitud</button><button id="copy-message" class="back-step" type="button">Copiar mensaje</button></div><p id="copy-feedback" role="status" class="field-help"></p>
          </div>
          <noscript><p class="noscript-message">Para utilizar la cotización guiada, activa JavaScript. También puedes llamar al <a href="${phoneUrl}">${rentalPhone}</a> y compartir empresa, giro, municipio, plazo y capacidad requerida.</p></noscript>
          <div class="form-bottom"><svg aria-hidden="true"><use href="#icon-lock"/></svg><span>Cotización personalizada · Sujeta a disponibilidad</span></div>
        </div>
      </div>
    </section>

    <section class="operation-section section-pad" aria-labelledby="operation-title">
      <div class="container"><div class="section-top"><div><p class="eyebrow">Hecha para tu operación</p><h2 id="operation-title">LA CAPACIDAD<br>QUE TU EMPRESA <span class="red-text">NECESITA.</span></h2></div><p>Planea la renta por el tiempo que tu negocio requiere. Una unidad para complementar tu operación o varios equipos para ampliar capacidad.</p></div>
      <div class="operation-tabs" role="tablist" aria-label="Tipo de operación"><button type="button" role="tab" id="tab-warehouse" aria-controls="panel-warehouse" aria-selected="true">Almacenes</button><button type="button" role="tab" id="tab-plant" aria-controls="panel-plant" aria-selected="false" tabindex="-1">Plantas industriales</button><button type="button" role="tab" id="tab-distribution" aria-controls="panel-distribution" aria-selected="false" tabindex="-1">Centros de distribución</button></div>
      <div class="operation-panel" id="panel-warehouse" role="tabpanel" aria-labelledby="tab-warehouse"><div class="operation-label">ALMACENES</div><div><h3>Movimiento de mercancía,<br>mes tras mes.</h3><p>Para recibir, acomodar y mover tarimas durante tu operación habitual o una temporada de mayor actividad.</p></div><div class="operation-data"><p><strong>Revisamos contigo</strong>Peso de la carga, altura de racks, ancho de pasillos y horas de trabajo.</p><button type="button" class="text-link use-cta" data-use="Almacén">Cotizar para mi almacén</button></div></div>
      <div class="operation-panel" id="panel-plant" role="tabpanel" aria-labelledby="tab-plant" hidden><div class="operation-label">PLANTAS INDUSTRIALES</div><div><h3>Equipo para el flujo<br>de tu producción.</h3><p>Refuerza el manejo de materiales durante un proyecto, una ampliación o el plazo que tenga tu operación.</p></div><div class="operation-data"><p><strong>Revisamos contigo</strong>Tipo de material, peso, piso, ventilación, turnos y acceso a la planta.</p><button type="button" class="text-link use-cta" data-use="Planta industrial">Cotizar para mi planta</button></div></div>
      <div class="operation-panel" id="panel-distribution" role="tabpanel" aria-labelledby="tab-distribution" hidden><div class="operation-label">CENTROS DE DISTRIBUCIÓN</div><div><h3>Más capacidad para<br>tu temporada.</h3><p>Planea una o varias unidades durante los meses en que necesitas reforzar la recepción y distribución de mercancía.</p></div><div class="operation-data"><p><strong>Revisamos contigo</strong>Volumen de tarimas, zonas de carga, cantidad de equipos, turnos y duración.</p><button type="button" class="text-link use-cta" data-use="Centro de distribución">Cotizar para mi centro</button></div></div>
      </div>
    </section>

    <section class="monthly-section section-pad" id="renta-por-meses" aria-labelledby="monthly-title"><div class="container">
      <div class="section-top"><div><p class="eyebrow">El plazo sigue a tu operación</p><h2 id="monthly-title">HAY TRABAJO<br>PARA <span class="red-text">VARIOS MESES.</span></h2></div><p>Si tu necesidad continúa después de una maniobra, vale la pena revisar una renta mensual con el equipo y el plazo que requiere tu empresa.</p></div>
      <div class="monthly-scenarios">
        <article><svg aria-hidden="true"><use href="#icon-calendar"/></svg><p class="scenario-label">OPERACIÓN RECURRENTE</p><h3>El movimiento de cada día.</h3><p>Recepción, almacenamiento y salida de mercancía durante varios meses. Comparte tus turnos y la carga habitual para revisar la propuesta.</p><a href="#planea-tu-renta" class="text-link">Planear mi plazo</a></article>
        <article><svg aria-hidden="true"><use href="#icon-boxes"/></svg><p class="scenario-label">TEMPORADA DE MAYOR ACTIVIDAD</p><h3>Un refuerzo a tu capacidad.</h3><p>Más inventario, producción o entregas durante una temporada. Indica las fechas previstas y cuántas unidades necesitas sumar.</p><a href="#planea-tu-renta" class="text-link">Planear mis unidades</a></article>
        <article><svg aria-hidden="true"><use href="#icon-tool"/></svg><p class="scenario-label">PROYECTO O REEMPLAZO TEMPORAL</p><h3>Un plazo con propósito.</h3><p>Una nueva operación o el reemplazo temporal de un equipo por un mes o más. Revisamos duración, uso y condiciones para tu caso.</p><a href="#cotizar" class="text-link" data-cta="monthly_project">Consultar mi proyecto</a></article>
      </div>
      <div class="monthly-note"><strong>¿Tu fecha final todavía puede cambiar?</strong><p>Comparte una duración estimada. Las condiciones para renovar o ajustar el plazo se revisan antes de contratar.</p></div>
    </div></section>

    <section class="equipment-section section-pad" id="equipos" aria-labelledby="equipment-title"><div class="container">
      <div class="section-top"><div><p class="eyebrow">Selección de equipo</p><h2 id="equipment-title">EL TIPO CORRECTO.<br>PARA TU <span class="red-text">TRABAJO.</span></h2></div><p>Comparte lo que vas a mover y dónde lo usarás. Revisamos el equipo y la configuración que necesita tu empresa.</p></div>
      <div class="equipment-grid">
        <article class="equipment-card"><div class="equipment-image"><img src="/renta/assets/montacargas-combustion.webp" alt="Montacargas Nissan UniCarriers del catálogo ROCCMACH" width="900" height="675" loading="lazy"><span class="image-tag">REFERENCIA DE EQUIPO</span></div><div class="equipment-body"><p class="equipment-type">COMBUSTIÓN</p><h3>Montacargas<br>de combustión</h3><p>Revisamos carga, superficie y condiciones del lugar de trabajo para definir la opción adecuada.</p><div class="specs"><span>Referencia Nissan</span><span>6,000 lb · 5.05 m</span></div><button class="btn btn-dark equipment-cta" type="button" data-equipment="Montacargas de combustión">Cotizar este tipo</button></div></article>
        <article class="equipment-card"><div class="equipment-image"><img src="/renta/assets/montacargas-electrico.webp" alt="Montacargas eléctrico Yale del catálogo ROCCMACH" width="640" height="480" loading="lazy"><span class="image-tag">REFERENCIA DE EQUIPO</span></div><div class="equipment-body"><p class="equipment-type">ELÉCTRICO</p><h3>Montacargas<br>eléctrico</h3><p>Evaluamos espacio, carga, turnos e infraestructura de carga de batería para tu operación.</p><div class="specs"><span>Referencia Yale</span><span>4,850 lb · 4.80 m</span></div><button class="btn btn-dark equipment-cta" type="button" data-equipment="Montacargas eléctrico">Cotizar este tipo</button></div></article>
        <article class="equipment-card"><div class="equipment-image"><img src="/renta/assets/apilador-electrico.webp" alt="Apilador eléctrico Hyster del catálogo ROCCMACH" width="675" height="900" loading="lazy"><span class="image-tag">REFERENCIA DE EQUIPO</span></div><div class="equipment-body"><p class="equipment-type">APILADO</p><h3>Apilador<br>eléctrico</h3><p>Cuéntanos el tipo de tarima, la altura y el espacio disponible para revisar compatibilidad.</p><div class="specs"><span>Referencia Hyster</span><span>2,800 lb · 4.16 m</span></div><button class="btn btn-dark equipment-cta" type="button" data-equipment="Apilador eléctrico">Cotizar este tipo</button></div></article>
      </div>
      <p class="equipment-disclosure">Fotografías y especificaciones de referencia del catálogo ROCCMACH. La disponibilidad para renta, el modelo y la configuración se confirman en tu cotización.</p>
      <div class="equipment-help"><div><strong>¿Necesitas otra capacidad o varios equipos?</strong><span>Describe tu operación y revisamos las opciones contigo.</span></div><button class="text-link equipment-cta" type="button" data-equipment="Necesito asesoría">Quiero asesoría</button></div>
    </div></section>

    <section class="guide-section section-pad" id="guia-equipo" aria-labelledby="guide-title"><div class="container guide-layout">
      <div class="guide-copy"><p class="eyebrow">Una mejor selección empieza aquí</p><h2 id="guide-title">TU CARGA.<br>TU ESPACIO.<br><span class="red-text">TU EQUIPO.</span></h2><p>El peso importa. La altura, las dimensiones de la carga y el lugar de trabajo también ayudan a definir qué equipo revisar.</p>
        <div class="guide-principles"><div><svg aria-hidden="true"><use href="#icon-boxes"/></svg><p><strong>Qué vas a mover</strong>Peso aproximado, dimensiones y tipo de carga o tarima.</p></div><div><svg aria-hidden="true"><use href="#icon-space"/></svg><p><strong>Dónde vas a trabajar</strong>Altura de elevación, pasillos, piso y accesos.</p></div><div><svg aria-hidden="true"><use href="#icon-clock"/></svg><p><strong>Cómo será la jornada</strong>Turnos, horas de uso y condiciones del sitio.</p></div></div>
        <p class="guide-assurance">No necesitas tener todas las respuestas. Podemos revisar contigo los datos que falten.</p>
      </div>
      <form id="equipment-guide" class="guide-card" novalidate>
        <p class="form-kicker">PREPARA TU GUÍA DE OPERACIÓN</p><h3>Cuéntanos lo que ya sabes.</h3><p class="guide-card-intro">Estos datos se añadirán a tu solicitud. Todos son opcionales.</p>
        <fieldset class="guide-environment"><legend>¿Dónde se usará el equipo?</legend><div><label><input type="radio" name="environment" value="Interior"><span>Interior</span></label><label><input type="radio" name="environment" value="Exterior"><span>Exterior</span></label><label><input type="radio" name="environment" value="Interior y exterior"><span>Ambos</span></label></div></fieldset>
        <p id="environment-hint" class="environment-hint" aria-live="polite">El entorno ayuda a revisar superficie, ventilación y necesidades de energía del equipo.</p>
        <div class="field-row"><div class="field"><label for="guide-weight">Peso de la carga</label><input id="guide-weight" name="weight" maxlength="60" placeholder="Ej. 1,200 kg por tarima"></div><div class="field"><label for="guide-height">Altura que necesitas</label><input id="guide-height" name="height" maxlength="40" placeholder="Ej. 4 metros"></div></div>
        <div class="field"><label for="guide-dimensions">Tipo y dimensiones de la carga</label><input id="guide-dimensions" name="dimensions" maxlength="100" placeholder="Ej. tarima de 1.20 × 1.00 m"></div>
        <div class="field"><label for="guide-space">Pasillos, piso o accesos</label><input id="guide-space" name="space" maxlength="140" placeholder="Ej. pasillo de 3 m y piso de concreto"></div>
        <button type="submit" class="btn btn-red">Añadir a mi cotización</button><p class="guide-footnote">El equipo y su capacidad de trabajo se confirman al revisar tu operación. Esta guía no asigna un modelo automáticamente.</p>
      </form>
    </div></section>

    <section class="conditions-section section-pad" id="condiciones" aria-labelledby="conditions-title"><div class="container conditions-layout">
      <div class="conditions-intro"><p class="eyebrow light-red">Condiciones claras</p><h2 id="conditions-title">TU RENTA.<br><span class="outline-text">POR ESCRITO.</span></h2><p>Antes de contratar, revisamos contigo lo que incluye tu renta y sus condiciones. Así puedes planear el equipo, el traslado y la operación.</p><a class="btn btn-red" href="#cotizar" data-cta="conditions">Solicitar mi cotización</a></div>
      <div class="conditions-list">
        <article><svg aria-hidden="true"><use href="#icon-calendar"/></svg><div><h3>Plazo y costo mensual</h3><p>Duración, cantidad de unidades, equipo propuesto, impuestos y condiciones de renovación.</p></div></article>
        <article><svg aria-hidden="true"><use href="#icon-tool"/></svg><div><h3>Mantenimiento y atención</h3><p>Servicios contemplados, responsabilidades y procedimiento de atención durante la renta.</p></div></article>
        <article><svg aria-hidden="true"><use href="#icon-truck"/></svg><div><h3>Traslado y entrega</h3><p>Cobertura por municipio, costo del flete, accesos y fecha de entrega acordada.</p></div></article>
        <article><svg aria-hidden="true"><use href="#icon-clock"/></svg><div><h3>Horas y turnos</h3><p>Horas de uso incluidas y condiciones para la intensidad de trabajo que necesita tu empresa.</p></div></article>
        <article><svg aria-hidden="true"><use href="#icon-file"/></svg><div><h3>Depósito y documentación</h3><p>Requisitos de contratación, garantías y forma de pago aplicables a tu solicitud.</p></div></article>
        <article><svg aria-hidden="true"><use href="#icon-user"/></svg><div><h3>Modalidad de operación</h3><p>Indica si cuentas con operador o necesitas consultar esa modalidad para revisar su viabilidad.</p></div></article>
      </div>
    </div></section>

    <section class="fleet-section section-pad" id="planea-tu-renta" aria-labelledby="fleet-title"><div class="container fleet-layout">
      <div class="fleet-copy"><p class="eyebrow">Una necesidad. Un plan de renta.</p><h2 id="fleet-title">UNA UNIDAD.<br>O EL REFUERZO<br>DE <span class="red-text">TU EQUIPO.</span></h2><p>Prepara una solicitud para una o varias unidades. Revisamos la cantidad, el plazo y la combinación de equipos que requiere tu operación.</p>
        <ul class="fleet-points"><li><strong>La misma sede o varias ubicaciones.</strong><span>Comparte los municipios para revisar cobertura y traslado.</span></li><li><strong>Un solo tipo o necesidades distintas.</strong><span>Podemos revisar cada aplicación dentro de tu solicitud.</span></li><li><strong>Fechas coordinadas con tu proyecto.</strong><span>La disponibilidad y la entrega se confirman en la propuesta.</span></li></ul>
      </div>
      <form id="fleet-planner" class="fleet-planner" novalidate><p class="form-kicker">ARMA TU SOLICITUD MENSUAL</p><h3>¿Qué necesitas planear?</h3>
        <div class="field-row"><div class="field"><label for="fleet-quantity">Cantidad de equipos</label><input id="fleet-quantity" name="quantity" type="number" min="1" max="100" step="1" value="2" inputmode="numeric" required></div><div class="field"><label for="fleet-duration">Plazo estimado</label><select id="fleet-duration" name="duration"><option>1 mes</option><option selected>2 a 3 meses</option><option>4 a 6 meses</option><option>Más de 6 meses</option></select></div></div>
        <div class="field"><label for="fleet-locations">Ubicaciones de trabajo</label><select id="fleet-locations" name="locations"><option>Una sede</option><option>Varias sedes</option><option>Por definir</option></select></div>
        <div class="field"><label for="fleet-mix">Tipo de necesidad</label><select id="fleet-mix" name="mix"><option>El mismo tipo de equipo</option><option>Diferentes tipos de equipo</option><option>Necesito asesoría para definirlo</option></select></div>
        <div class="fleet-summary" aria-live="polite"><span>TU PUNTO DE PARTIDA</span><p><strong id="fleet-count-summary">2 equipos</strong><span id="fleet-duration-summary">durante 2 a 3 meses</span></p><p id="fleet-location-summary">Una sede · El mismo tipo de equipo</p></div>
        <p id="fleet-error" class="form-error" role="alert" hidden></p><button class="btn btn-red" type="submit">Cotizar esta necesidad</button><p class="guide-footnote">Continuarás con los datos de tu empresa. La selección no reserva unidades ni determina una tarifa.</p>
      </form>
    </div></section>

    <section class="process-section section-pad" aria-labelledby="process-title"><div class="container"><p class="eyebrow">De la necesidad a la operación</p><h2 id="process-title">ASÍ LO PONEMOS<br>EN MARCHA.</h2><div class="process-grid">
      <article><svg aria-hidden="true"><use href="#icon-chat"/></svg><h3>Cuéntanos tu necesidad</h3><p>Empresa, municipio, plazo, capacidad y fecha. Si falta una especificación, la revisamos contigo.</p></article>
      <article><svg aria-hidden="true"><use href="#icon-file"/></svg><h3>Revisa tu propuesta</h3><p>Confirmamos disponibilidad y te presentamos equipo, tarifa y condiciones para tu operación.</p></article>
      <article><svg aria-hidden="true"><use href="#icon-truck"/></svg><h3>Coordinamos la entrega</h3><p>Una vez acordados el contrato y los requisitos, definimos el traslado y la recepción del equipo.</p></article>
    </div></div></section>

    <section class="delivery-section section-pad" id="prepara-la-entrega" aria-labelledby="delivery-title"><div class="container delivery-layout">
      <div class="delivery-intro"><p class="eyebrow light-red">Prepáralo con tu equipo</p><h2 id="delivery-title">ANTES DE QUE<br>LLEGUE <span class="outline-text">TU EQUIPO.</span></h2><p>Reúne la información de tu empresa para coordinar la entrega después de confirmar la renta.</p><div class="delivery-progress"><label for="delivery-progress">Datos reunidos <strong id="delivery-count">0 de 4</strong></label><progress id="delivery-progress" max="4" value="0">0 de 4</progress><p id="delivery-feedback" aria-live="polite">Marca los puntos que ya revisaste con tu equipo.</p></div><button class="btn btn-white" id="copy-checklist" type="button">Copiar lista para mi equipo</button><p id="checklist-copy-feedback" class="checklist-feedback" role="status"></p><textarea id="checklist-copy-fallback" aria-label="Lista para copiar manualmente" readonly hidden rows="8"></textarea></div>
      <div class="delivery-checklist">
        <label><input type="checkbox" name="delivery-item" value="Dirección completa, municipio y accesos para el traslado"><span class="delivery-check-icon" aria-hidden="true"><svg><use href="#icon-check"/></svg></span><span><strong>Ubicación y acceso</strong><span>Dirección completa, municipio, accesos de la sede y restricciones de ingreso para el transporte.</span></span></label>
        <label><input type="checkbox" name="delivery-item" value="Contacto responsable y horario propuesto para recibir el equipo"><span class="delivery-check-icon" aria-hidden="true"><svg><use href="#icon-check"/></svg></span><span><strong>Recepción coordinada</strong><span>Nombre del responsable y ventana de recepción para acordar el traslado con ROCCMACH.</span></span></label>
        <label><input type="checkbox" name="delivery-item" value="Condiciones del área de trabajo y requisitos internos de la empresa"><span class="delivery-check-icon" aria-hidden="true"><svg><use href="#icon-check"/></svg></span><span><strong>Área de trabajo</strong><span>Información del piso, pasillos, accesos y requisitos internos que deba revisar el asesor.</span></span></label>
        <label><input type="checkbox" name="delivery-item" value="Operador responsable y necesidades de energía por confirmar para el equipo elegido"><span class="delivery-check-icon" aria-hidden="true"><svg><use href="#icon-check"/></svg></span><span><strong>Operación y energía</strong><span>Responsable de operar el equipo y requisitos de carga o suministro que correspondan al modelo acordado.</span></span></label>
        <p class="delivery-note">Esta lista organiza la información. El equipo, los accesos y los requisitos de entrega se validan con ROCCMACH.</p>
      </div>
    </div></section>

    <section class="proof-section" aria-labelledby="proof-title"><div class="container proof-layout" id="testimonio"><figure>
      <img src="/renta/assets/montacargas-yale-roccmach.webp" alt="Montacargas Yale amarillo de tres cuartos con el mástil y las dos horquillas a la vista" width="960" height="1280" loading="lazy" decoding="async">
      <figcaption>Montacargas Yale del catálogo de ROCCMACH · Imagen de referencia</figcaption>
    </figure><div class="proof-copy"><p class="eyebrow light-red">Experiencias de nuestros clientes</p><h2 id="proof-title">RESPALDO<br>EN EL <span class="outline-text">TRABAJO.</span></h2><blockquote>«Rentamos un montacargas para la carga y descarga de mercancía.»</blockquote><p class="quote-author">Alfonso Hernández<span>Experiencia de servicio de renta</span></p><p class="proof-note">Este testimonio describe un servicio de renta; no especifica su duración.</p><a class="text-link light" href="https://www.roccmach.com/#testimonios" target="_blank" rel="noopener noreferrer">Ver testimonio en el sitio oficial</a></div></div></section>

    <section class="faq-section section-pad" id="preguntas" aria-labelledby="faq-title"><div class="container faq-layout"><div><p class="eyebrow">Resolvamos tus dudas</p><h2 id="faq-title">ANTES DE<br><span class="red-text">RENTAR.</span></h2><p>Las condiciones finales se detallan en tu cotización y contrato.</p><a class="text-link" href="#cotizar">Quiero revisar mi caso</a></div><div class="faq-list">
      <details open><summary>¿Cuál es el plazo mínimo de renta?<span aria-hidden="true"></span></summary><div>La renta mensual para empresas comienza desde un mes. Puedes indicar uno, varios meses o un plazo mayor para revisar la opción que se ajuste a tu operación.</div></details>
      <details><summary>¿Cuánto cuesta rentar un montacargas por mes?<span aria-hidden="true"></span></summary><div>El importe depende del equipo, la capacidad, la duración, las horas de uso y la ubicación. Comparte esos datos y revisaremos una cotización con tarifa, impuestos, traslado y condiciones aplicables.</div></details>
      <details><summary>¿La renta incluye mantenimiento?<span aria-hidden="true"></span></summary><div>En tu cotización se especifican los servicios incluidos, las responsabilidades de cada parte y el procedimiento de atención. Confirma ese alcance con nuestro equipo antes de contratar.</div></details>
      <details><summary>¿Pueden entregar en mi empresa?<span aria-hidden="true"></span></summary><div>Atendemos desde Guadalajara. Indica el municipio donde operará el equipo para confirmar cobertura, traslado y accesos. La fecha de entrega se acuerda después de validar disponibilidad y requisitos.</div></details>
      <details><summary>¿Y si no sé qué capacidad necesito?<span aria-hidden="true"></span></summary><div>Selecciona «Necesito asesoría» en la solicitud. El peso de la carga, la altura de elevación, las dimensiones de los pasillos y el tipo de piso nos ayudan a revisar el equipo adecuado.</div></details>
      <details><summary>¿Puedo solicitar varios equipos o extender el plazo?<span aria-hidden="true"></span></summary><div>Sí puedes solicitar una o varias unidades. Para ampliar el plazo, revisaremos disponibilidad y condiciones antes del vencimiento del contrato. La continuidad requiere confirmación.</div></details>
      <details><summary>¿Puedo consultar una renta con operador?<span aria-hidden="true"></span></summary><div>Indícalo en los detalles de tu operación. Nuestro equipo revisará si esa modalidad puede atenderse y cuáles serían sus condiciones; no se considera incluida de forma automática.</div></details>
      <details><summary>¿Qué pasa si solo necesito una maniobra o unos días?<span aria-hidden="true"></span></summary><div>Selecciona «Menos de un mes» al iniciar la solicitud. Te mostraremos el contacto de atención general para revisar esa necesidad por separado de la renta mensual empresarial.</div></details>
    </div></div></section>

    <section class="closing-section"><div class="container closing-layout"><div><p class="eyebrow">El siguiente paso es tuyo</p><h2>DALE A TU OPERACIÓN<br>EL EQUIPO QUE NECESITA.</h2><p>Renta de montacargas desde un mes para empresas.</p></div><a class="btn btn-white" href="#cotizar" data-cta="closing">Cotizar renta mensual</a></div></section>
  </main>

  <footer class="site-footer"><div class="container"><div class="footer-grid"><div><a href="#inicio" class="footer-brand" aria-label="Volver al inicio"><img src="/renta/assets/logo-roccmach.png" width="225" height="65" alt="ROCCMACH · Maquinaria Industrial" loading="lazy"></a><p>Maquinaria industrial.<br>Atención para tu operación empresarial.</p></div><div><h3>RENTA MENSUAL</h3><a href="#equipos">Tipos de equipo</a><a href="#guia-equipo">Guía de operación</a><a href="#planea-tu-renta">Planea tu renta</a><a href="#prepara-la-entrega">Prepara la entrega</a><a href="#condiciones">Condiciones de renta</a><a href="#preguntas">Preguntas frecuentes</a><a href="#cotizar">Solicitar cotización</a></div><div><h3>HABLEMOS</h3><a href="${phoneUrl}" data-event="phone_click">+52 ${rentalPhone}</a><a href="mailto:contacto@roccmach.com">contacto@roccmach.com</a><span>Guadalajara, Jalisco · México</span><a href="https://www.roccmach.com/" target="_blank" rel="noopener noreferrer">Conoce ROCCMACH</a></div></div><div class="footer-bottom"><span>© 2026 ROCCMACH Maquinaria Industrial.</span><div><a href="https://www.roccmach.com/aviso-de-privacidad" target="_blank" rel="noopener noreferrer">Aviso de Privacidad</a><a href="https://www.roccmach.com/terminos-y-condiciones" target="_blank" rel="noopener noreferrer">Términos y Condiciones</a></div></div></div></footer>
  <button class="floating-whatsapp" type="button" aria-label="Abrir WhatsApp para renta empresarial desde un mes" data-quick-wa="floating" hidden><svg aria-hidden="true"><use href="#icon-whatsapp"/></svg><span>Renta mensual</span></button>
  <div class="mobile-quote-bar" hidden><div><strong>DESDE UN MES</strong><span>Para empresas</span></div><button type="button" class="btn btn-green" data-quick-wa="mobile" aria-label="Abrir WhatsApp para renta empresarial desde un mes" hidden><svg aria-hidden="true"><use href="#icon-whatsapp"/></svg>WhatsApp</button></div>
  <div id="selection-notice" class="selection-notice" role="status" hidden></div>

  <svg class="svg-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
    <symbol id="icon-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></symbol>
    <symbol id="icon-boxes" viewBox="0 0 24 24"><path d="M3 12h8v9H3zM13 12h8v9h-8zM8 3h8v9H8zM12 3v4m-5 5v4m10-4v4"/></symbol>
    <symbol id="icon-space" viewBox="0 0 24 24"><path d="M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5M8 8h8v8H8z"/></symbol>
    <symbol id="icon-lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></symbol>
    <symbol id="icon-phone" viewBox="0 0 24 24"><path d="m7 3 3 5-2 2c1 3 3 5 6 6l2-2 5 3v3c-9 3-21-9-18-18h4z"/></symbol>
    <symbol id="icon-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-14 4h3m4 0h3"/></symbol>
    <symbol id="icon-tool" viewBox="0 0 24 24"><path d="M21 3a6 6 0 0 1-8 8l-8 9a2 2 0 0 1-3-3l9-8a6 6 0 0 1 8-8l-4 4 4 4 4-4z"/></symbol>
    <symbol id="icon-truck" viewBox="0 0 24 24"><path d="M1 4h13v13H1zM14 9h5l4 4v4h-9"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></symbol>
    <symbol id="icon-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></symbol>
    <symbol id="icon-file" viewBox="0 0 24 24"><path d="M14 2H5v20h14V7l-5-5zm0 0v5h5M8 12h8m-8 4h6"/></symbol>
    <symbol id="icon-user" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/></symbol>
    <symbol id="icon-chat" viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-9 9c-2 0-3-.5-4-1l-6 2 2-6c-.5-1-1-2-1-4a9 9 0 0 1 18 0zM8 10h8m-8 4h5"/></symbol>
    <symbol id="icon-whatsapp" viewBox="0 0 24 24"><path d="M20.5 3.5A11 11 0 0 0 3.2 16.8L2 22l5.3-1.4a11 11 0 0 0 13.2-17.1z"/><path d="m8 6 2 4-1.5 1c1 2 2.5 3.5 4.5 4.5L14 14l4 2c0 2-1.5 3-3.5 2C10 16.5 7.5 14 6 9.5 5 7.5 6 6 8 6z"/></symbol>
  </defs></svg>
</div>
</body>
</html>
`;

export function GET() {
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
