    function initHero() {
        const primaryHero = document.getElementById('v2-sampleb');
        if (primaryHero) {
            primaryHero.classList.remove('hidden');
            primaryHero.classList.add('flex');
        }

        // Lock hero background to L/R video mode.
        const heroBgImg = document.getElementById('heroBgImg');
        const heroBgVid = document.getElementById('heroBgVideo');
        const videoControls = document.getElementById('heroBgVideoControls');
        if (heroBgImg) {
            heroBgImg.style.opacity = '0';
            heroBgImg.style.transform = 'scaleX(1)';
        }
        if (heroBgVid) {
            heroBgVid.style.opacity = '0.55';
            heroBgVid.play();
        }
        const icon = document.getElementById('heroBgVideoIcon');
        if (icon) icon.textContent = 'pause';
        if (videoControls) {
            videoControls.classList.remove('hidden');
            videoControls.classList.add('flex');
        }

        // Events drawer is always available.
        const eventsDrawer = document.getElementById('eventsDrawer');
        if (eventsDrawer) {
            eventsDrawer.classList.remove('hidden');
            loadEventsFromFeed();
            clearTimeout(window._eventsDrawerPeekTimer);
            eventsDrawer.style.transform = 'translateX(300px)';
            eventsDrawer.style.pointerEvents = 'none';

            // Peek animation on load
            window._eventsDrawerPeekTimer = setTimeout(() => {
                eventsDrawer.style.transform = 'translateX(0)';
                eventsDrawer.style.pointerEvents = '';
                window._eventsDrawerPeekTimer = setTimeout(() => {
                    eventsDrawer.style.transform = 'translateX(300px)';
                    eventsDrawer.style.pointerEvents = 'none';
                }, 2800);
            }, 800);
        }
    }

    function toggleHeroBgVideo() {
        const vid  = document.getElementById('heroBgVideo');
        const icon = document.getElementById('heroBgVideoIcon');
        const btn  = document.getElementById('heroBgVideoPlayPause');
        if (vid.paused) {
            vid.play();
            if (icon) icon.textContent = 'pause';
            if (btn)  btn.setAttribute('aria-label', 'Pause video');
        } else {
            vid.pause();
            if (icon) icon.textContent = 'play_arrow';
            if (btn)  btn.setAttribute('aria-label', 'Play video');
        }
    }

    function toggleHeroBgVideoSound() {
        const vid  = document.getElementById('heroBgVideo');
        const icon = document.getElementById('heroBgVideoSoundIcon');
        const btn  = document.getElementById('heroBgVideoMute');
        if (vid.muted) {
            vid.muted = false;
            vid.removeAttribute('muted');
            if (icon) icon.textContent = 'volume_up';
            if (btn)  btn.setAttribute('aria-label', 'Mute video');
        } else {
            vid.muted = true;
            if (icon) icon.textContent = 'volume_off';
            if (btn)  btn.setAttribute('aria-label', 'Unmute video');
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        initHero();

        // Events tab: fade out when scrolling down, reappear ONLY when back at top
        let _tabLastY = window.scrollY;
        let _tabVisible = true;
        window.addEventListener('scroll', function () {
            const drawer = document.getElementById('eventsDrawer');
            if (!drawer) return;
            const tab = drawer.querySelector('button[onclick="toggleEventsDrawer()"]');
            if (!tab) return;
            // Don't touch tab while drawer is open
            const isOpen = drawer.style.transform === 'translateX(0px)' || drawer.style.transform === 'translateX(0)';
            if (isOpen) { _tabLastY = window.scrollY; return; }
            const y = window.scrollY;
            if (y <= 10) {
                // Back at top — restore
                tab.style.opacity = '1';
                tab.style.pointerEvents = 'auto';
                _tabVisible = true;
            } else if (y > _tabLastY && _tabVisible) {
                // Scrolled down — fade out
                tab.style.opacity = '0';
                tab.style.pointerEvents = 'none';
                _tabVisible = false;
            }
            _tabLastY = y;
        }, { passive: true });
    });





    function toggleEventsDrawer() {
        const drawer  = document.getElementById('eventsDrawer');
        const dirDrawer = document.getElementById('directoryDrawer');
        const scrim   = document.getElementById('drawerScrim');
        const chevron = drawer.querySelector('.events-tab-chevron');
        const isOpen  = drawer.style.transform === 'translateX(0px)' || drawer.style.transform === 'translateX(0)';
        drawer.style.transform = isOpen ? 'translateX(300px)' : 'translateX(0)';
        drawer.style.pointerEvents = isOpen ? 'none' : '';
        if (chevron) chevron.textContent = isOpen ? 'chevron_left' : 'chevron_right';
        // Show/hide scrim
        if (scrim) {
            scrim.style.background = isOpen ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,0.55)';
            scrim.style.pointerEvents = isOpen ? 'none' : 'auto';
        }
        // Hide the directory tab while events is open, restore when closed
        if (dirDrawer) {
            const dirTab = dirDrawer.querySelector('button[onclick="toggleDirectoryDrawer()"]');
            if (dirTab) dirTab.style.visibility = isOpen ? '' : 'hidden';
        }
    }

    let eventsLoaded = false;

    async function loadEventsFromFeed() {
        if (eventsLoaded) return;
        const list = document.getElementById('eventsDrawerList');
        try {
            const res = await fetch('https://hawaii.usmc-mccs.org/data/hawaiieventsfeed');
            if (!res.ok) throw new Error('Feed error ' + res.status);
            const data = await res.json();
            const baseUrl = data.BaseUrl || 'https://hawaii.usmc-mccs.org';
            const events  = (data.Items && data.Items.items) ? data.Items.items : [];
            if (!events.length) throw new Error('Empty feed');
            list.innerHTML = events.slice(0, 20).map(evt => {
                const raw   = evt.StartDate || evt.PlannedDate || '';
                const time  = evt.StartTime ? evt.StartTime.substring(0, 5) : '';
                const date  = raw ? new Date(raw) : null;
                const month = (date && !isNaN(date)) ? date.toLocaleString('en-US', { month: 'short' }).toUpperCase() : '';
                const day   = (date && !isNaN(date)) ? date.getDate() : '';
                const title = evt.Title || 'Event';
                const loc   = evt.Location || '';
                const url   = evt.FriendlyUrl ? baseUrl + '/events/' + evt.FriendlyUrl : baseUrl + '/events';
                return `<a href="${url}" target="_blank" rel="noopener"
                    style="display:flex; border-bottom:1px solid rgba(255,255,255,0.06); text-decoration:none;"
                    onmouseenter="this.style.background='rgba(0,0,0,0.3)'" onmouseleave="this.style.background='transparent'">
                        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; width:64px; flex-shrink:0; background:transparent;">
                            <span class="type-event-month" style="color:rgba(255,255,255,0.85); margin-bottom:-2px; font-size:10px;">${month}</span>
                            <span class="type-event-day" style="color:#fff; font-size:22px; font-weight:900; line-height:1;">${day}</span>
                        </div>
                        <div style="min-width:0; flex:1; padding:12px 16px;">
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                                <div class="type-event-title" style="color:#fff; margin:0 0 4px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${title}</div>
                                <span class="material-symbols-outlined" style="color:rgba(255,255,255,0.4); font-size:16px; flex-shrink:0;">open_in_new</span>
                            </div>
                            ${loc ? `<div class="type-event-meta" style="color:rgba(255,255,255,0.45); display:flex; align-items:center; gap:3px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;">
                                <span class="material-symbols-outlined" style="font-size:11px; flex-shrink:0;">location_on</span>${loc}
                            </div>` : ''}
                            ${time ? `<div class="type-event-time" style="color:#fff; display:flex; align-items:center; gap:3px; margin-top:2px;">
                                <span class="material-symbols-outlined" style="font-size:11px; flex-shrink:0;">schedule</span>${time} HST
                            </div>` : ''}
                        </div>
                </a>`;
            }).join('');
            eventsLoaded = true;
        } catch (err) {
            list.innerHTML = `<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; padding:40px 16px; text-align:center;">
                <span class="material-symbols-outlined" style="font-size:2rem; color:rgba(255,255,255,0.15);">event_busy</span>
                     <span class="type-event-empty-text" style="color:rgba(255,255,255,0.3);">Unable to load events.</span>
                <a href="https://hawaii.usmc-mccs.org/events" target="_blank" rel="noopener"
                         class="type-event-empty-link" style="color:rgba(255,255,255,0.5); text-decoration:underline;">Browse events online</a>
            </div>`;
        }
    }

    // Load latest articles — bento layout: featured + narrow + double pair + recent list
    document.addEventListener('DOMContentLoaded', async function loadNewsFeed() {
        const featuredSlot = document.getElementById('newsFeatured');
        const narrowSlot   = document.getElementById('newsNarrow');
        const double1Slot  = document.getElementById('newsDouble1');
        const double2Slot  = document.getElementById('newsDouble2');
        const double3Slot  = document.getElementById('newsDouble3');
        const double4Slot  = document.getElementById('newsDouble4');
        const double5Slot  = document.getElementById('newsDouble5');
        const double6Slot  = document.getElementById('newsDouble6');
        const recentList   = document.getElementById('newsRecentList');
        const loadMoreBtn  = document.getElementById('newsLoadMoreBtn');
        const baseUrl      = 'https://hawaii.usmc-mccs.org';
        const LIST_PAGE    = 5;
        let allArticles    = [];
        let listShown      = 0;

        function articleData(a) {
            return {
                imgSrc:  a.Image ? `${baseUrl}/modules/media/?do=thumb&id=${a.Image}` : null,
                dateStr: (a.DisplayDate || a.CreatedOn)
                    ? new Date(a.DisplayDate || a.CreatedOn).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                    : '',
                tag:   a.Tags && a.Tags.length ? a.Tags[0].Title : 'Article',
                title: a.Title || 'Untitled',
                teaser: a.Teaser || '',
                url:   a.ExternalArticleUri || (a.FriendlyUrl ? `${baseUrl}/news/${a.FriendlyUrl}` : `${baseUrl}/news`)
            };
        }

        function tagPill(tag, small) {
            const cls = small
                ? 'inline-block max-w-[9rem] truncate px-1.5 py-0.5 bg-slate-100 type-meta-upper text-slate-400 rounded text-[9px]'
                : 'inline-block max-w-full truncate px-2 py-1 bg-slate-100 type-meta-upper text-slate-500 rounded mb-2';
            return `<span class="${cls}">${tag}</span>`;
        }

        function img(src, cls) {
            return src
                ? `<img src="${src}" alt="" class="absolute inset-0 w-full h-full object-cover ${cls || ''}">`
                : `<div class="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300"></div>`;
        }

        function buildFeatured(a) {
            const { imgSrc, dateStr, tag, title, teaser, url } = articleData(a);
            const words = title.trim().split(/\s+/);
            const btnLabel = 'Read ' + words.slice(0, 2).join(' ') + (words.length > 2 ? '…' : '');
            return `<article class="news-feed-card cursor-pointer rounded-2xl overflow-hidden h-full border border-slate-200 relative" style="min-height:260px;">
                <a href="${url}" target="_blank" rel="noopener" class="block relative h-full">
                    <!-- Full-bleed image -->
                    <div class="absolute inset-0 bg-slate-900">
                        ${imgSrc ? `<img src="${imgSrc}" alt="" class="absolute inset-0 w-full h-full object-cover opacity-80 news-img">` : ''}
                    </div>
                    <!-- Frosted blur scrim rising from bottom -->
                    <div class="absolute inset-x-0 bottom-0" style="height:70%;background:linear-gradient(to top, rgba(8,12,20,0.96) 0%, rgba(8,12,20,0.85) 40%, rgba(8,12,20,0.0) 100%);backdrop-filter:blur(0px);-webkit-backdrop-filter:blur(0px);"></div>
                    <!-- Text content -->
                    <div class="absolute inset-x-0 bottom-0 p-5 flex flex-col items-start">
                        <time class="block type-kicker text-white/50 mb-1">${dateStr}</time>
                        <h3 class="text-base md:type-h3 font-black md:font-bold text-white leading-snug">${title}</h3>
                        ${teaser ? `<p class="mt-1.5 text-sm text-white/60 line-clamp-2">${teaser}</p>` : ''}
                        <div class="mt-4 w-full flex justify-start">
                            <div class="inline-flex items-center gap-3 text-white font-black uppercase text-xs tracking-[0.2em] group-hover:text-mccs-red transition-colors">${btnLabel} <span class="material-symbols-outlined text-sm">north_east</span></div>
                        </div>
                    </div>
                </a>
            </article>`;
        }

        function buildNarrow(a) {
            const { imgSrc, dateStr, tag, title, teaser, url } = articleData(a);
            const words = title.trim().split(/\s+/);
            const btnLabel = 'Read ' + words.slice(0, 2).join(' ') + (words.length > 2 ? '\u2026' : '');
            // Mobile: full-bleed featured style (same as buildFeatured)
            const mobileCard = `<article class="md:hidden news-feed-card cursor-pointer rounded-2xl overflow-hidden border border-slate-200 relative" style="min-height:260px;">
                <a href="${url}" target="_blank" rel="noopener" class="block relative h-full" style="min-height:260px;">
                    <div class="absolute inset-0 bg-slate-900">
                        ${imgSrc ? `<img src="${imgSrc}" alt="" class="absolute inset-0 w-full h-full object-cover opacity-80 news-img">` : ''}
                    </div>
                    <div class="absolute inset-x-0 bottom-0" style="height:70%;background:linear-gradient(to top, rgba(8,12,20,0.96) 0%, rgba(8,12,20,0.85) 40%, rgba(8,12,20,0.0) 100%);"></div>
                    <div class="absolute inset-x-0 bottom-0 p-5 flex flex-col items-start">
                        <time class="block type-kicker text-white/50 mb-1">${dateStr}</time>
                        <h3 class="text-base font-black text-white leading-snug">${title}</h3>
                        ${teaser ? `<p class="mt-1.5 text-sm text-white/60 line-clamp-2">${teaser}</p>` : ''}
                        <div class="mt-4 w-full flex justify-start">
                            <div class="inline-flex items-center gap-3 text-white font-black uppercase text-xs tracking-[0.2em]">${btnLabel} <span class="material-symbols-outlined text-sm">north_east</span></div>
                        </div>
                    </div>
                </a>
            </article>`;
            // Desktop: original narrow card (image top, light text below)
            const desktopCard = `<article class="hidden md:flex flex-col news-feed-card cursor-pointer h-full rounded-2xl overflow-hidden border border-slate-200 bg-transparent">
                <a href="${url}" target="_blank" rel="noopener" class="flex flex-col h-full transition-colors duration-300 relative group overflow-hidden">
                    <div class="relative overflow-hidden aspect-video w-full">
                        ${img(imgSrc, 'news-img')}
                    </div>
                    <div class="p-5 pt-4 flex flex-col flex-1 relative z-10">
                        <time class="block type-kicker text-mccs-red">${dateStr}</time>
                        <h3 class="text-base font-black md:type-h3 mt-2 text-slate-900">${title}</h3>
                        ${teaser ? `<p class="mt-2 text-sm text-slate-500 line-clamp-2">${teaser}</p>` : ''}
                        <div class="mt-auto pt-4 flex justify-end">
                            <span class="self-end inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-transparent shadow-[3px_3px_7px_rgba(174,183,196,0.50),-3px_-3px_7px_rgba(255,255,255,0.95)] hover:shadow-[4px_4px_9px_rgba(174,183,196,0.55),-4px_-4px_9px_rgba(255,255,255,1)] active:shadow-[inset_3px_3px_6px_rgba(174,183,196,0.50),inset_-2px_-2px_5px_rgba(255,255,255,0.85)] transition-shadow duration-150"><span class="text-xs font-black text-slate-600">${btnLabel}</span><span class="material-symbols-outlined text-slate-400" style="font-size:0.95rem;font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 20;">north_east</span></span>
                        </div>
                    </div>
                </a>
            </article>`;
            return mobileCard + desktopCard;
        }

        function buildDouble(a) {
            const { imgSrc, dateStr, tag, title, url } = articleData(a);
            return `<a href="${url}" target="_blank" rel="noopener" class="news-feed-card group flex items-center gap-3 w-full px-4 py-3.5 hover:bg-slate-50 transition-colors cursor-pointer">
                <div class="flex-1 min-w-0">
                    <time class="block type-kicker text-mccs-red mb-0.5">${dateStr}</time>
                    <h4 class="text-base md:text-sm font-black text-slate-900 line-clamp-2 leading-snug">${title}</h4>
                </div>
                <span class="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#f1f4f8] shadow-[3px_3px_7px_rgba(174,183,196,0.50),-3px_-3px_7px_rgba(255,255,255,0.95)] hover:shadow-[4px_4px_9px_rgba(174,183,196,0.55),-4px_-4px_9px_rgba(255,255,255,1)] active:shadow-[inset_3px_3px_6px_rgba(174,183,196,0.50),inset_-2px_-2px_5px_rgba(255,255,255,0.85)] transition-shadow duration-150"><span class="material-symbols-outlined text-slate-400" style="font-size:0.85rem;font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 20;">north_east</span></span>
            </a>`;
        }

        function buildListRow(a) {
            const { imgSrc, dateStr, tag, title, url } = articleData(a);
            return `<a href="${url}" target="_blank" rel="noopener" class="group flex items-center gap-4 py-3.5 border-b border-slate-100 last:border-0 hover:bg-slate-50 rounded-xl px-2 -mx-2 transition-colors">
                <div class="flex-shrink-0 w-20 h-[3.25rem] rounded-xl overflow-hidden" style="background:#e8ecf1;">
                    ${imgSrc ? `<img src="${imgSrc}" alt="" class="w-full h-full object-cover">` : `<div class="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300"></div>`}
                </div>
                <div class="flex-1 min-w-0">
                    <time class="block type-kicker text-slate-400 text-[10px] mb-0.5">${dateStr}</time>
                    <h4 class="text-base md:text-sm font-black text-slate-800 leading-snug line-clamp-2">${title}</h4>
                </div>
                <span class="material-symbols-outlined flex-shrink-0 text-slate-300 group-hover:text-mccs-red transition-colors" style="font-size:1rem;font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 20;">north_east</span>
            </a>`;
        }

        function renderListBatch() {
            const remaining = allArticles.slice(8);
            const batch = remaining.slice(listShown, listShown + LIST_PAGE);
            if (!batch.length) return;
            recentList.style.display = '';
            batch.forEach(a => {
                const tmp = document.createElement('div');
                tmp.innerHTML = buildListRow(a).trim();
                recentList.appendChild(tmp.firstElementChild);
            });
            listShown += batch.length;
            if (listShown >= remaining.length) loadMoreBtn.style.display = 'none';
        }

        try {
            const res  = await fetch(baseUrl + '/data/hawaiinewsfeed_1');
            if (!res.ok) throw new Error('Feed error ' + res.status);
            const data = await res.json();
            allArticles = (data.Items && data.Items.items) ? data.Items.items : [];
            if (!allArticles.length) throw new Error('Empty');

            if (allArticles[0]) featuredSlot.innerHTML = buildFeatured(allArticles[0]);
            if (allArticles[1]) narrowSlot.innerHTML = buildNarrow(allArticles[1]);
            if (allArticles[2]) double1Slot.innerHTML  = buildDouble(allArticles[2]);
            if (allArticles[3]) double2Slot.innerHTML  = buildDouble(allArticles[3]);
            if (allArticles[4]) double3Slot.innerHTML  = buildDouble(allArticles[4]);
            if (allArticles[5]) double4Slot.innerHTML  = buildDouble(allArticles[5]);
            if (allArticles[6]) double5Slot.innerHTML  = buildDouble(allArticles[6]);
            if (allArticles[7]) double6Slot.innerHTML  = buildDouble(allArticles[7]);

            if (loadMoreBtn && allArticles.length > 8) loadMoreBtn.style.display = '';

            if (loadMoreBtn) loadMoreBtn.addEventListener('click', () => {
                loadMoreBtn.innerHTML = 'Loading\u2026 <span class="material-symbols-outlined" style="font-size:1rem;font-variation-settings:\'FILL\' 0,\'wght\' 700,\'GRAD\' 0,\'opsz\' 20;" aria-hidden="true">hourglass_top</span>';
                loadMoreBtn.disabled = true;
                renderListBatch();
                loadMoreBtn.disabled = false;
                loadMoreBtn.innerHTML = 'Load more articles <span class="material-symbols-outlined" style="font-size:1rem;font-variation-settings:\'FILL\' 0,\'wght\' 700,\'GRAD\' 0,\'opsz\' 20;" aria-hidden="true">keyboard_double_arrow_down</span>';
            });
        } catch (e) {
            featuredSlot.innerHTML = `<div class="py-10 text-center text-slate-400 text-sm">Unable to load articles. <a href="${baseUrl}/news" class="underline hover:text-mccs-red" target="_blank">Browse all news online</a>.</div>`;
            narrowSlot.innerHTML = double1Slot.innerHTML = double2Slot.innerHTML = double3Slot.innerHTML = double4Slot.innerHTML = double5Slot.innerHTML = double6Slot.innerHTML = '';
        }
    });
