(function () {
  // Evitar que se ejecute dos veces si se carga accidentalmente duplicado
  if (document.querySelector('.benova-header')) return;

  // 1. Crear e inyectar los estilos CSS
  const style = document.createElement('style');
  style.textContent = `
    .benova-header {
      background: linear-gradient(135deg, #241711 0%, #3d271d 100%);
      color: #faf5ee;
      padding: 4rem 1.5rem;
      text-align: center;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    }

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
  `;
  document.head.appendChild(style);

  // 2. Crear la estructura HTML del header
  const headerHTML = `
    <header class="benova-header">
      <div class="benova-container">
        <h1 class="benova-title">Benova16</h1>
        <div class="benova-line"></div>
        <p class="benova-subtitle">Tecnología, cultura y conocimiento</p>
      </div>
    </header>
  `;

  // 3. Insertar en el documento cuando el DOM esté listo
  function insertarHeader() {
    // Si tienes un contenedor específico, puedes cambiar document.body por:
    // const destino = document.getElementById('tu-contenedor');
    document.body.insertAdjacentHTML('afterbegin', headerHTML);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertarHeader);
  } else {
    insertarHeader();
  }
})();


El mié, 30 dic 2026, 12:30 p. m., Millan Vilaspasa <benjaminmillanvilaspasa@gmail.com> escribió:
<header class="benova-header">
  <div class="benova-container">
    <h1 class="benova-title">Benova16</h1>
    <div class="benova-line"></div>
    <p class="benova-subtitle">Tecnología, cultura y conocimiento</p>
  </div>
</header>

<style>
  .benova-header {
    /* Degradado marrón oscuro elegante */
    background: linear-gradient(135deg, #241711 0%, #3d271d 100%);
    color: #faf5ee;
    padding: 4rem 1.5rem;
    text-align: center;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .benova-container {
    max-width: 900px;
    margin: 0 auto;
  }

  .benova-title {
    font-size: clamp(2.2rem, 5vw, 3.5rem);
    font-weight: 800;
    color: #faf5ee; /* Blanco cálido para máxima lectura */
    margin: 0;
    letter-spacing: -0.02em;
  }

  .benova-line {
    width: 70px;
    height: 4px;
    background-color: #f2b705; /* Amarillo dorado a juego con la hamburguesa */
    margin: 0.85rem auto 1rem auto;
    border-radius: 2px;
  }

  .benova-subtitle {
    font-size: clamp(1.1rem, 2.5vw, 1.4rem);
    font-weight: 400;
    color: #d6c7b8; /* Beige suave para no competir con el título */
    margin: 0;
  }
</style>


El mié, 30 dic 2026, 12:15 p. m., millan Vilaspasa <vilaspasamillan@gmail.com> escribió:
<!-- HTML: Estructura de la cabecera -->
<header class="benova-header">
  <div class="benova-container">
    <h1 class="benova-title">Benova16</h1>
    <p class="benova-subtitle">Tecnología, cultura y conocimiento</p>
  </div>
</header>

<!-- CSS: Estilos para que luzca profesional -->
<style>
  .benova-header {
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    color: #ffffff;
    padding: 4rem 1.5rem;
    text-align: center;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  }

  .benova-container {
    max-width: 900px;
    margin: 0 auto;
  }

  .benova-title {
    font-size: clamp(2.2rem, 5vw, 3.5rem);
    font-weight: 800;
    margin: 0 0 0.5rem 0;
    letter-spacing: -0.02em;
  }

  .benova-subtitle {
    font-size: clamp(1.1rem, 2.5vw, 1.4rem);
    font-weight: 400;
    color: #cbd5e1;
    margin: 0;
  }
</style>




