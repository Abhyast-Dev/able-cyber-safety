/* Optional site-wide counter; no fabricated number if it isn't configured. */
(function () {
  'use strict';
  var config = window.ABHYAST_SITE_CONFIG || {goatCounterSiteCode: 'abhyast'};
  var code = String(config.goatCounterSiteCode || '').trim();
  if (!/^[a-zA-Z0-9-]+$/.test(code)) return;
  var container = document.getElementById('visitorCounter');
  var value = document.getElementById('visitorCountValue');
  if (!container || !value) return;
  var base = 'https://' + code + '.goatcounter.com';
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', base + '/count');
  document.head.appendChild(script);
  fetch(base + '/counter/TOTAL.json', {mode:'cors',credentials:'omit'})
    .then(function (response) { if (!response.ok) throw new Error('Counter unavailable'); return response.json(); })
    .then(function (data) {
      if (typeof data.count !== 'string' && typeof data.count !== 'number') return;
      value.textContent = String(data.count);
      container.hidden = false;
    })
    .catch(function () { /* Unconfigured or blocked: no misleading total. */ });
}());
