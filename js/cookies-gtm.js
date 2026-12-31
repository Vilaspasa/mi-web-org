
/* ==================================================
   BENOVA16 · SISTEMA DE COOKIES Y GOOGLE TAG MANAGER
   ================================================== */

(function () {

    const GTM_ID = 'GTM-56ZLFPCD';
    const STORAGE_KEY = 'benova_cookie_preferences';

    // 1. Inicializar Google Tag Manager y Consent Mode v2

    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        security_storage: 'granted',
        wait_for_update: 500
    });

    // 2. Recuperar preferencias guardadas

    function getConsent() {
        try {
            const p = JSON.parse(localStorage.getItem(STORAGE_KEY));

            if (
                p &&
                typeof p.analytics === 'boolean' &&
                typeof p.thirdparty === 'boolean'
            ) {
                return p;
            }
        } catch (e) {}

        return null;
    }

    // 3. Actualizar consentimiento

    function updateConsent(p) {

        gtag('consent', 'update', {
            analytics_storage: p.analytics ? 'granted' : 'denied',
            ad_storage: p.thirdparty ? 'granted' : 'denied',
            ad_user_data: p.thirdparty ? 'granted' : 'denied',
            ad_personalization: p.thirdparty ? 'granted' : 'denied'
        });

        window.dataLayer.push({
            event: 'cookie_consent_update',
            consent_analytics: p.analytics,
            consent_thirdparty: p.thirdparty
        });

        // Eliminar cookies de Analytics si se retira el permiso

        if (!p.analytics) {
            document.cookie.split(';').forEach(function (cookie) {
                const name = cookie.split('=')[0].trim();

                if (/^(_ga|_gid|_gat)/.test(name)) {
                    document.cookie =
                        name + '=; Max-Age=0; path=/; SameSite=Lax';

                    document.cookie =
                        name + '=; Max-Age=0; path=/; domain=.' +
                        location.hostname + '; SameSite=Lax';
                }
            });
        }
    }

    let saved = getConsent();

    // Aplicar preferencias antes de cargar GTM

    if (saved) {
        updateConsent(saved);
    }

    // 4. Cargar Google Tag Manager una sola vez

    if (!window.benovaGTMloaded) {

        window.benovaGTMloaded = true;

        window.dataLayer.push({
            'gtm.start': Date.now(),
            event: 'gtm.js'
        });

        const script = document.createElement('script');

        script.async = true;
        script.src =
            'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;

        document.head.appendChild(script);
    }

    // 5. Crear barra y botón permanente

    document.addEventListener('DOMContentLoaded', function () {

        const banner = document.createElement('div');
        banner.id = 'benova-cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Configuración de cookies');
        banner.setAttribute('aria-live', 'polite');

        banner.innerHTML = `
            <div class="benova-cookie-content">

                <strong>Tu privacidad importa</strong>

                <p>
                    Utilizamos cookies necesarias y, con tu permiso,
                    cookies analíticas y de terceros.
                </p>

                <a href="/politica-de-cookies/">
                    Política de cookies
                </a>

            </div>

            <div class="benova-cookie-buttons">

                <button type="button" id="bc-reject">
                    Rechazar
                </button>

                <button type="button" id="bc-settings">
                    Configurar
                </button>

                <button type="button" id="bc-accept">
                    Aceptar todas
                </button>

            </div>

            <div id="bc-options" hidden>

                <label>
                    <input type="checkbox" id="bc-analytics">
                    Cookies analíticas
                </label>

                <label>
                    <input type="checkbox" id="bc-thirdparty">
                    Cookies de terceros
                </label>

                <button type="button" id="bc-save">
                    Guardar preferencias
                </button>

            </div>
        `;

        document.body.appendChild(banner);

        // 6. Crear icono permanente de la galleta

        const tab = document.createElement('button');

        tab.id = 'benova-cookie-tab';
        tab.type = 'button';
        tab.title = 'Configurar cookies';
        tab.setAttribute('aria-label', 'Configurar cookies');

        tab.innerHTML = `
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.7"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 style="width: 32px; height: 32px;">

                <path d="M20 13a8.5 8.5 0 1 1-9-9
                c0 2.5 1.5 4 4 4 0 2.5 2 4.5 5 5z"/>

                <circle cx="8" cy="9" r="1"/>
                <circle cx="12" cy="15" r="1"/>
                <circle cx="7" cy="16" r="1"/>

            </svg>
        `;

        tab.style.left = '24px';
        tab.style.right = 'auto';
        tab.style.width = '60px';
        tab.style.height = '60px';

        document.body.appendChild(tab);

     // 7. Referencias a controles

        const options = banner.querySelector('#bc-options');
        const analytics = banner.querySelector('#bc-analytics');
        const thirdparty = banner.querySelector('#bc-thirdparty');

        function refreshControls() {
            analytics.checked = saved ? saved.analytics : false;
            thirdparty.checked = saved ? saved.thirdparty : false;
        }

        // 8. Guardar preferencias

        function save(preferences) {

            saved = {
                necessary: true,
                analytics: !!preferences.analytics,
                thirdparty: !!preferences.thirdparty
            };

            try {
                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(saved)
                );
            } catch (e) {}

            updateConsent(saved);

            banner.hidden = true;
            tab.hidden = false;
        }

        // 9. Estado inicial

        if (saved) {
            banner.hidden = true;
            tab.hidden = false;
        } else {
            banner.hidden = false;
            tab.hidden = true;
        }

        refreshControls();

        // 10. Aceptar todas

        banner.querySelector('#bc-accept').addEventListener(
            'click',
            function () {
                save({
                    analytics: true,
                    thirdparty: true
                });
            }
        );

        // 11. Rechazar opcionales

        banner.querySelector('#bc-reject').addEventListener(
            'click',
            function () {
                save({
                    analytics: false,
                    thirdparty: false
                });
            }
        );

        // 12. Configurar

        banner.querySelector('#bc-settings').addEventListener(
            'click',
            function () {
                refreshControls();
                options.hidden = !options.hidden;
            }
        );

        // 13. Guardar selección

        banner.querySelector('#bc-save').addEventListener(
            'click',
            function () {
                save({
                    analytics: analytics.checked,
                    thirdparty: thirdparty.checked
                });
            }
        );

        // 14. Volver a abrir configuración desde la galleta

        tab.addEventListener('click', function () {

            refreshControls();

            banner.hidden = false;
            tab.hidden = true;
            options.hidden = false;

            banner.querySelector('#bc-settings').focus();

        });

    });

})();
