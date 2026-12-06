(function () {
  'use strict';
  const salidas = (window.PAQUETES || []).filter(p => (p.tags || []).includes('carnavales'));
  ['full-day', 'alojamiento'].forEach(grupo => {
    const paquetes = salidas.filter(p => grupo === 'full-day' ? p.puerta === 'full-day' : p.puerta !== 'full-day');
    document.getElementById('salidas-carnavales-' + grupo).innerHTML = paquetes.map(p => window.MYE_CATALOGO.tarjeta(p)).join('');
    document.getElementById('carnavales-' + grupo).hidden = paquetes.length === 0;
  });
  document.getElementById('carnavales-espera').hidden = salidas.length > 0;
  document.getElementById('creditos-carnavales').textContent = [...new Set(salidas.filter(p => p.fotoCredito).map(p => p.fotoCredito))].join(' · ');
})();
