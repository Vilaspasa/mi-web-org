(function () {
  if (document.getElementById('benova-lightbox-style')) return;

  // 1. Estilos CSS del visor modal
  const lightboxStyle = document.createElement('style');
  lightboxStyle.id = 'benova-lightbox-style';
  lightboxStyle.textContent = `
    figure img {
      cursor: zoom-in;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    figure img:hover {
      transform: scale(1.01);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
    }

    .benova-lightbox {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(20, 23, 26, 0.92);
      backdrop-filter: blur(4px);
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 2rem 1.5rem;
      cursor: zoom-out;
    }
    .benova-lightbox.abierto {
      display: flex;
      animation: benovaFadeIn 0.2s ease-out;
    }
    @keyframes benovaFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .benova-lightbox img {
      max-width: 94vw;
      max-height: 82vh;
      object-fit: contain;
      border: 1px solid #D6B95E;
      border-radius: 4px;
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.65);
      cursor: default;
    }

    .benova-lightbox-caption {
      color: #EEEEEE;
      font-family: 'Space Grotesk', system-ui, sans-serif;
      font-size: 0.95rem;
      margin-top: 1rem;
      text-align: center;
      max-width: 800px;
      line-height: 1.4;
    }

    .benova-lightbox-close {
      position: absolute;
      top: 18px;
      right: 24px;
      background: #3e4348;
      color: #D6B95E;
      border: 1px solid #D6B95E;
      border-radius: 4px;
      width: 40px;
      height: 40px;
      font-size: 1.5rem;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s, color 0.2s;
    }
    .benova-lightbox-close:hover {
      background: #D6B95E;
      color: #2b2f33;
    }
  `;
  document.head.appendChild(lightboxStyle);

  // 2. Crear visor y activar eventos
  function iniciarLightbox() {
    if (document.querySelector('.benova-lightbox')) return;

    const modal = document.createElement('div');
    modal.className = 'benova-lightbox';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <button class="benova-lightbox-close" aria-label="Cerrar imagen">&times;</button>
      <img src="" alt="">
      <p class="benova-lightbox-caption"></p>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('img');
    const modalCaption = modal.querySelector('.benova-lightbox-caption');
    const closeBtn = modal.querySelector('.benova-lightbox-close');

    function cerrarModal() {
      modal.classList.remove('abierto');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', (e) => {
      const img = e.target.closest('figure img');
      if (img) {
        modalImg.src = img.currentSrc || img.src;
        modalImg.alt = img.alt || '';
        const figure = img.closest('figure');
        const figcaption = figure ? figure.querySelector('figcaption') : null;
        modalCaption.textContent = figcaption ? figcaption.textContent : img.alt;

        modal.classList.add('abierto');
        document.body.style.overflow = 'hidden';
      }
    });

    closeBtn.addEventListener('click', cerrarModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('abierto')) cerrarModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarLightbox);
  } else {
    iniciarLightbox();
  }
})();
