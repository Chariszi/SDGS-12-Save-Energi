/**
 * app-header.js
 * Header + menu mobile bersama untuk halaman dalam (dashboard & komunitas).
 * Disisipkan sebelum nav.js agar handler menu dan profil langsung terpasang.
 */

(function () {
    const host = document.getElementById('site-header');
    if (!host) return;

    const page = window.location.pathname.split('/').pop() || 'index.html';
    const links = [
        { href: 'index.html', label: 'Beranda', icon: 'home' },
        { href: 'dashboard.html', label: 'Dashboard', icon: 'layout-dashboard' },
        { href: 'calculator.html', label: 'Kalkulator', icon: 'calculator' },
        { href: 'community.html', label: 'Komunitas', icon: 'users' },
    ];

    const desktopLinks = links.map(({ href, label }) => {
        const active = page === href;
        const cls = active
            ? 'bg-slateDark text-white shadow-sm'
            : 'text-slate-600 hover:text-slateDark hover:bg-stone-200/50';
        return `<a href="${href}" ${active ? 'aria-current="page"' : ''}
                   class="px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${cls}">${label}</a>`;
    }).join('');

    const mobileLinks = links.map(({ href, label, icon }) => {
        const active = page === href;
        const cls = active
            ? 'bg-cream text-slateDark border border-stone-200'
            : 'text-slate-700 hover:bg-stone-100 hover:text-slateDark';
        return `<a href="${href}" ${active ? 'aria-current="page"' : ''}
                   class="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${cls}">
                    <i data-lucide="${icon}" class="w-4 h-4 ${active ? 'text-sdg12' : 'text-slate-500'} shrink-0"></i>
                    <span>${label}</span>
                </a>`;
    }).join('');

    host.className = 'sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-stone-200/80';
    host.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16 md:h-[72px] gap-4">

                <a href="index.html" class="flex items-center gap-3 shrink-0 group">
                    <div class="w-10 h-10 rounded-xl bg-slateDark text-white flex items-center justify-center shadow-sm group-hover:bg-slate-800 transition-colors">
                        <i data-lucide="zap" class="w-5 h-5"></i>
                    </div>
                    <div class="leading-tight">
                        <span class="font-display font-bold text-slateDark text-lg tracking-tight block">SaveEnergi</span>
                        <span class="text-[11px] text-slate-500 hidden sm:block">SDG 12 • Konsumsi Energi Bijak</span>
                    </div>
                </a>

                <nav aria-label="Navigasi utama" class="hidden lg:flex items-center gap-1 text-sm font-medium">
                    ${desktopLinks}
                </nav>

                <div class="flex items-center gap-2.5 shrink-0">
                    <div class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-stone-200/90 whitespace-nowrap"
                         title="Skor SDG 12 Pribadi Anda">
                        <i data-lucide="award" class="w-4 h-4 text-slate-500"></i>
                        <span class="text-xs text-slate-500">Skor:</span>
                        <span id="user-score-display" class="font-display font-bold text-sm text-slateDark">0 Poin</span>
                    </div>

                    <div class="hidden md:flex items-center gap-1.5 pl-1.5 pr-1 py-1 rounded-xl bg-white border border-stone-200/90">
                        <span id="nav-user-avatar"
                              class="w-6 h-6 rounded-lg bg-forest text-white text-[11px] font-display font-bold flex items-center justify-center shrink-0">P</span>
                        <div class="leading-none pr-1 max-w-[120px]">
                            <span id="nav-user-name" class="text-xs font-semibold text-slateDark block truncate">Pengguna</span>
                            <span id="nav-user-email" class="text-[10px] text-slate-500 block truncate"></span>
                        </div>
                        <button type="button" id="logout-btn" title="Keluar ke halaman login"
                                aria-label="Keluar dari sesi"
                                class="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-slateDark hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer">
                            <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
                            <span class="hidden xl:inline">Keluar</span>
                        </button>
                    </div>

                    <button id="mobile-menu-btn" type="button" aria-label="Buka Menu" aria-expanded="false"
                            aria-controls="mobile-menu"
                            class="lg:hidden p-2 rounded-xl text-slate-700 bg-white border border-stone-200 hover:bg-stone-100 transition-colors">
                        <i data-lucide="menu" id="mobile-menu-icon-open" class="w-5 h-5"></i>
                        <i data-lucide="x" id="mobile-menu-icon-close" class="w-5 h-5 hidden"></i>
                    </button>
                </div>

            </div>
        </div>

        <div id="mobile-menu"
             class="hidden lg:hidden bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 pt-3 pb-5 shadow-lg">
            <div class="max-w-7xl mx-auto space-y-3">
                <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-cream border border-stone-200">
                    <div class="flex items-center gap-2">
                        <i data-lucide="award" class="w-4 h-4 text-slate-600"></i>
                        <span class="text-xs font-semibold text-slate-600">Skor SDG 12 Saya</span>
                    </div>
                    <span id="mobile-user-score" class="font-display font-bold text-sm text-slateDark">0 Poin</span>
                </div>

                <nav aria-label="Navigasi mobile" class="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    ${mobileLinks}
                </nav>

                <div class="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-cream border border-stone-200">
                    <div class="flex items-center gap-2 min-w-0">
                        <span id="mobile-user-avatar"
                              class="w-7 h-7 rounded-lg bg-forest text-white text-xs font-display font-bold flex items-center justify-center shrink-0">P</span>
                        <div class="leading-tight min-w-0">
                            <span id="mobile-user-name" class="text-xs font-semibold text-slateDark block truncate">Pengguna</span>
                            <span id="mobile-user-email" class="text-[10px] text-slate-500 block truncate"></span>
                        </div>
                    </div>
                    <button type="button" id="mobile-logout-btn"
                            class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slateDark hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0">
                        <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
                        <span>Keluar</span>
                    </button>
                </div>
            </div>
        </div>
    `;
})();
