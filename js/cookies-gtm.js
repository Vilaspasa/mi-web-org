/* ==================================================
  BENOVA · CONSENTIMIENTO Y GOOGLE TAG MANAGER (GTM)
   ================================================== */

(function () {

    const STORAGE_KEY = 'benova_cookie_preferences';
    const GTM_ID = 'GTM-56ZLFPCD';

    // 1. Inicializar dataLayer y gtag antes de cargar GTM
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }

    // 2. Establecer Consent Mode v2 por defecto en "denied" (Obligatorio en Europa/RGPD)
    gtag('consent', 'default', {
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'analytics_storage': 'denied',
        'wait_for_update': 500
    });

    // 3. Cargar el contenedor oficial de Google Tag Manager
    function loadGTM() {
        if (window.benovaGTMloaded) return;
        window.benovaGTMloaded = true;

        window.dataLayer.push({
            'gtm.start': new Date().getTime(),
            event: 'gtm.js'
        });

        const firstScript = document.getElementsByTagName('script')[0];
        const gtmScript = document.createElement('script');
        gtmScript.async = true;
       gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;

        firstScript.parentNode.insertBefore(gtmScript, firstScript);
    }

    // Ejecutamos GTM desde el inicio (respetará los permisos "denied" hasta que el usuario acepte)
    loadGTM();

    function getPreferences() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY));
        } catch (e) {
            return null;
        }
    }

    function savePreferences(preferences) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
        applyPreferences(preferences);
    }

    function applyPreferences(preferences) {
        // 4. Actualizar permisos en GTM según la elección del usuario
        gtag('consent', 'update', {
            'analytics_storage': preferences.analytics ? 'granted' : 'denied',
            'ad_storage': preferences.thirdparty ? 'granted' : 'denied',
            'ad_user_data': preferences.thirdparty ? 'granted' : 'denied',
            'ad_personalization': preferences.thirdparty ? 'granted' : 'denied'
        });

        // Lanzamos un evento personalizado por si quieres usarlo como activador en GTM
        window.dataLayer.push({
            event: 'cookie_consent_update',
            consent_analytics: !!preferences.analytics,
            consent_thirdparty: !!preferences.thirdparty
        });

        // 5. Si se retira el consentimiento, borrar cookies existentes
        if (!preferences.analytics) {
            document.cookie.split(';').forEach(function (cookie) {
                const name = cookie.split('=')[0].trim();
                if (/^(_ga|_gid|_gat)/.test(name)) {
                    document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
                    document.cookie = name + '=; Max-Age=0; path=/; domain=.' + location.hostname + '; SameSite=Lax';
                }
            });
        }
    }

    document.addEventListener('DOMContentLoaded', function () {

        const banner = document.getElementById('cookies-eu-banner');
        const analytics = document.getElementById('am-analytics');
        const thirdparty = document.getElementById('am-thirdparty');
        const save = document.getElementById('am-save');
        const accept = document.getElementById('am-accept-all');
        const reject = document.getElementById('am-reject-all');
        const message = document.getElementById('am-cookie-message');

        const preferences = getPreferences();

        if (preferences) {
            applyPreferences(preferences);
            if (analytics) analytics.checked = !!preferences.analytics;
            if (thirdparty) thirdparty.checked = !!preferences.thirdparty;
        } else if (banner) {
            banner.hidden = false;
        }

        function finish(choice) {
            savePreferences(choice);
            if (banner) banner.hidden = true;
            if (message) {
                message.textContent = 'Tu configuración de cookies se ha guardado.';
            }
        }

        if (save) {
            save.addEventListener('click', function () {
                finish({
                    necessary: true,
                    analytics: analytics ? analytics.checked : false,
                    thirdparty: thirdparty ? thirdparty.checked : false
                });
            });
        }

        if (accept) {
            accept.addEventListener('click', function () {
                finish({
                    necessary: true,
                    analytics: true,
                    thirdparty: true
                });
            });
        }

        if (reject) {
            reject.addEventListener('click', function () {
                finish({
                    necessary: true,
                    analytics: false,
                    thirdparty: false
                });
            });
        }

        const bannerAccept = document.getElementById('cookies-accept');
        const bannerReject = document.getElementById('cookies-reject');

        if (bannerAccept) {
            bannerAccept.addEventListener('click', function () {
                finish({
                    necessary: true,
                    analytics: true,
                    thirdparty: true
                });
            });
        }

        if (bannerReject) {
            bannerReject.addEventListener('click', function () {
                finish({
                    necessary: true,
                    analytics: false,
                    thirdparty: false
                });
            });
        }

    });

})();
