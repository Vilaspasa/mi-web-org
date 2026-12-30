(function () {
  if (document.querySelector('.benova-header')) return;

  const style = document.createElement('style');
  style.textContent = `
    .benova-header {
      background: linear-gradient(135deg, #241711 0%, #3d271d 100%);
      color: #faf5ee;
      padding: 0 0 4rem 0;
      text-align: center;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    }

    /* TU CSS DEL MENÚ EXACTO SIN CAMBIOS */
    .menu-benova {
      position: relative;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      padding: 15px 5%;
      background: #34383C;
      border-bottom: 1px solid #D6B95E;
      z-index: 1000;
      margin-bottom: 3rem;
    }

    .menu-toggle {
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

    .menu-toggle span {
      display: block;
      width: 100%;
      height: 2px;
      background: #D6B95E;
    }

    .menu-enlaces {
      display: none;
      position: absolute;
      top: 100%;
      right: 5%;
      min-width: 220px;
      background: #34383C;
      border: 1px solid #6F5C2D;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.25);
      text-align: left;
    }

    .menu-enlaces.menu-abierto {
      display: flex;
      flex-direction: column;
    }

    .menu-enlaces a {
      display: block;
      padding: 14px 20px;
      color: #EEEEEE;
      text-decoration: none;
      border-bottom: 1px solid #55595D;
      transition: background 0.3s, color 0.3s;
    }

    .menu-enlaces a:last-child {
      border-bottom: none;
    }

    .menu-enlaces a:hover {
      background: #454B50;
      color: #D6B95E;
    }

    .menu-toggle:focus-visible,
    .menu-enlaces a:focus-visible {
      outline: 2px solid #D6B95E;
      outline-offset: 3px;
    }

    /* TU CSS DEL HEADER EXACTO */
    .benova-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }
    .benova-title {
      font-size: clamp(2.2rem, 5vw, 3.5rem);
      font-weight: 800;
      color: #faf5ee;
      margin: 0;
      letter-spacing: -0.02em;
    }
    .benova-line {
      width: 70px;
      height: 4px;
      background-color: #f2b705;
      margin: 0.85rem auto 1rem auto;
      border-radius: 2px;
    }
    .benova-subtitle {
      font-size: clamp(1.1rem, 2.5vw, 1.4rem);
      font-weight: 400;
      color: #d6c7b8;
      margin: 0;
    }
  `;
  document.head.appendChild(style);

  const headerHTML = `
    <header class="benova-header">
      <nav class="menu-benova">
        <button class="menu-toggle" aria-label="Abrir menú" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
        <div class="menu-enlaces">
          <a href="/index.html">Inicio</a>
      <a href="/voyager.html">Voyager ¿sabemos donde esta realmente?</a>
      <a href="/la-daga-de-tutankamon.html">La daga meteoritica de Tutankamón</a>
 <a href="/las-piedras-de-la-empunadura/">Las piedras de la empuñadura</a>
<a href="/el-meteorito.html">El meteorito de Kharga </a>
      <a href="/oklo.html">Oklo-el reactor nuclear Terrestre</a>
    <a href="/gliese-445">Gliese-445-Esperando a Voyager 1</a>
        </div>
      </nav>

      <div class="benova-container">
        <h1 class="benova-title">Benova16</h1>
        <div class="benova-line"></div>
        <p class="benova-subtitle">Tecnología, cultura y conocimiento</p>
      </div>
    </header>
  `;

  function insertarHeader() {
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    const toggle = document.querySelector('.menu-toggle');
    const enlaces = document.querySelector('.menu-enlaces');

    if (toggle && enlaces) {
      toggle.addEventListener('click', () => {
        const abierto = enlaces.classList.toggle('menu-abierto');
        toggle.setAttribute('aria-expanded', abierto);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertarHeader);
  } else {
    insertarHeader();
  }
})();







