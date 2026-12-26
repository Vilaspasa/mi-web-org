



export async function onRequest(context) {
  const response = await context.next();

  const contentType = response.headers.get("content-type") || "";

  // Solo actuar sobre páginas HTML
  if (!contentType.includes("text/html")) {
    return response;
  }

  const footer = `
    <footer class="footer-benova">
      <div class="footer-contenido">

        <p class="footer-lema">
          La tecnología también tiene memoria.
        </p>

        <p>
          <strong>benova16.org</strong> es un espacio independiente
          dedicado a la tecnología, la investigación y la difusión
          del conocimiento. Un lugar donde las experiencias del pasado
          dialogan con las ideas del presente y las posibilidades del futuro.
        </p>

        <p class="footer-creditos">
          Un proyecto editorial comisariado por
          <a href="https://artmediterranean.cat"
             target="_blank"
             rel="noopener noreferrer">ArtMediterranean.cat</a>
        </p>

        <p class="footer-derechos">
          © 2027 benova16.org · Todos los derechos reservados.
        </p>

      </div>
    </footer>
  `;

  return new HTMLRewriter()
    .on("body", {
      element(element) {
        element.append(footer, { html: true });
      }
    })
    .transform(response);
}
