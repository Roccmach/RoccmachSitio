/* The monthly quick chat and reviewed form share one click event per page.
   Neither path confirms a message, a lead in the CRM, or a rental. */
(() => {
  'use strict';
  const root = document.getElementById('rocc-rental-root');
  if (!root) return;
  const $ = selector => root.querySelector(selector);
  const $$ = selector => [...root.querySelectorAll(selector)];
  const form = $('#rental-form');
  const whatsappButton = $('#whatsapp-send');
  const whatsappUrl = whatsappButton.dataset.whatsappUrl;
  const review = $('#quote-review');
  const isOfficial = location.protocol === 'https:' && ['www.roccmach.com','roccmach.com'].includes(location.hostname);
  const monthlyTerms = new Map([
    ['1 mes', '1m'], ['2 a 3 meses', '2_3m'], ['4 a 6 meses', '4_6m'], ['Más de 6 meses', '7m_plus']
  ]);
  let reviewedTerm = '';
  let monthlyClickReported = false;
  const card = $('.quote-card');
  const mobileBar = $('.mobile-quote-bar');
  const quickButtons = $$('[data-quick-wa]');
  const error = $('#form-error');
  let step = 1;
  let started = false;
  let message = '';
  let noticeTimer;
  const attribution = {};
  const query = new URLSearchParams(location.search);
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid','fbclid'].forEach(key => {
    const value = query.get(key);
    if (value) attribution[key] = value.replace(/[\r\n<>]/g, '').slice(0,220);
  });
  // Use the Google tag already loaded by GTM-57X9PQ9C. Never put form values or the
  // WhatsApp URL in Analytics. Keep the original dataLayer events for diagnostics.
  function googleTag() {
    (window.dataLayer = window.dataLayer || []).push(arguments);
  }
  function measure(eventName, fields = {}) {
    if (!isOfficial) return;
    try {
      googleTag('event', eventName, {send_to:'G-481MRG4Z9S', landing:'renta_mensual', ...fields});
    } catch { /* Tracking must never prevent a customer from reaching sales. */ }
  }
  function track(event, detail = {}) {
    try {
      (window.dataLayer = window.dataLayer || []).push({event, landing:'renta_mensual', ...detail});
    } catch { /* Continue the form if the tag layer is unavailable. */ }
    switch (event) {
      case 'rental_form_start':
      case 'rental_short_request_selected':
        measure(event);
        break;
      case 'rental_form_step':
        measure(event, {form_step:detail.step});
        break;
      case 'rental_quote_review':
        measure(event, {rental_term:monthlyTerms.get(detail.duration)});
        break;
      case 'phone_click':
        measure('rental_phone_click');
        break;
    }
  }
  function clearError() {
    error.hidden = true;
    error.textContent = '';
    $$('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
  }
  function showError(text, target) {
    error.textContent = text;
    error.hidden = false;
    if (target) {target.setAttribute('aria-invalid','true');target.focus();}
  }
  function moveToCard() {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({behavior:smooth?'smooth':'auto',block:'start'});
  }
  function setStep(number, focus = true) {
    step = number;
    clearError();
    form.hidden = false;
    review.hidden = true;
    reviewedTerm = '';
    syncQuickChat();
    $$('.form-step').forEach(el => el.hidden = Number(el.dataset.step) !== number);
    $$('.stepper li').forEach((el,i) => {
      el.classList.toggle('done', i+1 < number);
      if(i+1 === number) el.setAttribute('aria-current','step'); else el.removeAttribute('aria-current');
    });
    $('#step-count').textContent = `Paso ${number} de 3`;
    if (focus) {
      moveToCard();
      const heading = $(`[data-step="${number}"] h3`);
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
  }
  function isShort() {return form.elements.duration.value === 'Menos de un mes';}
  function syncQuickChat() {
    const allow = !isShort() && review.hidden;
    quickButtons.forEach(button => {button.hidden = !allow;});
    $('#quick-note').hidden = !allow;
    $('.quick-option').hidden = !allow || step !== 1;
    mobileBar.hidden = !allow;
  }
  function durationChanged() {
    clearError();
    syncQuickChat();
    $('#short-notice').hidden = !isShort();
    $('#monthly-fields').hidden = isShort();
    if(isShort()) track('rental_short_request_selected');
  }
  function syncIndustry() {
    const other = form.elements.industry.value === 'Otra';
    $('#other-industry-field').hidden = !other;
    form.elements.other_industry.disabled = !other;
    form.elements.other_industry.required = other;
  }
  form.elements.industry.addEventListener('change', () => {
    syncIndustry();
    clearError();
  });
  syncIndustry();
  function restoreForm() {
    syncIndustry();
    syncQuickChat();
    $('#short-notice').hidden = !isShort();
    $('#monthly-fields').hidden = isShort();
  }
  window.addEventListener('pageshow', restoreForm);
  function validateCurrent() {
    clearError();
    if(step === 1) {
      if(!form.elements.duration.value) {showError('Elige por cuánto tiempo necesitas el equipo.',form.elements.duration[0]);return false;}
      if(isShort()) {showError('Para este plazo, utiliza el contacto de otra modalidad.');return false;}
    }
    const controls = [...$(`[data-step="${step}"]`).querySelectorAll('input,select,textarea')];
    for(const control of controls) {
      if(control.type === 'radio' || control.disabled) continue;
      if(control.name === 'industry' && !control.value) {
        showError('Selecciona el giro de tu empresa.', control);return false;
      }
      if(control.name === 'other_industry' && control.value.trim().length < 2) {
        showError('Escribe a qué se dedica tu empresa para continuar.', control);return false;
      }
      if(control.required && ((control.type === 'checkbox' && !control.checked) || (control.type !== 'checkbox' && !control.value.trim()))) {
        showError(control.type === 'checkbox' ? 'Revisa el Aviso de Privacidad y confirma que aceptas ser contactado.' : 'Completa los campos marcados con asterisco para continuar.',control);return false;
      }
      if(control.value && !control.checkValidity()) {showError(control.type === 'email'?'Revisa el formato de tu correo.':control.name==='quantity'?'Indica una cantidad entera entre 1 y 100 equipos.':control.name==='start'?'La fecha de inicio debe ser hoy o una fecha posterior.':'Revisa el dato marcado antes de continuar.',control);return false;}
    }
    if(step === 1 && (form.elements.company.value.trim().length < 2 || form.elements.municipality.value.trim().length < 2)) {
      const el = form.elements.company.value.trim().length < 2 ? form.elements.company : form.elements.municipality;
      showError('Escribe el nombre de la empresa y el municipio con al menos dos caracteres.',el);return false;
    }
    if(step === 3) {
      const digits = form.elements.phone.value.replace(/\D/g,'');
      if(digits.length < 10 || digits.length > 15 || !/^[+\d\s().-]+$/.test(form.elements.phone.value)) {showError('Escribe un teléfono válido: 10 dígitos en México o hasta 15 con clave de país.',form.elements.phone);return false;}
      if(form.elements.contact.value.trim().length < 2) {showError('Escribe tu nombre de contacto.',form.elements.contact);return false;}
    }
    return true;
  }
  function notify(text) {
    const box=$('#selection-notice');box.textContent=text;box.hidden=false;
    clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>box.hidden=true,4200);
  }
  function beginForm() {
    if(!started) {started=true;track('rental_form_start');}
  }
  form.addEventListener('input', beginForm, {once:true});
  form.addEventListener('change', beginForm, {once:true});
  $$('input[name="duration"]').forEach(el=>el.addEventListener('change',durationChanged));
  $$('[data-next]').forEach(el=>el.addEventListener('click',()=>{if(validateCurrent()){const next=Number(el.dataset.next);track('rental_form_step',{step:next});setStep(next);}}));
  $$('[data-back]').forEach(el=>el.addEventListener('click',()=>setStep(Number(el.dataset.back))));
  const today = new Date();
  $('#start').min = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  form.addEventListener('submit', event => {
    event.preventDefault();
    // Pressing Enter on an earlier step advances that step instead of bypassing qualification.
    if(step < 3) {if(validateCurrent()) {track('rental_form_step',{step:step+1});setStep(step+1);}return;}
    if(!validateCurrent()) return;
    if(!monthlyTerms.has(form.elements.duration.value)) {setStep(1);durationChanged();showError('Selecciona un plazo mensual para esta solicitud.');return;}
    const data = Object.fromEntries(new FormData(form));
    Object.keys(data).forEach(key=>data[key]=String(data[key]).trim());
    const industry = data.industry === 'Otra' ? data.other_industry : data.industry;
    const date = data.start ? new Date(`${data.start}T12:00:00`).toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'}) : 'Por definir';
    const lines = [
      'Hola ROCCMACH, quiero cotizar renta mensual de montacargas para mi empresa.',
      '',`Empresa: ${data.company}`,`Giro de la empresa: ${industry}`,`Municipio: ${data.municipality}`,`Plazo: ${data.duration}`,`Equipo: ${data.equipment}`,`Cantidad: ${data.quantity}`,`Capacidad aproximada: ${data.capacity}`,...(data.use?[`Operación: ${data.use}`]:[]),`Inicio estimado: ${date}`,
      ...(data.height?[`Altura: ${data.height}`]:[]),...(data.shifts?[`Horas / turnos: ${data.shifts}`]:[]),`Operador: ${data.operator||'Por definir'}`,...(data.notes?[`Detalles: ${data.notes}`]:[]),
      ...(data.fleet_brief?['',`Planeación de unidades: ${data.fleet_brief}`]:[]),...(data.guide_brief?['','Guía de operación:',data.guide_brief]:[]),
      '',`Contacto: ${data.contact}`,`Teléfono: ${data.phone}`,...(data.email?[`Correo: ${data.email}`]:[]),
      '','Origen: landing de renta mensual',...Object.entries(attribution).map(([key,value])=>`${key}: ${value}`),
      '','Quedo pendiente de la disponibilidad y de las condiciones de la cotización.'
    ];
    message=lines.join('\n');
    const summary=[['Empresa',data.company],['Giro de la empresa',industry],...(data.use?[['Operación',data.use]]:[]),['Municipio',data.municipality],['Plazo',data.duration],['Equipo',`${data.quantity} × ${data.equipment}`],['Capacidad',data.capacity],['Inicio',date],...(data.fleet_brief?[['Planeación',data.fleet_brief]]:[]),...(data.guide_brief?[['Guía',data.guide_brief]]:[]),['Contacto',`${data.contact} · ${data.phone}`]];
    const dl=$('#review-details');dl.replaceChildren();
    summary.forEach(([key,value])=>{const row=document.createElement('div');const dt=document.createElement('dt');const dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;row.append(dt,dd);dl.append(row);});
    $('#message-preview').textContent=message;
    reviewedTerm=monthlyTerms.get(data.duration);
    form.hidden=true;review.hidden=false;$('#step-count').textContent='Revisión';
    syncQuickChat();
    $$('.stepper li').forEach(el=>{el.removeAttribute('aria-current');el.classList.add('done');});
    track('rental_quote_review',{duration:data.duration,equipment_type:data.equipment});
    // This is a prepared request, not a sent message, CRM-qualified lead, or confirmed rental.
    moveToCard();$('#quote-review h3').tabIndex=-1;$('#quote-review h3').focus({preventScroll:true});
  });
  $('#edit-quote').addEventListener('click',()=>setStep(1));
  $('#copy-message').addEventListener('click',async()=>{
    try {await navigator.clipboard.writeText(message);$('#copy-feedback').textContent='Mensaje copiado. Puedes pegarlo en tu conversación con ROCCMACH.';}
    catch {$('#copy-feedback').textContent='Abre «Ver el mensaje completo» para seleccionarlo y copiarlo.';$('.message-details').open=true;}
  });
  function openMonthlyChat(text, path, placement, term) {
    // Keep the message out of outbound-link analytics. The user sends it in WhatsApp.
    window.open(whatsappUrl + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    if (monthlyClickReported) return;
    monthlyClickReported = true;
    const fields = {request_type:'monthly', rental_term:term, contact_path:path, cta_placement:placement};
    track('rental_whatsapp_open', {...fields, duration:path === 'quick' ? 'Desde un mes' : form.elements.duration.value});
    measure('Click_whatsapp', fields);
  }
  quickButtons.forEach(button => button.addEventListener('click', () => {
    if (isShort() || !review.hidden || button.hidden) return;
    // The quick path never copies personal data or unfinished fields from the form.
    const text = 'Hola ROCCMACH, quiero cotizar la renta de montacargas para mi empresa por un mes o más. ¿Qué opciones tienen y qué datos necesitan para cotizar?';
    openMonthlyChat(text,'quick',button.dataset.quickWa,'1m_plus');
  }));
  whatsappButton.addEventListener('click', () => {
    if (review.hidden || !form.hidden || !message || !reviewedTerm ||
        reviewedTerm !== monthlyTerms.get(form.elements.duration.value) ||
        !form.elements.privacy.checked || !form.checkValidity()) return;
    openMonthlyChat(message,'detailed','review',reviewedTerm);
  });
  $('#short-contact').addEventListener('click', () => {
    if (!isShort() || form.hidden) return;
    track('rental_whatsapp_open', {request_type:'short'});
    measure('rental_short_whatsapp');
  });
  $$('[data-event]').forEach(el=>el.addEventListener('click',()=>track(el.dataset.event,{placement:'rental_landing'})));
  $$('[data-cta]').forEach(el=>el.addEventListener('click',()=>track('rental_quote_cta',{placement:el.dataset.cta})));
  function selectAndQuote(field,value,label) {
    form.elements[field].value=value;
    setStep(1,false);durationChanged();beginForm();
    $('#cotizar').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    notify(`${label}: ${value}. Elige tu plazo para continuar.`);
    track('rental_selection',{selection_type:field,selection_value:value});
  }
  $$('.equipment-cta').forEach(button=>button.addEventListener('click',()=>selectAndQuote('equipment',button.dataset.equipment,'Equipo seleccionado')));
  // A warehouse, plant or distribution center can belong to any industry.
  $$('.use-cta').forEach(button=>button.addEventListener('click',()=>{
    selectAndQuote('use',button.dataset.use,'Operación seleccionada');
    $('#attached-use-text').textContent=button.dataset.use;
    $('#attached-use').hidden=false;
  }));
  $('#remove-use').addEventListener('click',()=>{
    form.elements.use.value='';
    $('#attached-use').hidden=true;
    notify('Operación retirada de la solicitud.');
  });
  // Optional planning tools add context without replacing company, contact, or free-form notes.
  const guide=$('#equipment-guide');
  const environmentHints={
    'Interior':'Comparte condiciones de ventilación, altura libre y disponibilidad de energía para revisar el equipo.',
    'Exterior':'Comparte el tipo de piso, desniveles y condiciones del área donde trabajará el equipo.',
    'Interior y exterior':'Describe las dos zonas y el recorrido entre ellas para revisar la compatibilidad del equipo.'
  };
  guide.addEventListener('change',event=>{
    if(event.target.name==='environment') $('#environment-hint').textContent=environmentHints[event.target.value];
  });
  guide.addEventListener('submit',event=>{
    event.preventDefault();
    const data=Object.fromEntries(new FormData(guide));
    const guideLines=[['environment','Entorno'],['weight','Peso de la carga'],['height','Altura requerida'],['dimensions','Tipo y dimensiones'],['space','Pasillos, piso y accesos']].flatMap(([key,label])=>data[key]?.trim()?[`${label}: ${data[key].trim()}`]:[]);
    const brief=guideLines.length?guideLines.join('\n'):'Necesito asesoría para definir carga, altura y espacio de trabajo.';
    form.elements.guide_brief.value=brief;
    $('#attached-guide-text').textContent=brief;
    $('#attached-guide').hidden=false;
    if(!form.elements.equipment.value) form.elements.equipment.value='Necesito asesoría';
    if(!form.elements.capacity.value) form.elements.capacity.value='Necesito asesoría';
    setStep(1);durationChanged();beginForm();
    notify('Guía añadida. Completa el plazo y los datos de tu empresa.');
    track('rental_guide_added',{fields_completed:guideLines.length});
  });
  $('#remove-guide').addEventListener('click',()=>{
    form.elements.guide_brief.value='';$('#attached-guide').hidden=true;
    notify('Guía retirada de la solicitud.');
  });
  const fleet=$('#fleet-planner');
  function validFleetQuantity(){const q=fleet.elements.quantity;return q.value!==''&&q.checkValidity()&&Number.isInteger(Number(q.value));}
  function updateFleetSummary(){
    const q=Number(fleet.elements.quantity.value);
    $('#fleet-count-summary').textContent=validFleetQuantity()?`${q} ${q===1?'equipo':'equipos'}`:'Define la cantidad';
    $('#fleet-duration-summary').textContent=`durante ${fleet.elements.duration.value.toLowerCase()}`;
    $('#fleet-location-summary').textContent=`${fleet.elements.locations.value} · ${fleet.elements.mix.value}`;
    if(validFleetQuantity()){$('#fleet-error').hidden=true;fleet.elements.quantity.removeAttribute('aria-invalid');}
  }
  fleet.addEventListener('input',updateFleetSummary);
  fleet.addEventListener('change',updateFleetSummary);
  fleet.addEventListener('submit',event=>{
    event.preventDefault();
    if(!validFleetQuantity()){
      $('#fleet-error').textContent='Indica una cantidad entera entre 1 y 100 equipos.';
      $('#fleet-error').hidden=false;fleet.elements.quantity.setAttribute('aria-invalid','true');fleet.elements.quantity.focus();return;
    }
    form.elements.quantity.value=fleet.elements.quantity.value;
    form.elements.duration.value=fleet.elements.duration.value;
    form.elements.fleet_brief.value=`${fleet.elements.locations.value}. ${fleet.elements.mix.value}.`;
    $('#attached-fleet-text').textContent=form.elements.fleet_brief.value;
    $('#attached-fleet').hidden=false;
    if(fleet.elements.mix.value!=='El mismo tipo de equipo'||!form.elements.equipment.value) form.elements.equipment.value='Necesito asesoría';
    setStep(1);durationChanged();beginForm();
    notify('Cantidad y plazo añadidos. Continúa con los datos de tu empresa.');
    track('rental_fleet_planned',{quantity:Number(fleet.elements.quantity.value),duration:fleet.elements.duration.value,locations_type:fleet.elements.locations.value});
  });
  $('#remove-fleet').addEventListener('click',()=>{form.elements.fleet_brief.value='';$('#attached-fleet').hidden=true;notify('Detalle de sedes retirado. Puedes ajustar cantidad y plazo en la solicitud.');});
  const deliveryItems=$$('input[name="delivery-item"]');
  deliveryItems.forEach(item=>item.addEventListener('change',()=>{
    const count=deliveryItems.filter(input=>input.checked).length;
    $('#delivery-count').textContent=`${count} de ${deliveryItems.length}`;
    $('#delivery-progress').value=count;
    $('#delivery-progress').textContent=`${count} de ${deliveryItems.length}`;
    $('#delivery-feedback').textContent=count===deliveryItems.length?'Información reunida. El siguiente paso es revisarla con ROCCMACH.':count?`Te ${count===3?'falta 1 punto':'faltan '+(deliveryItems.length-count)+' puntos'} por revisar con tu equipo.`:'Marca los puntos que ya revisaste con tu equipo.';
  }));
  $('#copy-checklist').addEventListener('click',async()=>{
    const checklist=['ROCCMACH · Preparación para la entrega de equipo','',...deliveryItems.map(item=>`${item.checked?'[Revisado]':'[Por revisar]'} ${item.value}`),'','La entrega, el equipo y los requisitos se confirman con ROCCMACH.'].join('\n');
    try{await navigator.clipboard.writeText(checklist);$('#checklist-copy-feedback').textContent='Lista copiada. Puedes compartirla con tu equipo.';$('#checklist-copy-fallback').hidden=true;}
    catch{const fallback=$('#checklist-copy-fallback');fallback.value=checklist;fallback.hidden=false;fallback.focus();fallback.select();$('#checklist-copy-feedback').textContent='Selecciona y copia la lista que aparece abajo.';}
    track('rental_delivery_checklist_copy',{items_reviewed:deliveryItems.filter(item=>item.checked).length});
  });
  const tabs=$$('[role="tab"]');
  function activateTab(tab) {
    tabs.forEach(item=>{const selected=item===tab;item.setAttribute('aria-selected',String(selected));item.tabIndex=selected?0:-1;$('#'+item.getAttribute('aria-controls')).hidden=!selected;});
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>activateTab(tab));
    tab.addEventListener('keydown',event=>{
      let target;
      if(event.key==='ArrowRight')target=tabs[(i+1)%tabs.length];
      if(event.key==='ArrowLeft')target=tabs[(i+tabs.length-1)%tabs.length];
      if(event.key==='Home')target=tabs[0];if(event.key==='End')target=tabs.at(-1);
      if(target){event.preventDefault();activateTab(target);target.focus();}
    });
  });
  const menuButton=$('.menu-toggle'), menu=$('#mobile-menu');
  function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menú');}
  menuButton.addEventListener('click',()=>{const opening=menu.hidden;menu.hidden=!opening;menuButton.setAttribute('aria-expanded',String(opening));menuButton.setAttribute('aria-label',opening?'Cerrar menú':'Abrir menú');});
  $$('#mobile-menu a').forEach(link=>link.addEventListener('click',closeMenu));
  root.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});
  const header=$('.site-header');
  let scrollTick=false;
  window.addEventListener('scroll',()=>{if(!scrollTick){scrollTick=true;requestAnimationFrame(()=>{header.classList.toggle('is-sticky',window.scrollY>120);scrollTick=false;});}},{passive:true});
  header.classList.toggle('is-sticky',window.scrollY>120);
  restoreForm();
  if('IntersectionObserver' in window){
    const visible = new Set();
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      mobileBar.classList.toggle('is-hidden', visible.size > 0);
      $('.floating-whatsapp').classList.toggle('is-hidden', visible.size > 0);
    },{threshold:0, rootMargin:'-75px 0px -75px 0px'});
    observer.observe(card);
    observer.observe($('.hero-actions'));
  }
  track('rental_landing_view');
})();
