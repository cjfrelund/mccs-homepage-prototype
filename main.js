        document.addEventListener('DOMContentLoaded', () => {
            // Scroll Spy Logic
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            const navHeight = 80;

            function updateActiveLink() {
                let currentSection = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (scrollY >= (sectionTop - navHeight - 100)) {
                        currentSection = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    const href = link.getAttribute('href');
                    if (!href) return;
                    const linkTarget = href.substring(1); // Remove the # symbol
                    if (linkTarget === currentSection && currentSection !== '') {
                        link.classList.add('active');
                        
                        // Auto-scroll nav to active link on mobile
                        if (window.innerWidth < 1024) {
                            const navContainer = link.closest('ul');
                            if (navContainer) {
                                const linkRect = link.getBoundingClientRect();
                                const containerRect = navContainer.getBoundingClientRect();
                                const scrollLeft = navContainer.scrollLeft;
                                const linkLeft = linkRect.left - containerRect.left + scrollLeft;
                                const linkCenter = linkLeft + (linkRect.width / 2);
                                const containerCenter = containerRect.width / 2;
                                
                                navContainer.scrollTo({
                                    left: linkCenter - containerCenter,
                                    behavior: 'smooth'
                                });
                            }
                        }
                    }
                });
            }

            // Anime.js Animation for Cards
            const animateElements = document.querySelectorAll('.animate-on-scroll');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        anime({
                            targets: entry.target,
                            opacity: [0, 1],
                            translateY: [20, 0],
                            duration: 800,
                            easing: 'easeOutCubic'
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            animateElements.forEach(el => observer.observe(el));
            window.addEventListener('scroll', updateActiveLink);

            // Sticky Section Headers for Mobile
            function updateStickySectionHeaders() {
                if (window.innerWidth >= 1024) {
                    // Reset opacity on desktop
                    const marineSectionHeader = document.getElementById('marine-section-header');
                    const familySectionHeader = document.getElementById('family-section-header');
                    const communitySectionHeader = document.getElementById('community-section-header');
                    if (marineSectionHeader) marineSectionHeader.style.opacity = '1';
                    if (familySectionHeader) familySectionHeader.style.opacity = '1';
                    if (communitySectionHeader) communitySectionHeader.style.opacity = '1';
                    return;
                }

                const stickyMarine = document.getElementById('sticky-marine');
                const stickyFamily = document.getElementById('sticky-family');
                const stickyCommunity = document.getElementById('sticky-community');

                const marineSection = document.getElementById('marine-family');
                const familySection = document.getElementById('family');
                const communitySection = document.getElementById('community');

                const marineSectionHeader = document.getElementById('marine-section-header');
                const familySectionHeader = document.getElementById('family-section-header');
                const communitySectionHeader = document.getElementById('community-section-header');

                if (!marineSection || !familySection || !communitySection) return;

                const scrollY = window.scrollY;
                const marineTop = marineSection.offsetTop;
                const familyTop = familySection.offsetTop;
                const communityTop = communitySection.offsetTop;
                const communityBottom = communityTop + communitySection.offsetHeight;

                // Marine section
                if (scrollY >= marineTop - 100 && scrollY < familyTop - 100) {
                    const fadeProgress = Math.min((scrollY - (marineTop - 100)) / 200, 1);
                    stickyMarine.style.display = 'block';
                    stickyMarine.style.opacity = fadeProgress.toString();
                    if (marineSectionHeader) marineSectionHeader.style.opacity = '1';
                } else {
                    stickyMarine.style.display = 'none';
                    stickyMarine.style.opacity = '0';
                    if (marineSectionHeader) marineSectionHeader.style.opacity = '1';
                }

                // Family section
                if (scrollY >= familyTop - 100 && scrollY < communityTop - 100) {
                    const fadeProgress = Math.min((scrollY - (familyTop - 100)) / 200, 1);
                    stickyFamily.style.display = 'block';
                    stickyFamily.style.opacity = fadeProgress.toString();
                    if (familySectionHeader) familySectionHeader.style.opacity = '1';
                } else {
                    stickyFamily.style.display = 'none';
                    stickyFamily.style.opacity = '0';
                    if (familySectionHeader) familySectionHeader.style.opacity = '1';
                }

                // Community section
                if (scrollY >= communityTop - 100 && scrollY < communityBottom) {
                    const fadeProgress = Math.min((scrollY - (communityTop - 100)) / 200, 1);
                    stickyCommunity.style.display = 'block';
                    stickyCommunity.style.opacity = fadeProgress.toString();
                    if (communitySectionHeader) communitySectionHeader.style.opacity = '1';
                } else {
                    stickyCommunity.style.display = 'none';
                    stickyCommunity.style.opacity = '0';
                    if (communitySectionHeader) communitySectionHeader.style.opacity = '1';
                }
            }

            window.addEventListener('scroll', updateStickySectionHeaders);
            window.addEventListener('resize', updateStickySectionHeaders);

            // Hero video custom play button + toggle
            const heroVideo = document.getElementById('heroVideo');
            const heroVideoOverlay = document.getElementById('heroVideoOverlay');
            const heroPlayBtn = document.getElementById('heroPlayBtn');
            const heroVideoPanel = document.getElementById('heroVideoPanel');
            const videoToggleBtn = document.getElementById('videoToggleBtn');
            const videoToggleIcon = document.getElementById('videoToggleIcon');
            const videoToggleLabel = document.getElementById('videoToggleLabel');

            if (heroPlayBtn && heroVideo && heroVideoOverlay) {
                heroPlayBtn.addEventListener('click', () => {
                    heroVideoOverlay.style.opacity = '0';
                    heroVideoOverlay.style.pointerEvents = 'none';
                    heroVideo.controls = true;
                    heroVideo.play();
                });
                heroVideo.addEventListener('pause', () => {
                    heroVideoOverlay.style.opacity = '1';
                    heroVideoOverlay.style.pointerEvents = 'auto';
                    heroVideo.controls = false;
                });
                heroVideo.addEventListener('ended', () => {
                    heroVideoOverlay.style.opacity = '1';
                    heroVideoOverlay.style.pointerEvents = 'auto';
                    heroVideo.controls = false;
                });
            }

            if (videoToggleBtn && heroVideoPanel) {
                videoToggleBtn.addEventListener('click', () => {
                    const isHidden = heroVideoPanel.classList.toggle('hidden');
                    videoToggleIcon.textContent = isHidden ? 'play_circle' : 'visibility_off';
                    videoToggleLabel.textContent = isHidden ? 'Watch Video' : 'Hide Video';
                    if (isHidden && heroVideo) { heroVideo.pause(); }
                });
            }

            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const getScrollBehavior = () => (prefersReducedMotion ? 'auto' : 'smooth');
            const resolveViewportWidth = (viewportWidthOverride, scroller) => {
                if (typeof viewportWidthOverride === 'function') {
                    return Math.max(1, viewportWidthOverride());
                }
                return Math.max(1, viewportWidthOverride || scroller.clientWidth);
            };

            const updateCarouselNavButtons = (scroller, prevBtn, nextBtn, viewportWidthOverride) => {
                if (!scroller || !prevBtn || !nextBtn) {
                    return;
                }
                const realMax = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
                const atStart = scroller.scrollLeft <= 2;
                const atEnd = scroller.scrollLeft >= (realMax - 2);

                prevBtn.disabled = atStart;
                nextBtn.disabled = atEnd;
                prevBtn.setAttribute('aria-disabled', String(atStart));
                nextBtn.setAttribute('aria-disabled', String(atEnd));
            };

            const updateCarouselProgress = (scroller, fillEl, trackEl, viewportWidthOverride) => {
                if (!fillEl || !scroller) {
                    return;
                }
                const frameWidth = resolveViewportWidth(viewportWidthOverride, scroller);
                const realMax = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
                const rawRatio = realMax > 0 ? scroller.scrollLeft / realMax : 0;
                const ratio = rawRatio <= 0.01 ? 0 : rawRatio >= 0.99 ? 1 : rawRatio;
                const thumbWidth = scroller.scrollWidth > 0 ? Math.max((frameWidth / scroller.scrollWidth) * 100, 14) : 100;
                const travel = Math.max(100 - thumbWidth, 0);
                fillEl.style.width = `${thumbWidth}%`;
                fillEl.style.left = `${ratio * travel}%`;
                if (trackEl) {
                    trackEl.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
                }
            };

            const enableProgressDrag = (scroller, trackEl, fillEl, viewportWidthOverride) => {
                if (!scroller || !trackEl || !fillEl) {
                    return;
                }

                let isDragging = false;
                let dragOffsetPx = 0;

                const getScrollState = () => {
                    const frameWidth = resolveViewportWidth(viewportWidthOverride, scroller);
                    const realMax = Math.max(scroller.scrollWidth - scroller.clientWidth, 0);
                    const ratio = realMax > 0 ? scroller.scrollLeft / realMax : 0;
                    const rect = trackEl.getBoundingClientRect();
                    const thumbWidthPx = scroller.scrollWidth > 0 ? Math.max((frameWidth / scroller.scrollWidth) * rect.width, rect.width * 0.14) : rect.width;
                    const travelPx = Math.max(rect.width - thumbWidthPx, 0);
                    const currentLeftPx = ratio * travelPx;
                    return { rect, maxScroll: realMax, thumbWidthPx, travelPx, currentLeftPx };
                };

                const moveFromPointer = (clientX) => {
                    const { rect, maxScroll, travelPx } = getScrollState();
                    if (maxScroll <= 0 || travelPx <= 0) {
                        return;
                    }
                    const rawLeft = clientX - rect.left - dragOffsetPx;
                    const clampedLeft = Math.max(0, Math.min(rawLeft, travelPx));
                    const ratio = clampedLeft / travelPx;
                    scroller.scrollLeft = ratio * maxScroll;
                };

                const onPointerMove = (event) => {
                    if (!isDragging) {
                        return;
                    }
                    moveFromPointer(event.clientX);
                };

                const stopDragging = () => {
                    if (!isDragging) {
                        return;
                    }
                    isDragging = false;
                    trackEl.classList.remove('is-dragging');
                    window.removeEventListener('pointermove', onPointerMove);
                    window.removeEventListener('pointerup', stopDragging);
                    window.removeEventListener('pointercancel', stopDragging);
                };

                trackEl.addEventListener('pointerdown', (event) => {
                    if (event.button !== 0) {
                        return;
                    }

                    const { currentLeftPx, thumbWidthPx } = getScrollState();
                    const isFillHit = fillEl.contains(event.target);
                    dragOffsetPx = isFillHit ? (event.clientX - (trackEl.getBoundingClientRect().left + currentLeftPx)) : (thumbWidthPx / 2);

                    isDragging = true;
                    trackEl.classList.add('is-dragging');
                    moveFromPointer(event.clientX);

                    window.addEventListener('pointermove', onPointerMove);
                    window.addEventListener('pointerup', stopDragging);
                    window.addEventListener('pointercancel', stopDragging);
                });
            };

            // Promo Carousel Horizontal Scroll with Mouse Wheel
            const promoCarousel = document.getElementById('promoCarousel');
            const promoScrollLeft = document.getElementById('promoScrollLeft');
            const promoScrollRight = document.getElementById('promoScrollRight');
            const promoProgressTrack = document.getElementById('promoProgressTrack');
            const promoProgressFill = document.getElementById('promoProgressFill');
            
            if (promoCarousel) {
                const promoItems = Array.from(promoCarousel.querySelectorAll('.promo-item'));

                const getNearestPromoIndex = () => {
                    if (!promoItems.length) {
                        return 0;
                    }

                    const firstOffset = promoItems[0].offsetLeft;
                    let nearestIndex = 0;
                    let nearestDistance = Number.POSITIVE_INFINITY;

                    promoItems.forEach((item, index) => {
                        const targetLeft = item.offsetLeft - firstOffset;
                        const distance = Math.abs(promoCarousel.scrollLeft - targetLeft);
                        if (distance < nearestDistance) {
                            nearestDistance = distance;
                            nearestIndex = index;
                        }
                    });

                    return nearestIndex;
                };

                const scrollToPromoIndex = (index) => {
                    if (!promoItems.length) {
                        return;
                    }

                    const clampedIndex = Math.max(0, Math.min(index, promoItems.length - 1));
                    const firstOffset = promoItems[0].offsetLeft;
                    const targetLeft = promoItems[clampedIndex].offsetLeft - firstOffset;
                    promoCarousel.scrollTo({ left: targetLeft, behavior: getScrollBehavior() });
                };

                // Mouse wheel horizontal scroll
                promoCarousel.addEventListener('wheel', (e) => {
                    e.preventDefault();
                    promoCarousel.scrollLeft += e.deltaY;
                }, { passive: false });

                promoCarousel.addEventListener('scroll', () => {
                    updateCarouselProgress(promoCarousel, promoProgressFill, promoProgressTrack);
                    updateCarouselNavButtons(promoCarousel, promoScrollLeft, promoScrollRight);
                });

                if (promoScrollLeft && promoScrollRight) {
                    promoScrollLeft.addEventListener('click', () => {
                        scrollToPromoIndex(getNearestPromoIndex() - 1);
                    });

                    promoScrollRight.addEventListener('click', () => {
                        scrollToPromoIndex(getNearestPromoIndex() + 1);
                    });
                }

                if (promoProgressTrack) {
                    promoProgressTrack.addEventListener('keydown', (event) => {
                        if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            scrollToPromoIndex(getNearestPromoIndex() - 1);
                        } else if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            scrollToPromoIndex(getNearestPromoIndex() + 1);
                        } else if (event.key === 'Home') {
                            event.preventDefault();
                            scrollToPromoIndex(0);
                        } else if (event.key === 'End') {
                            event.preventDefault();
                            scrollToPromoIndex(promoItems.length - 1);
                        }
                    });
                }

                enableProgressDrag(promoCarousel, promoProgressTrack, promoProgressFill);

                window.addEventListener('resize', () => {
                    updateCarouselProgress(promoCarousel, promoProgressFill, promoProgressTrack);
                    updateCarouselNavButtons(promoCarousel, promoScrollLeft, promoScrollRight);
                });
                updateCarouselProgress(promoCarousel, promoProgressFill, promoProgressTrack);
                updateCarouselNavButtons(promoCarousel, promoScrollLeft, promoScrollRight);
            }

            // Important Links Carousel Navigation
            const importantLinksCarousel = document.getElementById('importantLinksCarousel');
            const scrollLeftBtn = document.getElementById('importantLinksScrollLeft');
            const scrollRightBtn = document.getElementById('importantLinksScrollRight');
            const importantLinksProgressTrack = document.getElementById('importantLinksProgressTrack');
            const importantLinksProgressFill = document.getElementById('importantLinksProgressFill');
            const importantLinksFrame = importantLinksCarousel ? importantLinksCarousel.closest('.content-container') : null;

            const getImportantLinksViewport = () => {
                if (importantLinksFrame) {
                    return importantLinksFrame.clientWidth;
                }
                return importantLinksCarousel ? importantLinksCarousel.clientWidth : 0;
            };

            if (importantLinksCarousel && scrollLeftBtn && scrollRightBtn && importantLinksProgressFill) {
                const importantItems = Array.from(importantLinksCarousel.querySelectorAll('.important-link-card'));

                const getNearestImportantIndex = () => {
                    if (!importantItems.length) {
                        return 0;
                    }

                    const firstOffset = importantItems[0].offsetLeft;
                    let nearestIndex = 0;
                    let nearestDistance = Number.POSITIVE_INFINITY;

                    importantItems.forEach((item, index) => {
                        const targetLeft = item.offsetLeft - firstOffset;
                        const distance = Math.abs(importantLinksCarousel.scrollLeft - targetLeft);
                        if (distance < nearestDistance) {
                            nearestDistance = distance;
                            nearestIndex = index;
                        }
                    });

                    return nearestIndex;
                };

                const scrollToImportantIndex = (index) => {
                    if (!importantItems.length) {
                        return;
                    }

                    const clampedIndex = Math.max(0, Math.min(index, importantItems.length - 1));
                    const firstOffset = importantItems[0].offsetLeft;
                    const targetLeft = importantItems[clampedIndex].offsetLeft - firstOffset;
                    importantLinksCarousel.scrollTo({ left: targetLeft, behavior: getScrollBehavior() });
                };

                scrollLeftBtn.addEventListener('click', () => {
                    scrollToImportantIndex(getNearestImportantIndex() - 1);
                });

                scrollRightBtn.addEventListener('click', () => {
                    scrollToImportantIndex(getNearestImportantIndex() + 1);
                });

                importantLinksCarousel.addEventListener('wheel', (e) => {
                    e.preventDefault();
                    importantLinksCarousel.scrollLeft += e.deltaY;
                }, { passive: false });

                importantLinksCarousel.addEventListener('scroll', () => {
                    const frameWidth = getImportantLinksViewport();
                    updateCarouselProgress(importantLinksCarousel, importantLinksProgressFill, importantLinksProgressTrack, frameWidth);
                    updateCarouselNavButtons(importantLinksCarousel, scrollLeftBtn, scrollRightBtn, frameWidth);
                });

                if (importantLinksProgressTrack) {
                    importantLinksProgressTrack.addEventListener('keydown', (event) => {
                        if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            scrollToImportantIndex(getNearestImportantIndex() - 1);
                        } else if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            scrollToImportantIndex(getNearestImportantIndex() + 1);
                        } else if (event.key === 'Home') {
                            event.preventDefault();
                            scrollToImportantIndex(0);
                        } else if (event.key === 'End') {
                            event.preventDefault();
                            scrollToImportantIndex(importantItems.length - 1);
                        }
                    });
                }

                enableProgressDrag(importantLinksCarousel, importantLinksProgressTrack, importantLinksProgressFill, getImportantLinksViewport);
                window.addEventListener('resize', () => {
                    const frameWidth = getImportantLinksViewport();
                    updateCarouselProgress(importantLinksCarousel, importantLinksProgressFill, importantLinksProgressTrack, frameWidth);
                    updateCarouselNavButtons(importantLinksCarousel, scrollLeftBtn, scrollRightBtn, frameWidth);
                });
                const initialFrameWidth = getImportantLinksViewport();
                updateCarouselProgress(importantLinksCarousel, importantLinksProgressFill, importantLinksProgressTrack, initialFrameWidth);
                updateCarouselNavButtons(importantLinksCarousel, scrollLeftBtn, scrollRightBtn, initialFrameWidth);
            }

            // ================================================================
            // Essential Services Map — live data from Hawaii Locations Feed
            // Tiles: USGS National Map (open US government) + OpenStreetMap
            // ================================================================
            const servicesMapEl = document.getElementById('servicesLeafletMap');
            if (servicesMapEl && typeof L !== 'undefined') {
                const MOBILE_BP = 1024;
                const servicesMapCol = document.getElementById('servicesMapCol');
                const servicesDrawerTab = document.getElementById('servicesMapDrawerTab');
                const servicesDrawerChevron = document.getElementById('servicesMapDrawerChevron');
                const servicesSection = document.getElementById('services');
                let servicesScrollLockY = 0;
                let servicesLastWindowY = window.scrollY || window.pageYOffset || 0;
                let servicesPastEndLock = false;

                function isMobileServices() {
                    return window.innerWidth < MOBILE_BP;
                }

                function setServicesPageScrollLocked(locked, options = {}) {
                    const { restoreScroll = true } = options;
                    if (!document.body) return;
                    if (locked) {
                        if (document.body.classList.contains('services-map-scroll-lock')) return;
                        servicesScrollLockY = window.scrollY || window.pageYOffset || 0;
                        document.body.classList.add('services-map-scroll-lock');
                        document.body.style.position = 'fixed';
                        document.body.style.top = `-${servicesScrollLockY}px`;
                        document.body.style.left = '0';
                        document.body.style.right = '0';
                        document.body.style.width = '100%';
                        document.body.style.overflow = 'hidden';
                    } else {
                        if (!document.body.classList.contains('services-map-scroll-lock')) return;
                        document.body.classList.remove('services-map-scroll-lock');
                        const previousHtmlScrollBehavior = document.documentElement.style.scrollBehavior;
                        const previousBodyScrollBehavior = document.body.style.scrollBehavior;
                        document.documentElement.style.scrollBehavior = 'auto';
                        document.body.style.scrollBehavior = 'auto';
                        document.body.style.position = '';
                        document.body.style.top = '';
                        document.body.style.left = '';
                        document.body.style.right = '';
                        document.body.style.width = '';
                        document.body.style.overflow = '';
                        if (restoreScroll) {
                            window.scrollTo(0, servicesScrollLockY);
                        }
                        requestAnimationFrame(() => {
                            document.documentElement.style.scrollBehavior = previousHtmlScrollBehavior;
                            document.body.style.scrollBehavior = previousBodyScrollBehavior;
                        });
                    }
                }

                function setServicesDrawer(open, options = {}) {
                    if (!servicesMapCol) return;
                    const shouldOpen = !!open && isMobileServices();
                    servicesMapCol.classList.toggle('is-open', !!open);
                    if (servicesDrawerTab) {
                        servicesDrawerTab.setAttribute('aria-expanded', open ? 'true' : 'false');
                        servicesDrawerTab.classList.toggle('is-tab-open', !!open);
                    }
                    if (servicesDrawerChevron) {
                        servicesDrawerChevron.style.display = '';
                        servicesDrawerChevron.textContent = open ? 'chevron_right' : 'chevron_left';
                    }
                    const servicesDrawerTabText = servicesDrawerTab ? servicesDrawerTab.querySelector('.services-map-drawer-tab-text') : null;
                    if (servicesDrawerTabText) {
                        servicesDrawerTabText.style.display = '';
                        servicesDrawerTabText.textContent = open ? 'Close' : 'Map';
                    }
                    const servicesDrawerMapIcon = servicesDrawerTab ? servicesDrawerTab.querySelector('.material-symbols-outlined:first-child') : null;
                    if (servicesDrawerMapIcon) {
                        servicesDrawerMapIcon.style.opacity = '0';
                        servicesDrawerMapIcon.style.transform = 'scale(0.6) rotate(' + (open ? '90' : '-90') + 'deg)';
                        setTimeout(() => {
                            servicesDrawerMapIcon.style.display = open ? 'none' : '';
                            servicesDrawerMapIcon.textContent = 'map';
                            servicesDrawerMapIcon.style.opacity = '1';
                            servicesDrawerMapIcon.style.transform = 'scale(1) rotate(0deg)';
                        }, 150);
                    }
                    const closeOptions = shouldOpen ? {} : options;
                    setServicesPageScrollLocked(shouldOpen, closeOptions);
                    setTimeout(() => servicesMap.invalidateSize(), 260);
                }

                function positionServicesMapTab() {
                    if (!servicesDrawerTab || !servicesSection) return;
                    if (!isMobileServices()) {
                        servicesDrawerTab.classList.remove('is-tab-visible');
                        return;
                    }

                    const rect = servicesSection.getBoundingClientRect();
                    const viewportH = window.innerHeight || document.documentElement.clientHeight;
                    const EDGE_EPS = 8;
                    const END_LOCK_BUFFER = 48;
                    const currentWindowY = window.scrollY || window.pageYOffset || 0;
                    const isScrollingDown = currentWindowY >= servicesLastWindowY;
                    servicesLastWindowY = currentWindowY;

                    if (rect.bottom <= EDGE_EPS && isScrollingDown) {
                        servicesPastEndLock = true;
                    }

                    if (servicesPastEndLock && isScrollingDown && rect.bottom <= END_LOCK_BUFFER) {
                        servicesDrawerTab.classList.remove('is-tab-visible');
                        setServicesDrawer(false, { restoreScroll: false });
                        return;
                    }

                    if (!isScrollingDown && rect.bottom > END_LOCK_BUFFER) {
                        servicesPastEndLock = false;
                    }

                    const isVisible = rect.top < viewportH - EDGE_EPS && rect.bottom > EDGE_EPS;
                    servicesDrawerTab.classList.toggle('is-tab-visible', isVisible);

                    if (!isVisible) {
                        setServicesDrawer(false, { restoreScroll: false });
                        return;
                    }

                    // Track tab position to 1/3 down within the visible slice of the section
                    if (!servicesMapCol.classList.contains('is-open')) {
                        const visibleTop = Math.max(rect.top, 0);
                        const visibleBottom = Math.min(rect.bottom, viewportH);
                        const tabTop = visibleTop + (visibleBottom - visibleTop) * 0.333;
                        servicesDrawerTab.style.top = tabTop + 'px';
                    }
                }

                function ensureServicesDrawerMode() {
                    if (!servicesMapCol) return;
                    if (isMobileServices()) {
                        servicesPastEndLock = false;
                        setServicesDrawer(false);
                        positionServicesMapTab();
                    } else {
                        servicesPastEndLock = false;
                        if (servicesDrawerTab) servicesDrawerTab.classList.remove('is-tab-visible');
                        setServicesPageScrollLocked(false);
                        setServicesDrawer(true);
                    }
                }

                const servicesMap = L.map('servicesLeafletMap', {
                    scrollWheelZoom: false,
                    zoomControl: true
                }).setView([21.4389, -157.7576], 13);

                // Add/remove inset shadow on map stage while dragging
                const servicesStageEl = servicesMapEl.closest('.services-map-stage');
                servicesMap.on('mousedown', () => servicesStageEl.classList.add('is-dragging'));
                servicesMap.on('mouseup dragend', () => servicesStageEl.classList.remove('is-dragging'));
                servicesMapEl.addEventListener('mouseleave', () => servicesStageEl.classList.remove('is-dragging'));

                // USGS National Map topo tiles (open US government source)
                const usgsLayer = L.tileLayer(
                    'https://basemap.nationalmap.gov/arcgis/rest/services/USGSTopo/MapServer/tile/{z}/{y}/{x}',
                    { maxZoom: 19, attribution: 'Tiles: <a href="https://www.usgs.gov/" target="_blank">U.S. Geological Survey</a>' }
                ).addTo(servicesMap);

                // OpenStreetMap as optional alternate layer
                const osmLayer = L.tileLayer(
                    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
                    { maxZoom: 19, attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors' }
                );

                L.control.layers({ 'USGS Topo (Gov)': usgsLayer, 'OpenStreetMap': osmLayer }).addTo(servicesMap);

                // Section → icon / colour mapping
                const SECTION_META = {
                    'dining':               { icon: 'restaurant',              color: '#b91c1c', label: 'Dining'          },
                    'services':             { icon: 'build_circle',             color: '#1e3a8a', label: 'Services'        },
                    'recreation-fitness':   { icon: 'fitness_center',           color: '#15803d', label: 'Fitness & Rec'   },
                    'fitness':              { icon: 'fitness_center',           color: '#15803d', label: 'Fitness'         },
                    'lodging':              { icon: 'hotel',                    color: '#92400e', label: 'Lodging'         },
                    'shopping':             { icon: 'shopping_bag',             color: '#6d28d9', label: 'Shopping'        },
                    'childcare':            { icon: 'child_care',               color: '#0891b2', label: 'Child & Youth'   },
                    'child-youth':          { icon: 'child_care',               color: '#0891b2', label: 'Child & Youth'   },
                    'health':               { icon: 'local_hospital',           color: '#dc2626', label: 'Health'          },
                    'banking':              { icon: 'account_balance',          color: '#1e3a8a', label: 'Banking'         },
                    'automotive':           { icon: 'directions_car',           color: '#78350f', label: 'Auto'            },
                    'education':            { icon: 'school',                   color: '#0369a1', label: 'Education'       },
                };

                function getSectionMeta(id) {
                    const key = (id || '').toLowerCase().replace(/\s+/g, '-');
                    return SECTION_META[key] || {
                        icon: 'location_on', color: '#475569',
                        label: id ? id.charAt(0).toUpperCase() + id.slice(1) : 'Other'
                    };
                }

                // State
                let allLocations = [];
                let allMarkers   = [];
                let activeFilter = 'all';
                let searchQuery  = '';
                let activeLocId  = null;
                let preActivateCenter = null;
                let preActivateZoom = null;

                // DOM refs
                const locList    = document.getElementById('locList');
                const locFilters = document.getElementById('locCategoryFilters');
                const locCount   = document.getElementById('locCount');
                // locSearch is inside #locList (sticky header) — resolved after first render
                function getLocSearch() { return document.getElementById('locSearch'); }

                function filteredLocations() {
                    return allLocations.filter(loc => {
                        if (activeFilter !== 'all' && loc.SectionId !== activeFilter) return false;
                        if (!searchQuery) return true;
                        const q = searchQuery.toLowerCase();
                        return (loc.Title || '').toLowerCase().includes(q)
                            || (loc.Address2 || '').toLowerCase().includes(q)
                            || (loc.City || '').toLowerCase().includes(q)
                            || (loc.Tags || []).some(t => (t.Title || '').toLowerCase().includes(q));
                    });
                }

                function renderList(filtered) {
                    // Preserve the sticky search header (#loc-search-wrap), rebuild only cards below it
                    const searchWrap = locList.querySelector('#loc-search-wrap');
                    // Remove all non-search children
                    Array.from(locList.children).forEach(el => {
                        if (el !== searchWrap) el.remove();
                    });

                    if (!filtered.length) {
                        const empty = document.createElement('div');
                        empty.className = 'py-8 text-center text-slate-400 text-sm';
                        empty.textContent = 'No locations found.';
                        locList.appendChild(empty);
                        return;
                    }

                    const fragment = document.createDocumentFragment();
                    filtered.forEach(loc => {
                        const meta  = getSectionMeta(loc.SectionId);
                        const desc  = (loc.Teaser || loc.Description || '').replace(/<[^>]+>/g, '').trim();
                        const isAct = loc.Id === activeLocId;
                        const btn   = document.createElement('button');
                        btn.type      = 'button';
                        btn.className = `services-location-item${isAct ? ' is-active' : ''} group w-full text-left transition-all`;
                        btn.dataset.locId = loc.Id;
                        btn.innerHTML = `<div class="flex items-center gap-4">
                            <div class="services-item-icon transition-all"
                                 style="background:${meta.color}16;color:${meta.color};">
                                <span class="material-symbols-outlined" style="font-size:1.1rem;" aria-hidden="true">${meta.icon}</span>
                            </div>
                            <div class="flex-1 min-w-0">
                                <h4 class="font-black text-sm text-[#102844]  uppercase leading-tight line-clamp-2">${loc.Title || 'Location'}</h4>
                                ${desc ? `<p class="text-[11px] text-slate-500  mt-0.5 truncate">${desc}</p>` : `<p class="text-[11px] text-slate-400 mt-0.5 truncate">${[loc.Address2, loc.City].filter(Boolean).join(' • ')}</p>`}
                            </div>
                        </div>`;
                        btn.addEventListener('click', () => activateLocation(btn.dataset.locId));
                        fragment.appendChild(btn);
                    });
                    locList.appendChild(fragment);
                    locList.scrollTop = 0;
                    attachScrollFade();
                }

                // Observe each list item inside the scroll container.
                // Items entering the inner bounds of #locList get .is-inview → fade in + neumorphic.
                // Items leaving get .is-inview removed → fade out + flat.
                let _fadeObserver = null;
                let _topEdgeHandler = null;
                function attachScrollFade() {
                    if (_fadeObserver) _fadeObserver.disconnect();
                    _fadeObserver = new IntersectionObserver(entries => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                entry.target.classList.add('is-inview');
                            } else {
                                entry.target.classList.remove('is-inview');
                            }
                        });
                    }, {
                        root: locList,
                        rootMargin: '-36px 0px -36px 0px',
                        threshold: 1.0
                    });
                    locList.querySelectorAll('.services-location-item').forEach(el => {
                        _fadeObserver.observe(el);
                    });

                    // Fast-fade the topmost item the moment it starts scrolling
                    // behind the top edge — quicker than the observer's rootMargin trigger.
                    locList.removeEventListener('scroll', _topEdgeHandler);
                    _topEdgeHandler = function () {
                        const containerRect = locList.getBoundingClientRect();
                        locList.querySelectorAll('.services-location-item').forEach(el => {
                            const elTop = el.getBoundingClientRect().top - containerRect.top;
                            if (elTop < 28 && el.classList.contains('is-inview')) {
                                // Override transition to fast exit, then restore
                                el.style.transition = 'opacity 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease';
                                el.classList.remove('is-inview');
                                setTimeout(() => { el.style.transition = ''; }, 180);
                            }
                        });
                    };
                    locList.addEventListener('scroll', _topEdgeHandler, { passive: true });
                }

                function renderMarkers(filtered) {
                    const ids = new Set(filtered.map(l => l.Id));
                    allMarkers.forEach(({ id, marker }) => {
                        if (ids.has(id))  { if (!servicesMap.hasLayer(marker)) marker.addTo(servicesMap); }
                        else              { if (servicesMap.hasLayer(marker))  servicesMap.removeLayer(marker); }
                    });
                }

                function applyFilters() {
                    const filtered = filteredLocations();
                    locCount.textContent = filtered.length + ' of ' + allLocations.length + ' locations';
                    renderList(filtered);
                    renderMarkers(filtered);
                }

                function activateLocation(id) {
                    if (activeLocId === id) {
                        // Already active, so deselect it
                        activeLocId = null;
                        const mo = allMarkers.find(m => m.id === id);
                        if (mo) {
                            mo.marker.closePopup();
                            if (preActivateCenter) {
                                servicesMap.flyTo(preActivateCenter, preActivateZoom, { duration: 0.7 });
                                preActivateCenter = null;
                                preActivateZoom = null;
                            } else {
                                servicesMap.flyTo([21.4389, -157.7576], 13, { duration: 0.7 });
                            }
                        }
                        locList.querySelectorAll('.services-location-item').forEach(btn => {
                            btn.classList.remove('is-active');
                        });
                        return;
                    }

                    // If jumping from no selection to a selection, save the current map state
                    if (activeLocId === null) {
                        preActivateCenter = servicesMap.getCenter();
                        preActivateZoom = servicesMap.getZoom();
                    }

                    activeLocId = id;
                    const mo = allMarkers.find(m => m.id === id);
                    if (mo) {
                        if (isMobileServices()) {
                            setServicesDrawer(true);
                        }
                        servicesMap.flyTo(mo.marker.getLatLng(), 16, { duration: 0.7 });
                        mo.marker.openPopup();
                    }
                    // Toggle active class in-place — no re-render so scroll position is preserved
                    locList.querySelectorAll('.services-location-item').forEach(btn => {
                        if (btn.dataset.locId === id) {
                            btn.classList.add('is-active');
                        } else {
                            btn.classList.remove('is-active');
                        }
                    });
                }

                function buildPopup(loc) {
                    const meta  = getSectionMeta(loc.SectionId);
                    const imgId = loc.Galleries && loc.Galleries[0] && loc.Galleries[0].MediaGalleryItems && loc.Galleries[0].MediaGalleryItems[0]
                                  ? loc.Galleries[0].MediaGalleryItems[0].MediaItemId : null;
                    const imgHtml = imgId
                        ? `<img src="https://hawaii.usmc-mccs.org/modules/media/?do=thumb&id=${imgId}" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:6px;margin-bottom:8px;" loading="lazy">`
                        : '';
                    const addr  = [loc.Address1, loc.Address2, loc.City, loc.State].filter(Boolean).join(', ');
                    const phone = loc.Phone ? `<div style="font-size:11px;color:#475569;margin-top:4px;">&#9990; ${loc.Phone}</div>` : '';
                    const txt   = loc.Description ? loc.Description.replace(/<[^>]+>/g, '').trim() : '';
                    const desc  = txt ? `<p style="font-size:11px;color:#475569;margin:6px 0 0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;">${txt}</p>` : '';
                    const pageUrl = loc.Website || `https://hawaii.usmc-mccs.org/${loc.SectionId || 'services'}`;
                    return `<div style="min-width:210px;max-width:240px;font-family:inherit;">
                        ${imgHtml}
                        <span style="background:${meta.color};border-radius:3px;padding:1px 6px;font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:0.1em;color:#fff;">${meta.label}</span>
                        <strong style="display:block;font-size:13px;font-weight:900;color:#0f2b4d;line-height:1.2;margin-top:4px;">${loc.Title || 'Location'}</strong>
                        ${addr ? `<div style="font-size:11px;color:#64748b;margin-top:2px;">${addr}</div>` : ''}
                        ${phone}${desc}
                        <a href="${pageUrl}" target="_blank" rel="noopener" style="display:inline-block;margin-top:8px;font-size:10px;font-weight:900;text-transform:uppercase;letter-spacing:0.08em;color:#1d4ed8;text-decoration:underline;">View details &#8594;</a>
                    </div>`;
                }

                // Curated primary filters — map feed SectionId values to these labels
                const PRIMARY_FILTERS = [
                    { filter: 'dining',             label: 'Dining'       },
                    { filter: 'recreation-fitness', label: 'Fitness'      },
                    { filter: 'lodging',            label: 'Lodging'      },
                    { filter: 'shopping',           label: 'Shopping'     },
                    { filter: 'child-youth',        label: 'Child & Youth'},
                ];

                function setActiveBtnStyle(btn) {
                    locFilters.querySelectorAll('.loc-filter-btn').forEach(b => {
                        b.style.background   = '';
                        b.style.color        = '';
                        b.style.borderColor  = '';
                        b.classList.remove('is-active-filter');
                    });
                    btn.classList.add('is-active-filter');
                }

                function buildCategoryFilters(sections) {
                    const sectionSet = new Set(sections);

                    // Determine which primaries actually have data
                    const primaryPresent = PRIMARY_FILTERS.filter(p => sectionSet.has(p.filter));

                    // Everything not in primary list goes into "More"
                    const moreSections = sections.filter(
                        s => !PRIMARY_FILTERS.some(p => p.filter === s)
                    );

                    // Build primary buttons
                    const allBtn = `<button class="loc-filter-btn text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full is-active-filter" data-filter="all">All</button>`;
                    const primaryBtns = primaryPresent.map(p =>
                        `<button class="loc-filter-btn text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full" data-filter="${p.filter}">${p.label}</button>`
                    ).join('');

                    // Build "More" dropdown if there are extra sections
                    let moreHtml = '';
                    if (moreSections.length) {
                        const moreItems = moreSections.map(sec => {
                            const meta = getSectionMeta(sec);
                            return `<button class="loc-filter-btn loc-more-item w-full text-left px-4 py-2 text-[11px] font-black uppercase tracking-wider" data-filter="${sec}">${meta.label}</button>`;
                        }).join('');
                        moreHtml = `<div class="relative" id="locMoreWrap">
                            <button id="locMoreBtn" type="button" class="loc-filter-btn text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1">
                                More <span class="material-symbols-outlined" style="font-size:0.85rem;line-height:1;">expand_more</span>
                            </button>
                            <div id="locMoreDropdown" class="absolute left-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-xl z-50 min-w-[160px] overflow-hidden hidden py-1">
                                ${moreItems}
                            </div>
                        </div>`;
                    }

                    locFilters.innerHTML = allBtn + primaryBtns + moreHtml;

                    // Wire up primary + all filter buttons
                    locFilters.querySelectorAll('.loc-filter-btn:not(.loc-more-item)').forEach(btn => {
                        if (btn.id === 'locMoreBtn') return;
                        btn.addEventListener('click', () => {
                            activeFilter = btn.dataset.filter;
                            setActiveBtnStyle(btn);
                            applyFilters();
                        });
                    });

                    // Wire More dropdown items
                    if (moreSections.length) {
                        const moreBtn      = document.getElementById('locMoreBtn');
                        const moreDropdown = document.getElementById('locMoreDropdown');

                        moreBtn.addEventListener('click', e => {
                            e.stopPropagation();
                            moreDropdown.classList.toggle('hidden');
                        });

                        document.addEventListener('click', () => moreDropdown.classList.add('hidden'));

                        moreDropdown.querySelectorAll('.loc-more-item').forEach(item => {
                            item.addEventListener('click', () => {
                                activeFilter = item.dataset.filter;
                                // Show the chosen label on the More button
                                moreBtn.childNodes[0].textContent = item.textContent.trim() + ' ';
                                setActiveBtnStyle(moreBtn);
                                moreDropdown.classList.add('hidden');
                                applyFilters();
                            });
                        });
                    }
                }

                // Fetch the live locations feed
                (async function () {
                    try {
                        const res  = await fetch('https://hawaii.usmc-mccs.org/data/hawaiilocationsfeed');
                        if (!res.ok) throw new Error('Feed error ' + res.status);
                        const data = await res.json();
                        allLocations = ((data.Items && data.Items.items) ? data.Items.items : [])
                            .filter(l => l.Latitude && l.Longitude);

                        // Build sorted unique section list for filters
                        const seenSec = new Set();
                        allLocations.forEach(l => { if (l.SectionId) seenSec.add(l.SectionId); });
                        buildCategoryFilters([...seenSec].sort());

                        // Place a marker for every valid location
                        allLocations.forEach(loc => {
                            const lat = parseFloat(loc.Latitude);
                            const lng = parseFloat(loc.Longitude);
                            if (isNaN(lat) || isNaN(lng)) return;
                            const meta   = getSectionMeta(loc.SectionId);
                            const marker = L.marker([lat, lng], {
                                icon: L.divIcon({
                                    className: '',
                                    iconSize:    [30, 30],
                                    iconAnchor:  [15, 15],
                                    popupAnchor: [0, -18],
                                    html: `<div class="mccs-map-marker" style="background:${meta.color};"><span class="material-symbols-outlined" aria-hidden="true" style="font-size:0.9rem;">${meta.icon}</span></div>`
                                })
                            }).addTo(servicesMap);
                            marker.bindPopup(buildPopup(loc), { maxWidth: 260 });
                            marker.on('click', () => { activateLocation(loc.Id); });
                            allMarkers.push({ id: loc.Id, marker });
                        });

                        applyFilters();

                        // Fit map to all visible markers
                        const visLatLngs = allMarkers.map(m => m.marker.getLatLng());
                        if (visLatLngs.length) servicesMap.fitBounds(L.latLngBounds(visLatLngs), { padding: [32, 32] });

                    } catch (e) {
                        locList.innerHTML = `<div class="py-6 text-center text-slate-400 text-sm">Unable to load locations.<br><a href="https://hawaii.usmc-mccs.org" class="underline hover:text-mccs-red" target="_blank">Browse online</a></div>`;
                        if (locCount) locCount.textContent = '';
                        console.warn('Locations feed error:', e);
                    }
                })();

                // Search input lives inside #locList — use event delegation on the container
                locList.addEventListener('input', e => {
                    if (e.target && e.target.id === 'locSearch') {
                        searchQuery = e.target.value.trim();
                        applyFilters();
                    }
                });

                // Instantly hide/show the sticky search wrapper on scroll
                // opacity only — height is preserved so the list doesn't jump
                locList.addEventListener('scroll', () => {
                    const wrap = document.getElementById('loc-search-wrap');
                    if (!wrap) return;
                    if (locList.scrollTop > 0) {
                        wrap.style.opacity       = '0';
                        wrap.style.pointerEvents = 'none';
                    } else {
                        wrap.style.opacity       = '';
                        wrap.style.pointerEvents = '';
                    }
                }, { passive: true });

                // Match aside list height to map column height
                function syncMapHeight() {
                    const mapCol   = document.getElementById('servicesMapCol');
                    const asideCol = document.getElementById('servicesAsideCol');
                    if (!mapCol || !asideCol) return;

                    if (isMobileServices()) {
                        asideCol.style.height = '';
                        const list = document.getElementById('locList');
                        if (list) list.style.maxHeight = ''; // Let CSS handle it
                        return;
                    }

                    const h = mapCol.offsetHeight;
                    if (h > 100) {
                        asideCol.style.height = h + 'px';
                        const list = document.getElementById('locList');
                        if (list) {
                            const fixedEls = asideCol.querySelectorAll('#locCategoryFilters, #locCount');
                            let used = 16;
                            fixedEls.forEach(el => { used += el.offsetHeight + 12; });
                            list.style.maxHeight = (h - used) + 'px';
                        }
                    }
                }

                if (servicesDrawerTab) {
                    servicesDrawerTab.addEventListener('click', () => {
                        const isOpen = servicesMapCol && servicesMapCol.classList.contains('is-open');
                        setServicesDrawer(!isOpen);
                    });
                }

                setTimeout(() => { servicesMap.invalidateSize(); syncMapHeight(); }, 250);
                ensureServicesDrawerMode();
                window.addEventListener('scroll', positionServicesMapTab, { passive: true });
                window.addEventListener('resize', () => {
                    ensureServicesDrawerMode();
                    syncMapHeight();
                    positionServicesMapTab();
                });
            }

        });

        // ================================================================
        // Services Directory Modal — section-grouped directory + search
        // ================================================================
        (function () {
            const BASE_URL = 'https://hawaii.usmc-mccs.org';

            // SectionId → display label + icon + accent color
            const CATEGORIES = {
                'services':             { label: 'On-Base Services',  icon: 'build_circle',    color: '#1e3a8a' },
                'dining':               { label: 'Dining',            icon: 'restaurant',      color: '#b91c1c' },
                'recreation-fitness':   { label: 'Fitness & Rec',     icon: 'fitness_center',  color: '#15803d' },
                'fitness':              { label: 'Fitness',           icon: 'fitness_center',  color: '#15803d' },
                'lodging':              { label: 'Lodging',           icon: 'hotel',           color: '#92400e' },
                'shopping':             { label: 'Shopping',          icon: 'shopping_bag',    color: '#6d28d9' },
                'child-youth':          { label: 'Child & Youth',     icon: 'child_care',      color: '#0891b2' },
                'health':               { label: 'Health',            icon: 'local_hospital',  color: '#dc2626' },
                'banking':              { label: 'Banking',           icon: 'account_balance', color: '#1e3a8a' },
                'automotive':           { label: 'Automotive',        icon: 'directions_car',  color: '#78350f' },
                'education':            { label: 'Education',         icon: 'school',          color: '#0369a1' },
                'entertainment':        { label: 'Entertainment',     icon: 'theater_comedy',  color: '#7c3aed' },
            };

            // Preferred order left-to-right in the tag rail
            const CAT_ORDER = [
                'services','dining','recreation-fitness','fitness','lodging',
                'shopping','child-youth','health','banking','automotive','education','entertainment'
            ];

            function getCat(sectionId) {
                return CATEGORIES[(sectionId||'').toLowerCase()] || { label: sectionId || 'Other', icon: 'location_on', color: '#475569' };
            }

            let dirLocations = [];
            let dirActiveSection = '__all__';
            let dirSearch = '';
            let dirLoaded = false;

            function sectionsInData() {
                const seen = new Map();
                dirLocations.forEach(l => {
                    const s = (l.SectionId || '').toLowerCase();
                    if (!s) return;
                    seen.set(s, (seen.get(s) || 0) + 1);
                });
                // Sort by CAT_ORDER, then alpha
                return [...seen.entries()].sort(([a], [b]) => {
                    const ai = CAT_ORDER.indexOf(a), bi = CAT_ORDER.indexOf(b);
                    if (ai !== -1 && bi !== -1) return ai - bi;
                    if (ai !== -1) return -1; if (bi !== -1) return 1;
                    return a.localeCompare(b);
                }).map(([id, count]) => ({ id, count }));
            }

            function filteredDirLocations() {
                return dirLocations.filter(loc => {
                    if (dirActiveSection !== '__all__') {
                        if ((loc.SectionId || '').toLowerCase() !== dirActiveSection) return false;
                    }
                    if (!dirSearch) return true;
                    const q = dirSearch.toLowerCase();
                    return (loc.Title || '').toLowerCase().includes(q)
                        || (loc.Address1 || '').toLowerCase().includes(q)
                        || (loc.Address2 || '').toLowerCase().includes(q)
                        || (loc.City || '').toLowerCase().includes(q)
                        || (loc.Phone || '').includes(q);
                });
            }

            function groupBySection(locs) {
                if (dirActiveSection !== '__all__') return { [dirActiveSection]: locs };
                const groups = {};
                locs.forEach(loc => {
                    const key = (loc.SectionId || 'other').toLowerCase();
                    (groups[key] = groups[key] || []).push(loc);
                });
                return groups;
            }

            function fmtPhone(raw) {
                const d = (raw || '').replace(/\D/g, '');
                return d.length === 10 ? `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}` : raw;
            }

            function renderDirList() {
                const filtered = filteredDirLocations();
                const countEl  = document.getElementById('dirCount');
                const listEl   = document.getElementById('dirList');
                if (!listEl) return;

                if (countEl) countEl.textContent = filtered.length + ' location' + (filtered.length !== 1 ? 's' : '');

                if (!filtered.length) {
                    listEl.innerHTML = '<div class="py-10 text-center text-sm" style="color:rgba(255,255,255,0.3)">No locations match.</div>';
                    return;
                }

                const groups   = groupBySection(filtered);
                const ordered  = Object.keys(groups).sort((a, b) => {
                    const ai = CAT_ORDER.indexOf(a), bi = CAT_ORDER.indexOf(b);
                    if (ai !== -1 && bi !== -1) return ai - bi;
                    if (ai !== -1) return -1; if (bi !== -1) return 1;
                    return a.localeCompare(b);
                });

                listEl.innerHTML = ordered.map(secId => {
                    const cat   = getCat(secId);
                    const locs  = groups[secId].sort((a,b) => (a.Title||'').localeCompare(b.Title||''));

                    const rows = locs.map((loc, i) => {
                        const addr    = [loc.Address1, loc.Address2, loc.City].filter(Boolean).join(' · ');
                        const digits  = (loc.Phone || '').replace(/\D/g,'');
                        const pageUrl = loc.Website || `${BASE_URL}/${loc.SectionId || 'services'}`;
                        const lat     = parseFloat(loc.Latitude);
                        const lng     = parseFloat(loc.Longitude);
                        const isTesla = /Tesla/i.test(navigator.userAgent);
                        const destText = encodeURIComponent([loc.Title, addr].filter(Boolean).join(', '));
                        // Tesla browser intercepts geo: URIs and sends them directly to Tesla Maps navigation
                        const mapsUrl = (!isNaN(lat) && !isNaN(lng))
                            ? isTesla
                                ? `geo:${lat},${lng}?q=${encodeURIComponent(loc.Title || addr)}`
                                : `https://www.google.com/maps/dir/?api=1&destination=${destText}`
                            : destText
                                ? `https://www.google.com/maps/dir/?api=1&destination=${destText}`
                                : '';
                        const rowBg   = i % 2 === 0 ? 'background:rgba(255,255,255,0.04);' : 'background:rgba(255,255,255,0.08);';
                        const iconBtn = (href, icon, label, title) =>
                            `<a href="${href}" target="_blank" rel="noopener" aria-label="${label}" title="${title}"
                               class="flex flex-col items-center gap-1.5 flex-1 transition-opacity active:opacity-60"
                               style="min-width:44px;">
                                <span class="flex items-center justify-center rounded-full" style="width:40px;height:40px;background:rgba(255,255,255,0.12);">
                                    <span class="material-symbols-outlined" style="font-size:1.2rem;font-variation-settings:'FILL' 1,'wght' 600,'GRAD' 0,'opsz' 24;color:rgba(255,255,255,0.90);">${icon}</span>
                                </span>
                                <span style="font-size:9px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;color:rgba(255,255,255,0.55);">${label}</span>
                            </a>`;

                        return `<div class="px-4 py-3" style="${rowBg}">
                            <p class="font-extrabold text-[13px] leading-snug mb-0.5" style="color:rgba(255,255,255,0.9);">${loc.Title || 'Location'}</p>
                            ${addr ? `<p class="text-[11px] mb-3" style="color:rgba(255,255,255,0.4);">${addr}</p>` : '<div class="mb-3"></div>'}
                            <div class="flex items-center justify-around">
                                ${digits ? iconBtn(`tel:+1${digits}`, 'call', 'Call', `Call ${fmtPhone(loc.Phone)}`) : ''}
                                ${mapsUrl ? iconBtn(mapsUrl, 'directions', 'Directions', 'Get directions') : ''}
                                ${mapsUrl ? iconBtn(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((loc.Title||'')+ ' ' + addr)}`, 'map', 'Map', 'View on map') : ''}
                                ${iconBtn(pageUrl, 'open_in_new', 'Website', 'Go to page')}
                            </div>
                        </div>`;
                    }).join('');

                    return `<div class="mt-4 overflow-hidden" style="border-top:1px solid rgba(255,255,255,0.08);">
                        <!-- Category header -->
                        <div class="flex items-center gap-3 px-4 py-2.5" style="background:${cat.color};">
                            <span class="material-symbols-outlined text-white" style="font-size:1rem;font-variation-settings:'FILL' 1,'wght' 700;" aria-hidden="true">${cat.icon}</span>
                            <span class="font-black text-[11px] uppercase tracking-[0.2em] text-white">${cat.label}</span>
                            <span class="ml-auto text-white/60 font-bold text-[11px]">${locs.length}</span>
                        </div>
                        <!-- Rows -->
                        <div>${rows}</div>
                    </div>`;
                }).join('');
            }

            function renderTagRail(sections) {
                const rail = document.getElementById('dirTagRail');
                if (!rail) return;

                const allBtn = rail.querySelector('[data-dir-tag="__all__"]');
                rail.innerHTML = '';
                if (allBtn) rail.appendChild(allBtn);

                sections.forEach(({ id, count }) => {
                    const cat = getCat(id);
                    const btn = document.createElement('button');
                    btn.className = 'dir-tag-btn flex-shrink-0 inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full transition-all';
                    btn.style.cssText = 'background:rgba(255,255,255,0.10);color:rgba(255,255,255,0.7);border:1px solid rgba(255,255,255,0.15);';
                    btn.dataset.dirTag = id;
                    btn.innerHTML = `<span class="material-symbols-outlined" style="font-size:0.8rem;font-variation-settings:'FILL' 1,'wght' 700;" aria-hidden="true">${cat.icon}</span>${cat.label} <span class="opacity-40">${count}</span>`;
                    rail.appendChild(btn);
                });

                rail.querySelectorAll('.dir-tag-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        dirActiveSection = btn.dataset.dirTag;
                        rail.querySelectorAll('.dir-tag-btn').forEach(b => {
                            b.style.background = ''; b.style.color = ''; b.style.borderColor = '';
                        });
                        btn.style.background  = 'rgba(255,255,255,0.9)';
                        btn.style.color       = '#1e3a8a';
                        btn.style.borderColor = 'rgba(255,255,255,0.9)';
                        renderDirList();
                    });
                });
            }

            async function loadDirectoryData() {
                if (dirLoaded) return;
                const listEl  = document.getElementById('dirList');
                const countEl = document.getElementById('dirCount');
                try {
                    const res  = await fetch('https://hawaii.usmc-mccs.org/data/hawaiilocationsfeed');
                    if (!res.ok) throw new Error('Feed ' + res.status);
                    const data = await res.json();
                    dirLocations = (data.Items && data.Items.items) ? data.Items.items : [];
                    dirLoaded = true;
                    renderTagRail(sectionsInData());
                    renderDirList();
                } catch (e) {
                    if (listEl)  listEl.innerHTML  = `<div class="py-10 text-center text-sm" style="color:rgba(255,255,255,0.3)">Unable to load directory. <a href="${BASE_URL}" class="underline" style="color:rgba(255,255,255,0.6);" target="_blank">Browse online</a>.</div>`;
                    if (countEl) countEl.textContent = '';
                }
            }

            // Open/close the directory drawer (replaces old full-screen modal)
            function openDirDrawer() {
                const drawer = document.getElementById('directoryDrawer');
                if (!drawer) return;
                // Show scrim
                const scrim = document.getElementById('drawerScrim');
                if (scrim) { scrim.style.background = 'rgba(0,0,0,0.55)'; scrim.style.pointerEvents = 'auto'; }
                // Hide events tab while directory is open
                const eventsDrawer = document.getElementById('eventsDrawer');
                if (eventsDrawer) {
                    const eventsTab = eventsDrawer.querySelector('button[onclick="toggleEventsDrawer()"]');
                    if (eventsTab) eventsTab.style.visibility = 'hidden';
                }
                // Reset state
                dirActiveSection = '__all__';
                dirSearch = '';
                const si = document.getElementById('dirSearch');
                if (si) si.value = '';
                const rail = document.getElementById('dirTagRail');
                if (rail) {
                    rail.querySelectorAll('.dir-tag-btn').forEach(b => {
                        b.style.background = ''; b.style.color = ''; b.style.borderColor = '';
                    });
                    const allBtn = rail.querySelector('[data-dir-tag="__all__"]');
                    if (allBtn) { allBtn.style.background='rgba(255,255,255,0.9)'; allBtn.style.color='#1e3a8a'; allBtn.style.borderColor='rgba(255,255,255,0.9)'; }
                }
                drawer.style.transform = 'translateX(0)';
                drawer.style.pointerEvents = '';
                const chevron = drawer.querySelector('.dir-tab-chevron');
                if (chevron) chevron.textContent = 'chevron_right';
                if (dirLoaded) renderDirList();
                else loadDirectoryData();
            }

            function closeDirDrawer() {
                const drawer = document.getElementById('directoryDrawer');
                if (!drawer) return;
                drawer.style.transform = 'translateX(300px)';
                drawer.style.pointerEvents = 'none';
                const chevron = drawer.querySelector('.dir-tab-chevron');
                if (chevron) chevron.textContent = 'chevron_left';
                // Hide scrim
                const scrim = document.getElementById('drawerScrim');
                if (scrim) { scrim.style.background = 'rgba(0,0,0,0)'; scrim.style.pointerEvents = 'none'; }
                // Restore events tab
                const eventsDrawer = document.getElementById('eventsDrawer');
                if (eventsDrawer) {
                    const eventsTab = eventsDrawer.querySelector('button[onclick="toggleEventsDrawer()"]');
                    if (eventsTab) eventsTab.style.visibility = '';
                }
            }

            window.toggleDirectoryDrawer = function () {
                const drawer = document.getElementById('directoryDrawer');
                if (!drawer) return;
                const isOpen = drawer.style.transform === 'translateX(0px)' || drawer.style.transform === 'translateX(0)';
                if (isOpen) { closeDirDrawer(); } else { openDirDrawer(); }
            };

            // Keep old name working (button in services section)
            window.openDirectoryModal  = openDirDrawer;
            window.closeDirectoryModal = closeDirDrawer;

            document.addEventListener('keydown', e => {
                if (e.key === 'Escape') closeDirDrawer();
            });

            document.addEventListener('DOMContentLoaded', () => {
                const searchEl = document.getElementById('dirSearch');
                if (searchEl) {
                    searchEl.addEventListener('input', e => {
                        dirSearch = e.target.value.trim();
                        renderDirList();
                    });
                }
            });
        })();

// Persona Selection Modal Logic — DISABLED
// document.addEventListener('DOMContentLoaded', () => { /* disabled */
if (false) document.addEventListener('DOMContentLoaded', () => {
    const personaLinks = document.querySelectorAll('.hero-vision-item');
    const modal = document.getElementById('personaModal');
    const backdrop = document.getElementById('personaModalBackdrop');
    const dialog = document.getElementById('personaModalDialog');
    const btnYes = document.getElementById('btnPersonaYes');
    const btnNo = document.getElementById('btnPersonaNo');
    const selectionDisplay = document.getElementById('personaSelectionDisplay');
    let pendingSelection = '';

    if (!modal) return;

    function openModal() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        // Trigger reflow to ensure transition works
        void modal.offsetWidth;
        
        backdrop.classList.remove('opacity-0');
        backdrop.classList.add('opacity-100');
        dialog.classList.remove('opacity-0', 'scale-95');
        dialog.classList.add('opacity-100', 'scale-100');
    }

    function closeModal() {
        backdrop.classList.remove('opacity-100');
        backdrop.classList.add('opacity-0');
        dialog.classList.remove('opacity-100', 'scale-100');
        dialog.classList.add('opacity-0', 'scale-95');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    }

    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/; SameSite=Lax";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    personaLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Allow default hash navigation to scroll down
            const targetId = link.getAttribute('href').replace('#', '');
            pendingSelection = targetId;

            const nameEl = link.querySelector('.type-kicker.text-gray-900');
            if (nameEl && selectionDisplay) {
                selectionDisplay.textContent = nameEl.textContent;
            }

            // Check if we've already asked
            const hasAsked = getCookie('mccsPersonaAsked');
            if (hasAsked !== 'true') {
                // Wait for smooth scroll to finish before showing modal
                setTimeout(() => {
                    openModal();
                }, 800);
            }
        });
    });

    btnYes.addEventListener('click', () => {
        setCookie('mccsPersonaAsked', 'true', 365);
        setCookie('mccsPersonaSelection', pendingSelection, 365);
        // Optionally update UI based on selection in a real app
        closeModal();
    });

    btnNo.addEventListener('click', () => {
        setCookie('mccsPersonaAsked', 'true', 365);
        closeModal();
    });

    backdrop.addEventListener('click', closeModal);
});

// Shared helper — hide/restore events drawer when a dropdown opens (mobile only)
function _hideEventsDrawer() {
    if (window.innerWidth >= 1024) return; // lg: desktop — leave it alone
    const drawer = document.getElementById('eventsDrawer');
    if (!drawer) return;
    // Always hide on mobile; remember whether it was already hidden
    drawer.dataset.hiddenByDropdown = drawer.classList.contains('hidden') ? 'was-hidden' : 'was-visible';
    drawer.classList.add('hidden');
}
function _restoreEventsDrawer() {
    const drawer = document.getElementById('eventsDrawer');
    if (!drawer || !drawer.dataset.hiddenByDropdown) return;
    if (drawer.dataset.hiddenByDropdown === 'was-visible') {
        drawer.classList.remove('hidden');
    }
    delete drawer.dataset.hiddenByDropdown;
}

// Quick Nav Custom Dropdown Logic — position:fixed to escape sticky nav stacking context
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('quickNavMobileBtn');
    const menu = document.getElementById('quickNavMobileMenu');
    const chevron = btn && btn.querySelector('.material-symbols-outlined');

    if (!btn || !menu) return;

    const MENU_WIDTH = 224; // w-56 = 14rem

    function isOpen() { return menu.classList.contains('menu-open'); }

    function openMenu() {
        const rect = btn.getBoundingClientRect();
        const menuH = menu.offsetHeight || Math.min(window.innerHeight * 0.5, 400);
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        const openBelow = spaceBelow >= menuH || spaceBelow >= spaceAbove;

        // Align right edge of menu to right edge of button, clamped to viewport
        const leftPos = Math.max(8, Math.min(rect.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - 8));
        menu.style.left = leftPos + 'px';
        menu.style.right = 'auto';

        if (openBelow) {
            menu.style.top = (rect.bottom + 6) + 'px';
            menu.style.bottom = 'auto';
            menu.classList.remove('menu-above');
            if (chevron) chevron.textContent = 'expand_more';
        } else {
            menu.style.top = 'auto';
            menu.style.bottom = (window.innerHeight - rect.top + 6) + 'px';
            menu.classList.add('menu-above');
            if (chevron) chevron.textContent = 'expand_less';
        }
        _hideEventsDrawer();
        menu.classList.add('menu-open');
    }

    function closeMenu() {
        menu.classList.remove('menu-open', 'menu-above');
        if (chevron) chevron.textContent = 'expand_more';
        _restoreEventsDrawer();
    }
    window._closeQuickNavMenu = closeMenu;

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!isOpen()) {
            if (window._closeIAmAMenu) window._closeIAmAMenu();
            openMenu();
        } else {
            closeMenu();
        }
    });

    document.addEventListener('click', (e) => {
        if (isOpen() && !menu.contains(e.target) && !btn.contains(e.target)) {
            closeMenu();
        }
    });

    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeMenu()));

    // Close menu on scroll (button is in sticky nav — closing is cleaner than repositioning)
    window.addEventListener('scroll', () => {
        if (isOpen()) closeMenu();
    }, { passive: true });
});

// Hero "I AM A..." Vision Menu — JS click-driven, fixed position, smart up/down with chevron
document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.querySelector('.hero-vision-menu');
    if (!wrapper) return;

    const btn = wrapper.querySelector('button');
    const popup = wrapper.querySelector('.hero-vision-menu-popup');
    const chevron = btn && btn.querySelector('.material-symbols-outlined');
    if (!btn || !popup) return;

    function computeDirection() {
        const rect = btn.getBoundingClientRect();
        const popupH = popup.offsetHeight || 220;
        const spaceAbove = rect.top - 10;
        const spaceBelow = window.innerHeight - rect.bottom - 10;
        return (spaceAbove >= popupH || spaceAbove > spaceBelow) ? 'above' : 'below';
    }

    function setChevron(dir) {
        if (chevron) chevron.textContent = dir === 'above' ? 'expand_less' : 'expand_more';
    }

    function openPopup() {
        const rect = btn.getBoundingClientRect();
        const popupW = Math.max(260, popup.offsetWidth || 260);
        const popupH = popup.offsetHeight || 220;
        const dir = computeDirection();

        // Horizontal: align left edge of popup to button, clamped to viewport
        const leftPos = Math.max(8, Math.min(rect.left, window.innerWidth - popupW - 8));
        popup.style.left = leftPos + 'px';
        popup.style.right = 'auto';

        if (dir === 'above') {
            popup.style.top = (rect.top - popupH - 10) + 'px';
            popup.style.bottom = 'auto';
            popup.classList.remove('popup-below');
        } else {
            popup.style.top = (rect.bottom + 10) + 'px';
            popup.style.bottom = 'auto';
            popup.classList.add('popup-below');
        }
        setChevron(dir);
        _hideEventsDrawer();
        wrapper.classList.add('hero-vision-menu--open');
    }

    function closePopup() {
        wrapper.classList.remove('hero-vision-menu--open');
        popup.classList.remove('popup-below');
        setChevron(computeDirection()); // reset to predicted direction
        _restoreEventsDrawer();
    }
    window._closeIAmAMenu = closePopup;

    // Use pointerdown to set a flag so the document click handler knows
    // whether it fired because of the button tap (and should NOT close).
    let _btnClick = false;
    btn.addEventListener('pointerdown', () => { _btnClick = true; });

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (wrapper.classList.contains('hero-vision-menu--open')) {
            closePopup();
        } else {
            if (window._closeQuickNavMenu) window._closeQuickNavMenu();
            openPopup();
        }
    });

    document.addEventListener('click', (e) => {
        if (_btnClick) { _btnClick = false; return; } // button handled it
        if (wrapper.classList.contains('hero-vision-menu--open') && !wrapper.contains(e.target)) {
            closePopup();
        }
    });

    popup.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closePopup()));

    // Close popup on scroll (prevents jank from repositioning every frame)
    window.addEventListener('scroll', () => {
        if (wrapper.classList.contains('hero-vision-menu--open')) closePopup();
    }, { passive: true });

    // Set initial chevron direction on load
    setChevron(computeDirection());
});

// Quick Nav Desktop Dropdown Logic (Bounds Hitting)
document.addEventListener('DOMContentLoaded', () => {
    const desktopDropdownBtn = document.querySelector('#quickNavDesktopDropdown button');
    const desktopDropdownMenu = document.getElementById('quickNavDesktopDropdownMenu');
    
    if(desktopDropdownBtn && desktopDropdownMenu) {
        desktopDropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if(desktopDropdownMenu.classList.contains('opacity-0')) {
                desktopDropdownMenu.classList.remove('opacity-0', 'pointer-events-none');
                desktopDropdownMenu.classList.add('opacity-100', 'pointer-events-auto');
            } else {
                desktopDropdownMenu.classList.add('opacity-0', 'pointer-events-none');
                desktopDropdownMenu.classList.remove('opacity-100', 'pointer-events-auto');
            }
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if(!desktopDropdownBtn.contains(e.target) && !desktopDropdownMenu.contains(e.target)) {
                desktopDropdownMenu.classList.add('opacity-0', 'pointer-events-none');
                desktopDropdownMenu.classList.remove('opacity-100', 'pointer-events-auto');
            }
        });

        // Close on link click
        desktopDropdownMenu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                desktopDropdownMenu.classList.add('opacity-0', 'pointer-events-none');
                desktopDropdownMenu.classList.remove('opacity-100', 'pointer-events-auto');
            });
        });
    }
});
