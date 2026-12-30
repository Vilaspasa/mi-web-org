(function () {
  // Evitar que se ejecute dos veces si se carga accidentalmente duplicado
  if (document.querySelector('.benova-header')) return;

  // 1. Crear e inyectar los estilos CSS (Header + Menú + Responsive)
  const style = document.createElement('style');
  style.textContent = `
    .benova-header {
      background: linear-gradient(135deg, #241711 0%, #3d271d 100%);
      color: #faf5ee;
      padding: 1.5rem 1.5rem 4rem 1.5rem;
      text-align: center;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
      position: relative;
    }

    /* Barra de navegación superior */
    .benova-nav {
      max-width: 1100px;
      margin: 0 auto 2.5rem auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .benova-logo-mini {
      font-weight: 800;
      font-size: 1.25rem;
      color: #faf5ee;
      text-decoration: none;
      letter-spacing: -0.02em;
    }
    .benova-logo-mini span {
      color: #f2b705;
    }

    /* Enlaces del menú */
    .benova-menu {
      list-style: none;
      display: flex;
      gap: 1.75rem;
      margin: 0;
      padding: 0;
    }
    .benova-menu a {
      color: #d6c7b8;
      text-decoration: none;
      font-weight: 500;
      font-size: 1rem;
      transition: color 0.2s ease;
    }
    .benova-menu a:hover {
      color: #f2b705;
    }

    /* Botón hamburguesa (oculto en PC) */
    .benova-burger {
      display: none;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      flex-direction: column;
      gap: 5px;
    }
    .benova-burger span {
      display: block;
      width: 26px;
      height: 3px;
      background-color: #f2b705; /* Amarillo dorado a juego */
      border-radius: 2px;
      transition: transform 0.3s ease, opacity 0.3s ease;
    }

    /* Contenido central del Header */
    .benova-container {
      max-width: 900px;
      margin: 0 auto;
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

    /* Diseño adaptable para móviles */
    @media (max-width: 768px) {
      .benova-burger {
        display: flex;
      }
      .benova-menu {
        display: none;
        flex-direction: column;
        gap: 1rem;
        background-color: #1c110c;
        position: absolute;
        top: 4.5rem;
        left: 1.5rem;
        right: 1.5rem;
        padding: 1.5rem;
        border-radius: 8px;
        border: 1px solid #4a3024;
        box-shadow: 0 10px 25px rgba(0,0,0,0.4);
        z-index: 1000;
      }
      .benova-menu.is-open {
        display: flex;
      }
    }
  `;
  document.head.appendChild(style);

  // 2. Crear la estructura HTML del header y el menú
  const headerHTML = `
    <header class="benova-header">
      <nav class="benova-nav" aria-label="Navegación principal">
        <a href="/" class="benova-logo-mini">Benova<span>16</span></a>
        
        <button class="benova-burger" aria-label="Abrir menú" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul class="benova-menu">
          <a href="/index.html">Inicio</a>
      <a href="/voyager.html">Voyager ¿sabemos donde esta realmente?</a>
      <a href="/la-daga-de-tutankamon.html">La daga meteoritica de Tutankamón</a>
 <a href="/las-piedras-de-la-empunadura/">Las piedras de la empuñadura</a>
<a href="/el-meteorito.html">El meteorito de Kharga </a>
      <a href="/oklo.html">Oklo-el reactor nuclear Terrestre</a>
    <a href="/gliese-445">Gliese-445-Esperando a Voyager 1</a>
      </nav>

      <div class="benova-container">
        <h1 class="benova-title">Benova16</h1>
        <div class="benova-line"></div>
        <p class="benova-subtitle">Tecnología, cultura y conocimiento</p>
      </div>
    </header>
  `;

  // 3. Insertar en el documento y activar la interactividad del menú
  function insertarHeader() {
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    const burger = document.querySelector('.benova-burger');
    const menu = document.querySelector('.benova-menu');

    if (burger && menu) {
      burger.addEventListener('click', () => {
        const abierto = menu.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', abierto);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertarHeader);
  } else {
    insertarHeader();
  }
})();





