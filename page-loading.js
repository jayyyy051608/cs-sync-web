(() => {
    const overlayId = 'pageLoadingOverlay';
    const show = (isLogout = false) => {
        const overlay = document.getElementById(overlayId);
        if (!overlay) return;
        const title = overlay.querySelector('.page-loading-brand');
        const message = overlay.querySelector('.page-loading-message');
        if (isLogout) {
            overlay.classList.add('is-logout');
            if (title) title.textContent = 'Signing you out';
            if (message) message.textContent = 'Thanks for syncing with us!';
        }
        overlay.classList.add('is-visible');
        overlay.setAttribute('aria-hidden', 'false');
    };
    const hide = () => {
        const overlay = document.getElementById(overlayId);
        if (!overlay) return;
        overlay.classList.remove('is-visible');
        overlay.setAttribute('aria-hidden', 'true');
    };

    const overlay = document.createElement('div');
    overlay.id = overlayId;
    overlay.className = 'page-loading-overlay is-visible';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.innerHTML = `
        <div class="page-loading-content">
            <div class="sync-loading-art" aria-hidden="true">
                <svg class="sync-loading-orbit" viewBox="0 0 190 130">
                    <ellipse class="sync-loading-orbit-track" cx="95" cy="65" rx="85" ry="38"></ellipse>
                    <ellipse class="sync-loading-orbit-glow" cx="95" cy="65" rx="85" ry="38"></ellipse>
                </svg>
                <div class="sync-loading-calendar">
                    <div class="sync-loading-rings"><i></i><i></i></div>
                    <div class="sync-loading-calendar-head"></div>
                    <div class="sync-loading-events">
                        <span class="sync-loading-event"></span>
                        <span class="sync-loading-event"></span>
                        <span class="sync-loading-event"></span>
                    </div>
                </div>
                <div class="sync-loading-people">
                    <svg viewBox="0 0 72 56" focusable="false">
                        <g fill="none" stroke="#ff244d" stroke-width="2.2" stroke-linejoin="round">
                            <circle cx="16" cy="21" r="7"></circle>
                            <path d="M3 49c.6-9 5-14 13-14 4 0 7 1.5 10 4.5-2.4 3.5-3.8 7.8-4 12.5H3z"></path>
                            <circle cx="56" cy="21" r="7"></circle>
                            <path d="M46 39.5c3-3 6-4.5 10-4.5 8 0 12.4 5 13 14v3H50c-.2-4.7-1.6-9-4-12.5z"></path>
                            <circle cx="36" cy="13" r="9"></circle>
                            <path d="M16 53c0-12 8.3-21 20-21s20 9 20 21v1H16z"></path>
                        </g>
                    </svg>
                </div>
            </div>
            <strong class="page-loading-brand">Bringing your people together</strong>
            <span class="page-loading-message">Finding the perfect time to sync...</span>
        </div>
    `;
    document.body.appendChild(overlay);

    document.addEventListener('click', (event) => {
        const target = event.target instanceof Element ? event.target : null;
        const logoutTrigger = target?.closest('#logoutBtn, #mobileDrawerLogoutBtn');
        if (logoutTrigger) {
            show(true);
            return;
        }
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = target?.closest('a[href]');
        if (!link || link.hasAttribute('download') || link.target && link.target !== '_self') return;

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin) return;
        if (destination.pathname === window.location.pathname && destination.search === window.location.search && destination.hash) return;
        show();
    });

    document.addEventListener('submit', (event) => {
        const form = event.target;
        if (form.target && form.target !== '_self' || form.method.toLowerCase() === 'dialog') return;
        window.setTimeout(() => {
            if (!event.defaultPrevented) show();
        }, 0);
    });

    window.addEventListener('beforeunload', show);
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) hide();
    });
    window.addEventListener('load', () => {
        window.setTimeout(hide, 220);
    }, { once: true });
})();
