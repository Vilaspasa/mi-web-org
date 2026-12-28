document.addEventListener("DOMContentLoaded", function () {
  const footerHTML = `
 <footer class="footer-benova">
  <div class="footer-contenido">

    <p class="footer-creditos">
      Un proyecto editorial comisariado por
      <a href="https://artmediterranean.cat"
         target="_blank"
         rel="noopener noreferrer">ArtMediterranean.cat</a>
    </p>

    <p class="footer-legal">
   
      <a href="/politica-de-privacidad">Política de Privacidad</a> · 
      <a href="/politica-de-cookies">Política de Cookies</a>
     <br> <a href="https://artmediterranean.blogspot.com/">Author</a></br>
    </p>

    <p class="footer-derechos">
      © 2027 benova16.org · Todos los derechos reservados.
    </p>
  </div>
</footer>

  `;

  document.body.insertAdjacentHTML("beforeend", footerHTML);
});


