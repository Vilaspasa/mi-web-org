
document.addEventListener("DOMContentLoaded", function () {

    const boton = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu-enlaces");

    boton.addEventListener("click", function () {

        const abierto = boton.getAttribute("aria-expanded") === "true";

        boton.setAttribute("aria-expanded", String(!abierto));

        boton.setAttribute(
            "aria-label",
            abierto ? "Abrir menú" : "Cerrar menú"
        );

        menu.classList.toggle("menu-abierto");

    });

    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            menu.classList.remove("menu-abierto");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú");
        });
    });

    document.addEventListener("click", function (evento) {
        if (!menu.contains(evento.target) &&
            !boton.contains(evento.target)) {

            menu.classList.remove("menu-abierto");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú");
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            menu.classList.remove("menu-abierto");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú");
        }
    });

});
