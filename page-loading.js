(() => {
    const overlayId = 'pageLoadingOverlay';
    const show = () => {
        const overlay = document.getElementById(overlayId);
        if (!overlay) return;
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
                <div class="sync-loading-calendar">
                    <div class="sync-loading-rings"><i></i><i></i></div>
                    <div class="sync-loading-calendar-head"></div>
                    <div class="sync-loading-events">
                        <span class="sync-loading-event"></span>
                        <span class="sync-loading-event"></span>
                        <span class="sync-loading-event"></span>
                    </div>
                </div>
                <div class="sync-loading-buddy">
                    <span class="sync-loading-buddy-wave"></span>
                    <span class="sync-loading-buddy-eyes"><i></i><i></i></span>
                    <span class="sync-loading-buddy-smile"></span>
                    <span class="sync-loading-buddy-feet"><i></i><i></i></span>
                </div>
                <span class="sync-loading-sparkle"></span>
            </div>
            <strong class="page-loading-brand">Your schedule buddy is on it!</strong>
            <span class="page-loading-message">Just a moment while we get things ready.</span>
        </div>
    `;
    document.body.appendChild(overlay);

    document.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href]');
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
