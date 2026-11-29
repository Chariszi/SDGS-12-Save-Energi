/**
 * forum.js
 * Forum diskusi komunitas, backed by /api/forum.
 * Diskusi diurutkan terbaru lebih dulu; isi selalu di-escape saat dirender.
 */

(function () {
    const feed = document.getElementById('forum-feed');
    const form = document.getElementById('forum-form');
    if (!feed || !form) return;

    const bodyInput = document.getElementById('forum-body');
    const submitBtn = document.getElementById('forum-submit');
    const counter = document.getElementById('forum-char');
    const countLabel = document.getElementById('forum-count');

    let posts = [];
    let sending = false;

    const formatTime = (value) => {
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return '';
        const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
        if (minutes < 1) return 'Baru saja';
        if (minutes < 60) return `${minutes} menit lalu`;
        return date.toLocaleString('id-ID', {
            day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
        });
    };

    const renderCount = () => {
        if (countLabel) countLabel.textContent = `${posts.length} diskusi`;
    };

    const postCard = (post) => {
        const author = post.author || 'Pengguna SaveEnergi';
        const initial = author.trim().charAt(0).toUpperCase() || 'P';
        return `
            <article class="rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-6 transition-colors hover:border-forest/30">
                <div class="flex items-center gap-3 mb-3">
                    <span class="w-9 h-9 rounded-xl bg-forest text-white text-sm font-display font-bold flex items-center justify-center shrink-0">${escapeHtml(initial)}</span>
                    <div class="min-w-0">
                        <p class="text-sm font-semibold text-slateDark truncate">${escapeHtml(author)}</p>
                        <p class="text-[11px] text-slate-400">${escapeHtml(formatTime(post.created_at))}</p>
                    </div>
                </div>
                <p class="text-sm text-slate-600 leading-relaxed whitespace-pre-line break-words">${escapeHtml(post.body)}</p>
            </article>
        `;
    };

    const render = () => {
        renderCount();
        if (!posts.length) {
            feed.innerHTML = `
                <p class="rounded-3xl bg-white border border-dashed border-stone-300 p-8 text-center text-sm text-slate-500">
                    Belum ada diskusi. Mulai percakapan pertama di atas.
                </p>`;
            lucide.createIcons();
            return;
        }
        feed.innerHTML = posts.map(postCard).join('');
        lucide.createIcons();
    };

    bodyInput.addEventListener('input', () => {
        if (counter) counter.textContent = bodyInput.value.length;
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (sending) return;

        const body = bodyInput.value.trim();
        if (body.length < 2) {
            window.showToast('Tulis diskusi minimal 2 karakter.', 'error');
            bodyInput.focus();
            return;
        }

        sending = true;
        submitBtn.disabled = true;
        try {
            const created = await window.api('/api/forum', {
                method: 'POST',
                body: JSON.stringify({ body }),
            });
            posts.unshift(created);
            render();
            form.reset();
            if (counter) counter.textContent = '0';
            window.showToast('Diskusi berhasil dibagikan.', 'success');
        } catch (error) {
            window.showToast(`Gagal mengirim diskusi: ${error.message}`, 'error');
        } finally {
            sending = false;
            submitBtn.disabled = false;
        }
    });

    (async function load() {
        try {
            posts = await window.api('/api/forum');
            render();
        } catch (error) {
            feed.innerHTML = `
                <p class="rounded-3xl bg-rose-50 border border-rose-200 p-6 text-center text-sm text-rose-700">
                    Forum tidak dapat dimuat saat ini.
                </p>`;
        }
    })();
})();
