/* Aroma Lume — aviso de cookies (RGPD)
   O Google Tag Manager / Analytics só é carregado depois de o visitante aceitar.
   A escolha fica guardada neste navegador; o link "Cookies" no rodapé volta a abrir o aviso. */
(function () {
    var GTM_ID = 'GTM-M488TK7T';
    var KEY = 'aromalume-cookies'; // 'aceite' | 'recusado'

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });

    function getChoice() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function setChoice(v) {
        try { localStorage.setItem(KEY, v); } catch (e) {}
    }

    var gtmLoaded = false;
    function loadGtm() {
        if (gtmLoaded) return;
        gtmLoaded = true;
        gtag('consent', 'update', { analytics_storage: 'granted' });
        dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
        document.head.appendChild(s);
    }

    if (getChoice() === 'aceite') loadGtm();

    var css =
        '.al-cookie{position:fixed;left:50%;bottom:1rem;transform:translateX(-50%);z-index:1000;' +
        'width:calc(100% - 2rem);max-width:34rem;background:#FFFAF5;color:#3B2A26;' +
        'border:1px solid #F6E2CF;border-radius:18px;box-shadow:0 14px 40px rgba(59,42,38,.22);' +
        'padding:1.1rem 1.2rem;font-family:var(--sans,"Jost",system-ui,sans-serif);font-size:.95rem;line-height:1.5}' +
        '.al-cookie p{margin:0 0 .9rem}' +
        '.al-cookie strong{font-family:var(--serif,"Cormorant Garamond",Georgia,serif);font-size:1.2rem;display:block;margin-bottom:.25rem;color:#B0654B}' +
        '.al-cookie-btns{display:flex;gap:.6rem}' +
        '.al-cookie button{flex:1;font:inherit;font-weight:500;padding:.65rem 1rem;border-radius:999px;cursor:pointer;border:2px solid #B0654B}' +
        '.al-cookie .al-yes{background:#B0654B;color:#fff}' +
        '.al-cookie .al-no{background:transparent;color:#B0654B}' +
        '.al-cookie button:focus-visible{outline:3px solid #E9A66B;outline-offset:2px}';

    var box = null;
    function hide() { if (box) { box.remove(); box = null; } }

    function show() {
        if (box) return;
        if (!document.getElementById('al-cookie-css')) {
            var st = document.createElement('style');
            st.id = 'al-cookie-css';
            st.textContent = css;
            document.head.appendChild(st);
        }
        box = document.createElement('div');
        box.className = 'al-cookie';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-label', 'Aviso de cookies');
        box.innerHTML =
            '<p><strong>🕯️ Um pequeno aviso</strong>' +
            'Gostaríamos de usar cookies do Google Analytics para saber quantas pessoas visitam o site ' +
            'e torná-lo melhor. Só os ativamos se aceitar. Pode mudar de ideias a qualquer momento ' +
            'no link «Cookies», no fundo da página.</p>' +
            '<div class="al-cookie-btns">' +
            '<button type="button" class="al-no">Recusar</button>' +
            '<button type="button" class="al-yes">Aceitar</button>' +
            '</div>';
        box.querySelector('.al-yes').onclick = function () {
            setChoice('aceite');
            hide();
            loadGtm();
        };
        box.querySelector('.al-no').onclick = function () {
            var wasAccepted = getChoice() === 'aceite';
            setChoice('recusado');
            hide();
            // Se já tinha aceitado, recarrega para o Analytics deixar de correr nesta página.
            if (wasAccepted) location.reload();
        };
        document.body.appendChild(box);
    }

    function init() {
        if (!getChoice()) show();
        var links = document.querySelectorAll('[data-cookie-settings]');
        for (var i = 0; i < links.length; i++) {
            links[i].addEventListener('click', function (e) { e.preventDefault(); show(); });
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
