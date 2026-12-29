
/* ==========================================
   BENOVA16 · SISTEMA DE COOKIES
   ========================================== */

(function () {

    const GTM = 'GTM-56ZLFPCD';
    const KEY = 'benova_cookie_preferences';

    window.dataLayer = window.dataLayer || [];

    function gtag() {
        window.dataLayer.push(arguments);
    }

    // Consentimiento inicial

    gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        security_storage: 'granted',
        wait_for_update: 500
    });

    function getConsent() {
        try {
            return JSON.parse(localStorage.getItem(KEY));
        } catch (e) {
            return null;
        }
    }

    function updateConsent(p) {
        gtag('consent', 'update', {
            analytics_storage: p.analytics ? 'granted' : 'denied',
            ad_storage: p.thirdparty ? 'granted' : 'denied',
            ad_user_data: p.thirdparty ? 'granted' : 'denied',
            ad_personalization: p.thirdparty ? 'granted' : 'denied'
        });

        window.dataLayer.push({
            event: 'cookie_consent_update'
        });
    }

    // Recuperar consentimiento antes de cargar GTM

    const saved = getConsent();

    if (saved &&
        typeof saved.analytics === 'boolean' &&
        typeof saved.thirdparty === 'boolean') {
        updateConsent(saved);
    }

    // Cargar GTM

    if (!window.benovaGTMloaded) {
        window.benovaGTMloaded = true;

        window.dataLayer.push({
            'gtm.start': Date.now(),
            event: 'gtm.js'
        });

        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
        document.head.appendChild(s);
    }

    document.addEventListener('DOMContentLoaded', function () {

        const banner = document.createElement('div');
        banner.id = 'benova-cookie-banner';

        banner.innerHTML = `
            <div>
                <strong>Tu privacidad importa</strong>
                <p>Utilizamos cookies necesarias y, con tu permiso,
                cookies analíticas y de terceros.</p>
                <a href="/politica-de-cookies/">Política de cookies</a>
            </div>
            <div class="benova-cookie-buttons">
                <button id="bc-reject">Rechazar</button>
                <button id="bc-settings">Configurar</button>
                <button id="bc-accept">Aceptar todas</button>
            </div>
            <div id="bc-options" hidden>
                <label><input type="checkbox" id="bc-analytics">
                Cookies analíticas</label>
                <label><input type="checkbox" id="bc-thirdparty">
                Cookies de terceros</label>
                <button id="bc-save">Guardar preferencias</button>
            </div>
        `;

        document.body.appendChild(banner);

        // Galleta permanente

        const tab = document.createElement('button');
        tab.id = 'benova-cookie-tab';
        tab.type = 'button';
        tab.title = 'Configurar cookies';
        tab.setAttribute('aria-label', 'Configurar cookies');

        tab.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.7">
                <path d="M20 13a8.5 8.5 0 1 1-9-9
                c0 2.5 1.5 4 4 4 0 2.5 2 4.5 5 5z"/>
                <circle cx="8" cy="9" r="1"/>
                <circle cx="12" cy="15" r="1"/>
                <circle cx="7" cy="16" r="1"/>
            </svg>
        `;

        document.body.appendChild(tab);

        const options = banner.querySelector('#bc-options');
        const a = banner.querySelector('#bc-analytics');
        const t = banner.querySelector('#bc-thirdparty');

        function save(p) {
            localStorage.setItem(KEY, JSON.stringify(p));
            updateConsent(p);

            banner.hidden = true;
            tab.hidden = false;
        }

        if (saved) {
            banner.hidden = true;
            tab.hidden = false;
        } else {
            banner.hidden = false;
            tab.hidden = true;
        }

        banner.querySelector('#bc-accept').onclick = function () {
            save({ analytics: true, thirdparty: true });
        };

        banner.querySelector('#bc-reject').onclick = function () {
            save({ analytics: false, thirdparty: false });
        };

        banner.querySelector('#bc-settings').onclick = function () {
            options.hidden = !options.hidden;
            a.checked = saved ? saved.analytics : false;
            t.checked = saved ? saved.thirdparty : false;
        };

        banner.querySelector('#bc-save').onclick = function () {
            save({
                analytics: a.checked,
                thirdparty: t.checked
            });
        };

        tab.onclick = function () {
            banner.hidden = false;
            tab.hidden = true;
            options.hidden = false;
            a.checked = saved ? saved.analytics : false;
            t.checked = saved ? saved.thirdparty : false;
        };

    });

})();






