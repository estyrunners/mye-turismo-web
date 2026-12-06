(function () {
  'use strict';
  const salidas = (window.PAQUETES || []).filter(p => (p.tags || []).includes('carnavales'));
  const ui = window.MYE_CATALOGO;
  const e = ui.escapar;
  const detalle = document.getElementById('carnavales-detalle');
  function tarjetaBreve(p) {
    const href = 'viaje.html?paquete=' + encodeURIComponent(p.id);
    const descripcion = p.hotel ? p.hotel + ' · ' + p.duracion : 'Termas y carnaval, con transporte ida y vuelta.';
    const gastos = p.salidas ? 'Gastos adicionales según la propuesta.' : p.gastosAdministrativos ? '+ ' + ui.dinero(p.gastosAdministrativos, p.moneda) + ' de gastos por persona.' : 'Consultá gastos adicionales.';
    return `<article class="paq paq-con-foto carnaval-resumen" id="${e(p.id)}">
      <a class="carnaval-portada" href="${e(href)}" aria-label="Ver detalles de ${e(p.nombre)}"><figure class="paq-foto"><img src="${e(p.foto)}" alt="${e(p.fotoAlt)}" width="1600" height="1000" loading="lazy" decoding="async"></figure></a>
      <div class="paq-head"><h3><a href="${e(href)}">${e(p.nombre)}</a></h3><p class="carnaval-descripcion">${e(descripcion)}</p></div>
      <div class="paq-precio"><span class="paq-precio-label">Desde</span><span class="paq-precio-valor">${ui.dinero(ui.precioMostrado(p), p.moneda)}</span><span class="paq-precio-nota">por persona · ${e(gastos)}</span></div>
      <a class="btn btn-primary" href="${e(href)}" aria-label="Ver paquete: ${e(p.nombre)}">Ver paquete</a>
    </article>`;
  }
  if (detalle) {
    const id = new URLSearchParams(window.location.search).get('paquete');
    const paquete = salidas.find(p => p.id === id);
    document.getElementById('carnavales-no-encontrado').hidden = !!paquete;
    if (paquete) {
      document.title = paquete.nombre + ' | MyE Turismo';
      document.getElementById('viaje-titulo').textContent = paquete.nombre;
      detalle.innerHTML = ui.tarjeta(paquete, { abierto: true });
      detalle.querySelectorAll('details').forEach(d => { d.open = true; });
    }
    document.getElementById('creditos-carnavales').textContent = paquete?.fotoCredito || '';
    return;
  }
  ['full-day', 'alojamiento'].forEach(grupo => {
    const paquetes = salidas.filter(p => grupo === 'full-day' ? p.puerta === 'full-day' : p.puerta !== 'full-day');
    document.getElementById('salidas-carnavales-' + grupo).innerHTML = paquetes.map(tarjetaBreve).join('');
    document.getElementById('carnavales-' + grupo).hidden = paquetes.length === 0;
  });
  document.getElementById('carnavales-espera').hidden = salidas.length > 0;
  document.getElementById('creditos-carnavales').textContent = [...new Set(salidas.filter(p => p.fotoCredito).map(p => p.fotoCredito))].join(' · ');
})();
