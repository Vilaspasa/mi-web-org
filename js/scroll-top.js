(function () {
  if (document.getElementById('benova-scrolltop-style')) return;

  // 1. Estilos CSS acordes a la estética de Benova16
  const style = document.createElement('style');
  style.id = 'benova-scrolltop-style';
  style.textContent = `
    .benova-scrolltop {
      position: fixed;
      right: 5%;
      bottom: 24px;
      width: 44px;
      height: 44px;
      background: linear-gradient(135deg, #3e4348 0%, #4c5258 100%);
      color: #D6B95E;
      border: 1px solid #D6B95E;
      border-radius: 4px;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.35);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 998;
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: opacity 0.3s ease, transform 0.3s ease, background 0.25s ease, color 0.25s ease;
    }

    .benova-scrolltop.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .benova-scrolltop:hover {
      background: #D6B95E;
      color: #2b2f33;
      box-shadow: 0 6px 18px rgba(214, 185, 94, 0.3);
    }

    .benova-scrolltop:focus-visible {
      outline: 2px solid #D6B95E;
      outline-offset: 3px;
    }

    .benova-scrolltop svg {
      width: 20px;
      height: 20px;
      stroke: currentColor;
      stroke-width: 2.2;
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `;
  document.head.appendChild(style);

  // 2. Creación del botón y lógica de posicionamiento sobre el footer
  function iniciarScrollTop() {
    if (document.querySelector('.benova-scrolltop')) return;

    const btn = document.createElement('button');
    btn.className = 'benova-scrolltop';
    btn.setAttribute('aria-label', 'Volver arriba');
    btn.setAttribute('title', 'Subir al inicio');
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(btn);

    const margenBase = 24; // Distancia normal desde el borde inferior

    function actualizarBoton() {
      const scrollY = window.scrollY || window.pageYOffset;

      // Mostrar u ocultar según el desplazamiento
      if (scrollY > 300) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }

      // Calcular distancia para detenerse justo encima del footer (y no tapar cookies)
      const footer = document.querySelector('footer, .footer, #footer, [class*="footer"]');
      if (footer) {
        const rectFooter = footer.getBoundingClientRect();
        const altoVentana = window.innerHeight;

        if (rectFooter.top < altoVentana) {
          const espacioNecesario = (altoVentana - rectFooter.top) + 16;
          btn.style.bottom = `${Math.max(margenBase, espacioNecesario)}px`;
        } else {
          btn.style.bottom = `${margenBase}px`;
        }
      }
    }

    // Subida suave al hacer clic
    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('scroll', actualizarBoton, { passive: true });
    window.addEventListener('resize', actualizarBoton, { passive: true });
    actualizarBoton();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarScrollTop);
  } else {
    iniciarScrollTop();
  }
})();
