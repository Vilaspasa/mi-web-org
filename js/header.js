(function () {
  if (document.querySelector('.benova-header')) return;

  // 1. Cargar tipografía científica moderna (Space Grotesk) automáticamente
  if (!document.getElementById('benova-fonts')) {
    const fontLink = document.createElement('link');
    fontLink.id = 'benova-fonts';
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://googleapis.com';
    document.head.appendChild(fontLink);
  }

  // 2. Estilos CSS unificados
  const style = document.createElement('style');
  style.textContent = `
    .benova-header {
      background: linear-gradient(135deg, #3e4348 0%, #4c5258 100%);
      color: #faf5ee;
      padding: 3.5rem 0 3.5rem 0;
      text-align: center;
      font-family: 'Space Grotesk', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      border-bottom: 1px solid #D6B95E;
      position: relative;
    }

    /* Menú hamburguesa bajado a la altura del subtítulo */
    .benova-nav-top {
      position: absolute;
      bottom: 22px;
      right: 5%;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      z-index: 1000;
    }

    .benova-toggle {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
      width: 44px;
      height: 40px;
      padding: 7px;
      background: transparent;
      border: 1px solid #D6B95E;
      border-radius: 4px;
      cursor: pointer;
    }

    .benova-toggle span {
      display: block;
      width: 100%;
      height: 2px;
      background: #D6B95E;
    }

    .benova-enlaces {
      display: none;
      position: absolute;
      top: calc(100% + 12px);
      right: 0;
      min-width: 220px;
      background: #3e4348;
      border: 1px solid #6F5C2D;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.25);
      text-align: left;
      z-index: 1001;
    }

    .benova-enlaces.menu-abierto {
      display: flex;
      flex-direction: column;
    }

    .benova-enlaces a {
      display: block;
      padding: 14px 20px;
      color: #EEEEEE;
      text-decoration: none;
      border-bottom: 1px solid #55595D;
      transition: background 0.3s, color 0.3s;
    }

    .benova-enlaces a:last-child {
      border-bottom: none;
    }

    .benova-enlaces a:hover {
      background: #4c5258;
      color: #D6B95E;
    }

    .benova-toggle:focus-visible,
    .benova-enlaces a:focus-visible {
      outline: 2px solid #D6B95E;
      outline-offset: 3px;
    }

    /* Título y subtítulo con estética científica/moderna */
    .benova-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .benova-title {
      font-family: 'Space Grotesk', system-ui, sans-serif;
      font-size: clamp(2.4rem, 5.2vw, 3.6rem);
      font-weight: 700;
      color: #ffffff;
      margin: 0;
      letter-spacing: 0.04em;
      line-height: 1.1;
      /* Relieve / Sombra flotante idéntica a la imagen */
      text-shadow:
        2px 5px 6px rgba(10, 12, 15, 0.65),
        4px 12px 18px rgba(10, 12, 15, 0.50);
    }

    .benova-line {
      width: 64px;
      height: 2px;
      background-color: #D6B95E;
      margin: 1.1rem auto 1.15rem auto;
      opacity: 0.9;
    }

    .benova-subtitle {
      font-family: 'Space Grotesk', system-ui, sans-serif;
      font-size: clamp(0.85rem, 1.8vw, 1.05rem);
      font-weight: 400;
      color: #d1d5db;
      margin: 0;
      text-transform: uppercase;
      letter-spacing: 0.2em;
    }
  `;
  document.head.appendChild(style);

  // 3. Estructura HTML
  const headerHTML = `
    <header class="benova-header">
      <nav class="menu-benova benova-nav-top" aria-label="Menú principal">
        <button class="menu-toggle benova-toggle" aria-label="Abrir menú" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div class="menu-enlaces benova-enlaces">
          <a href="/index">Inicio</a>
<a href="/piramides-guiza-alineadas-orion-ciencia">Las piramides de Guiza alineadas con Orion</a>
          <a href="/voyager-1-a-un-dia-luz">Voyaager 1 a un dia luz</a>
          <a href="/voyager-2-a-que-estrella-se-dirige">Voyager 2 ¿A que estrella se dirige?</a>
<a href="/voyager">Voyager¿sabemos donde esta realmente?</a>
<a href="/del-cielo-al-faraon">Del cielo al Faraón</a>
      <a href="/oklo">Oklo-el reactor nuclear Terrestre</a>
    <a href="/gliese-445">Gliese-445-Esperando a Voyager 1</a>
        <a href="/el-rastro-de-kharga>El rastro de Kharga</a>
     <a href="/la-daga-de-tutankamon">La daga de Tutankamòn</a>
   <a href="/la-recepcion-de-la-senal">La recepcion de la señal</a>
 <a href="/la-tecnologia-de-voyager">La tecnología de Voyager</a>
 <a href="/viaje-interestelar">Viaje inter-estelar</a>
      <a href="/el-regalo-a-tutankamon">El regalo a Tutankamón</a>
 <a href="/las-piedras-de-la-empunadura/">Las piedras de la empuñadura</a>
  </div>
      </nav>
      <div class="benova-container">
        <h1 class="benova-title">Benova16</h1>
        <div class="benova-line"></div>
        <p class="benova-subtitle">Tecnología · Cultura · Conocimiento</p>
      </div>
    </header>
  `;

  // 4. Inserción y limpieza de duplicados
  function insertarHeader() {
    document.querySelectorAll('.menu-benova').forEach(el => el.remove());
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    const toggle = document.querySelector('.benova-toggle');
    const enlaces = document.querySelector('.benova-enlaces');

    if (toggle && enlaces) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const abierto = enlaces.classList.toggle('menu-abierto');
        toggle.setAttribute('aria-expanded', abierto);
      });

      document.addEventListener('click', (e) => {
        if (!enlaces.contains(e.target) && !toggle.contains(e.target)) {
          enlaces.classList.remove('menu-abierto');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertarHeader);
  } else {
    insertarHeader();
  }

  // Cargar el visor de imágenes automáticamente sin tocar los HTML
  if (!document.getElementById('benova-lightbox-script')) {
    const lbScript = document.createElement('script');
    lbScript.id = 'benova-lightbox-script';
    lbScript.src = '/js/lightbox.js'; // <-- Pon aquí la ruta real donde guardes lightbox.js
    lbScript.defer = true;
    document.head.appendChild(lbScript);
  }
  if (!document.getElementById('benova-scrolltop-script')) {
    const stScript = document.createElement('script');
    stScript.id = 'benova-scrolltop-script';
    stScript.src = '/js/scroll-top.js'; // Ajusta la ruta a tu carpeta
    stScript.defer = true;
    document.head.appendChild(stScript);
  }

})();
