document.addEventListener("DOMContentLoaded", function () {
  // 1. INYECTAR ETIQUETAS COMUNES EN EL <HEAD>
  const headComun = `
    <meta name="google-site-verification" content="k5pJDBBMeacTQX3t7crEPSpgtWKvtYu-oX-lGXlG-1s">
    <meta name="robots" content="index, follow">
    <meta name="author" content="Benova16">
    <link rel="stylesheet" href="/style/estilos.css">
  `;
  document.head.insertAdjacentHTML("beforeend", headComun);

  // 2. INYECTAR EL MENÚ HAMBURGUESA AL PRINCIPIO DEL <BODY>
  const menuHTML = `
    <nav class="menu-benova">
      <button class="menu-toggle" aria-expanded="false" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
      <div class="menu-enlaces">
        <a href="/index.html">Inicio</a>
        <a href="/voyager">Voyager</a>
        <a href="/la-daga-de-tutankamon">La daga de Tutankamón</a>
        <a href="/a-cerca-de-benova16">Acerca de</a>
      </div>
    </nav>
  `;
  document.body.insertAdjacentHTML("afterbegin", menuHTML);

  // 3. LÓGICA DE INTERACCIÓN DEL MENÚ HAMBURGUESA
  const boton = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu-enlaces");

  if (!boton || !menu) return;

  boton.addEventListener("click", function () {
    const abierto = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", String(!abierto));
    boton.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    menu.classList.toggle("menu-abierto");
  });

  // Cerrar al pulsar un enlace
  menu.querySelectorAll("a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      menu.classList.remove("menu-abierto");
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú");
    });
  });

  // Cerrar al pulsar fuera del menú
  document.addEventListener("click", function (evento) {
    if (!menu.contains(evento.target) && !boton.contains(evento.target)) {
      menu.classList.remove("menu-abierto");
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú");
    }
  });

  // Cerrar con Escape
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      menu.classList.remove("menu-abierto");
      boton.setAttribute("aria-expanded", "false");
      boton.setAttribute("aria-label", "Abrir menú");
    }
  });
});
