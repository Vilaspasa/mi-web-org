(function(w, d, s, l, i) {
  // 1. Inicializa el dataLayer y la función gtag (tal como tienes en tu snippet)
  w[l] = w[l] || [];
  w[l].push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js'
  });

  // Opcional: mantén la función gtag si tus eventos la usan directamente
  w.gtag = w.gtag || function() { w[l].push(arguments); };
  w.gtag('js', new Date());

  // 2. Crea e inyecta dinámicamente la etiqueta <script> de Google Tag Manager
  var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l !== 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', 'GTM-56ZLFPCD');
