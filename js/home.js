/**
 * home.js
 * Pratinjau tantangan komunitas di beranda publik — hanya baca.
 * Tidak ada tombol ambil tantangan; pengunjung diarahkan untuk masuk.
 */

(function () {
    const grid = document.getElementById('home-challenge-grid');
    if (!grid) return;

    const styles = {
        listrik: { badge: 'bg-sdg12-50 text-sdg12-dark border-sdg12/25', icon: 'zap', color: 'text-sdg12', label: 'Hemat Listrik' },
        transportasi: { badge: 'bg-forest-50 text-forest-dark border-forest/25', icon: 'bike', color: 'text-forest', label: 'Transportasi Bersih' },
        terbarukan: { badge: 'bg-amber-50 text-amber-700 border-amber-200', icon: 'sun', color: 'text-amber-500', label: 'Energi Terbarukan' },
    };

    (async function load() {
        try {
            const challenges = await window.api('/api/challenges');
            if (!challenges.length) {
                grid.innerHTML = `
                    <p class="col-span-full rounded-3xl bg-cream border border-stone-200 p-8 text-center text-sm text-slate-500">
                        Belum ada tantangan yang dibagikan.
                    </p>`;
                return;
            }

            grid.innerHTML = challenges.slice(0, 6).map((item) => {
                const s = styles[item.category] || styles.listrik;
                const co2 = item.co2 > 0 ? item.co2 : (item.kwh * 0.85).toFixed(1);
                return `
                    <article class="rounded-3xl bg-white border border-stone-200/90 p-6 flex flex-col justify-between transition-all hover:shadow-lg">
                        <div>
                            <div class="flex items-center justify-between gap-2 mb-4">
                                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${s.badge}">
                                    <i data-lucide="${s.icon}" class="w-3.5 h-3.5 ${s.color}"></i>
                                    <span>${s.label}</span>
                                </span>
                                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                                    <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                                    <span>Pratinjau</span>
                                </span>
                            </div>

                            <h3 class="font-display font-bold text-lg text-slateDark leading-snug mb-2">${escapeHtml(item.title)}</h3>
                            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">${escapeHtml(item.description)}</p>
                        </div>

                        <div class="space-y-3 pt-3 border-t border-stone-100">
                            <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
                                <span class="flex items-center gap-1.5">
                                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-slate-400"></i>
                                    ${escapeHtml(item.location)}
                                </span>
                                <span class="flex items-center gap-1.5">
                                    <i data-lucide="users" class="w-3.5 h-3.5 text-forest"></i>
                                    ${Number(item.join_count) || 0} peserta
                                </span>
                            </div>
                            <div class="flex items-center justify-between gap-3">
                                <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg tabular-nums">
                                    -${co2} kg CO₂e
                                </span>
                                <a href="login.html"
                                   class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                                    <i data-lucide="lock" class="w-3.5 h-3.5"></i>
                                    <span>Masuk untuk ikut</span>
                                </a>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            lucide.createIcons();
        } catch (error) {
            grid.innerHTML = `
                <p class="col-span-full rounded-3xl bg-rose-50 border border-rose-200 p-8 text-center text-sm text-rose-700">
                    Tantangan tidak dapat dimuat saat ini.
                </p>`;
        }
    })();
})();
