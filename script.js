/* =============================================
   SHREYA BIRTHDAY — SCRIPT.JS  v4
   ============================================= */

'use strict';

gsap.registerPlugin(ScrollTrigger);

/* ── CAPTIONS ─────────────────────────────── */
const CAPTIONS = [
    "The day you walked in, the world got a little more beautiful. 🌸",
    "Your smile is the reason I believe in magic. ✨",
    "In every universe, every lifetime — I'd find you. 🌌",
    "You make ordinary moments feel like poetry. 📖",
    "My favourite adventure is any one spent with you. 🤍",
    "Your laugh is the most beautiful sound I've ever heard. 🎶",
    "You are everything warm and wonderful in my world. 🌸",
    "Standing beside you is my favourite place to be. 💫",
    "Every memory with you feels like a dream I never want to wake from. 🌙",
    "You are the calm in every storm and the joy in every ordinary day. ☁️",
    "My heart has known you much longer than time can measure. ✨",
    "You are 19 years of wonder, grace, and endless light. 🕯️",
    "The way you love the world makes me love it too. 🌍",
    "Every chapter of my story is better because you're in it. 📚",
    "You are proof that some things are truly meant to be. 💫",
    "A year older, infinitely more magical — that's you. 🌷",
    "My universe begins where you stand. 🌌",
    "19 years and you've only just started changing the world. 🌟",
    "Happy Birthday, my gravity. I soar because of you. 🚀"
];

/* ── BUILD MASONRY GRID ─────────────────────── */
const grid = document.getElementById('masonryGrid');

for (let i = 1; i <= 19; i++) {
    const item = document.createElement('div');
    item.className = 'masonry-item';
    item.id = `mItem-${i}`;
    item.dataset.src = `images/${i}.jpg`;
    item.dataset.caption = CAPTIONS[i - 1];

    const img = document.createElement('img');
    img.src = `images/${i}.jpg`;
    img.alt = `Memory ${i}`;
    img.loading = 'lazy';
    img.decoding = 'async';

    const overlay = document.createElement('div');
    overlay.className = 'overlay';

    const overlayCaption = document.createElement('p');
    overlayCaption.className = 'overlay-caption';
    overlayCaption.textContent = CAPTIONS[i - 1];
    overlay.appendChild(overlayCaption);

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = `${i} / 19`;

    item.appendChild(img);
    item.appendChild(overlay);
    item.appendChild(badge);
    grid.appendChild(item);
}

/* ── STAR CANVAS ──────────────────────────────── */
(function () {
    const canvas = document.getElementById('starCanvas');
    const ctx = canvas.getContext('2d');
    let W, H, stars = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
        makeStars();
    }

    function makeStars() {
        stars = [];
        const n = Math.floor((W * H) / 3800);
        for (let i = 0; i < n; i++) {
            stars.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 1.2,
                a: Math.random(),
                da: (Math.random() * 0.003 + 0.001) * (Math.random() > 0.5 ? 1 : -1)
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const s of stars) {
            s.a += s.da;
            if (s.a > 1 || s.a < 0.08) s.da *= -1;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,240,255,${s.a.toFixed(3)})`;
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
})();

/* ── SCROLL PROGRESS BAR ──────────────────────── */
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docH > 0 ? (window.scrollY / docH) * 100 : 0).toFixed(2) + '%';
}, { passive: true });

/* ── HERO ENTRANCE ─────────────────────────────── */
gsap.fromTo('#heroInner',
    { opacity: 0, y: 45 },
    { opacity: 1, y: 0, duration: 2, ease: 'power3.out', delay: 0.25 }
);

/* ── GALLERY HEADING ───────────────────────────── */
gsap.fromTo('.gallery-heading',
    { opacity: 0, y: 30 },
    {
        opacity: 1, y: 0, duration: 1.4, ease: 'power3.out',
        scrollTrigger: {
            trigger: '.gallery-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    }
);

/* MASONRY — Scroll-triggered reveal
   Images are invisible on load.
   Each one scales + fades in as it enters the viewport.
   Scroll hint hides once the first batch appears. */
(function () {
    var items = document.querySelectorAll('.masonry-item');
    var hint = document.getElementById('galleryScrollHint');
    if (!items.length) return;

    // Ensure all start invisible (matches CSS initial state)
    gsap.set(items, { opacity: 0, scale: 0.88, transformOrigin: 'center bottom' });

    var hintHidden = false;

    ScrollTrigger.batch(items, {
        start: 'top 92%',
        interval: 0.08,
        batchSize: 4,
        onEnter: function (batch) {
            // Hide the scroll hint the first time images appear
            if (!hintHidden && hint) {
                hint.classList.add('hidden');
                hintHidden = true;
            }
            gsap.to(batch, {
                opacity: 1,
                scale: 1,
                duration: 0.65,
                ease: 'back.out(1.4)',
                stagger: 0.1,
                overwrite: true
            });
        }
    });
}());

/* ── SUBTLE PARALLAX on each masonry item ─────── */
document.querySelectorAll('.masonry-item').forEach((item, idx) => {
    const speed = 0.04 + (idx % 3) * 0.025;
    const dir = idx % 2 === 0 ? -1 : 1;
    gsap.to(item, {
        y: 40 * speed * dir * 60,
        ease: 'none',
        scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        }
    });
});

/* ── FINALE CINEMATIC ─────────────────────────── */
gsap.fromTo('#finaleInner',
    { opacity: 0, y: 55 },
    {
        opacity: 1, y: 0, duration: 2.4, ease: 'power4.out',
        scrollTrigger: {
            trigger: '#finale',
            start: 'top 78%',
            toggleActions: 'play none none none'
        }
    }
);

['.finale-eyebrow', '.finale-title', '.finale-rule', '.finale-sub', '.finale-sig']
    .forEach((sel, i) => {
        gsap.fromTo(sel,
            { opacity: 0, y: 28 },
            {
                opacity: 1, y: 0,
                duration: 1.3,
                ease: 'power3.out',
                delay: 0.3 + i * 0.3,
                scrollTrigger: {
                    trigger: '#finale',
                    start: 'top 78%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

/* ── MODAL ────────────────────────────────────── */
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalCap = document.getElementById('modalCaption');
const closeBtn = document.getElementById('modalClose');
const backdrop = document.getElementById('modalBackdrop');

function openModal(src, caption) {
    modalImg.src = src;
    modalCap.textContent = caption;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { modalImg.src = ''; }, 450);
}

closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

grid.addEventListener('click', e => {
    const item = e.target.closest('.masonry-item');
    if (!item) return;
    openModal(item.dataset.src, item.dataset.caption);
});

/* ── HERO MOUSE TILT ──────────────────────────── */
if (window.matchMedia('(hover: hover)').matches) {
    const heroInner = document.getElementById('heroInner');
    document.addEventListener('mousemove', e => {
        const dx = (e.clientX / window.innerWidth - 0.5) * 14;
        const dy = (e.clientY / window.innerHeight - 0.5) * 8;
        gsap.to(heroInner, {
            x: dx, y: dy,
            duration: 1.4,
            ease: 'power2.out',
            overwrite: 'auto'
        });
    });
}

/* ── MUSIC PLAYER ─────────────────────────────── */
(function () {
    const START_SEC = 0;     // Song always starts from 0:00

    const audio = document.getElementById('bgMusic');
    const player = document.getElementById('musicPlayer');
    const btn = document.getElementById('musicBtn');
    const icon = document.getElementById('musicIcon');
    const bars = document.getElementById('musicBars');
    const titleEl = document.getElementById('musicTitle');
    const seekInput = document.getElementById('mpSeek');
    const seekFill = document.getElementById('mpSeekFill');
    const currentEl = document.getElementById('mpCurrentTime');
    const durationEl = document.getElementById('mpDuration');
    const sliderWrap = document.querySelector('.mp-slider-wrap');

    if (!audio || !player || !btn) return;

    let playing = false;
    let dragging = false;

    audio.volume = 0.65;

    /* Format seconds → "m:ss" */
    function fmt(s) {
        s = Math.max(0, s || 0);
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return m + ':' + (sec < 10 ? '0' : '') + sec;
    }

    /* Update the custom seek bar + thumb position */
    function updateBar(pct) {
        const p = Math.max(0, Math.min(100, pct));
        if (seekFill) seekFill.style.width = p + '%';
        if (sliderWrap) sliderWrap.style.setProperty('--thumb-pos', p + '%');
    }

    /* Jump audio to 20s start */
    function jumpToStart() {
        if (audio.readyState >= 1) {
            audio.currentTime = START_SEC;
        }
    }

    /* Once metadata is available: configure slider range & show duration */
    audio.addEventListener('loadedmetadata', () => {
        if (seekInput) {
            seekInput.max = audio.duration;
            seekInput.value = START_SEC;
        }
        if (durationEl) durationEl.textContent = fmt(audio.duration);
        if (currentEl) currentEl.textContent = fmt(START_SEC);
        jumpToStart();
        if (audio.duration) updateBar((START_SEC / audio.duration) * 100);
    });

    /* Loop manually → restart from 20s each time */
    audio.addEventListener('ended', () => {
        jumpToStart();
        audio.play().catch(() => { });
    });

    /* If music.mp3 doesn't exist */
    audio.addEventListener('error', () => {
        if (titleEl) titleEl.textContent = 'Add music.mp3';
        icon.textContent = '🎵';
    }, { once: true });

    /* Slide the card in from bottom after 1.8s */
    setTimeout(() => player.classList.add('visible'), 1800);

    /* Toggle play/pause UI */
    function setPlaying(state) {
        playing = state;
        icon.textContent = state ? '⏸' : '▶';
        btn.classList.toggle('playing', state);
        bars.classList.toggle('playing', state);
    }

    /* Attempt playback */
    function startMusic() {
        autoStarted = true;   // ← lock out auto-start the moment we try to play
        // clean up any lingering auto-play listeners
        document.removeEventListener('click', attemptPlay);
        document.removeEventListener('touchstart', attemptPlay);
        audio.play()
            .then(() => setPlaying(true))
            .catch(err => {
                console.warn('Autoplay blocked:', err.message);
                setPlaying(false);
            });
    }

    /* Play / Pause button */
    btn.addEventListener('click', e => {
        e.stopPropagation();

        autoStarted = true;
        document.removeEventListener('click', attemptPlay);
        document.removeEventListener('touchstart', attemptPlay);

        if (!audio.paused) {
            audio.pause();
            setPlaying(false);
        } else {
            audio.play();
            setPlaying(true);
        }
    });

    /* Real-time slider + clock update as song plays */
    audio.addEventListener('timeupdate', () => {
        if (dragging || !audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        updateBar(pct);
        if (seekInput) seekInput.value = audio.currentTime;
        if (currentEl) currentEl.textContent = fmt(audio.currentTime);
    });

    /* Seek slider — drag to preview, release to jump */
    if (seekInput) {
        seekInput.addEventListener('input', () => {
            dragging = true;
            const pct = (+seekInput.value / +seekInput.max) * 100;
            updateBar(pct);
            if (currentEl) currentEl.textContent = fmt(+seekInput.value);
        });

        const doSeek = () => {
            audio.currentTime = parseFloat(seekInput.value);
            dragging = false;
        };

        seekInput.addEventListener('change', doSeek);
        seekInput.addEventListener('touchend', doSeek, { passive: true });
    }

    /* ── Auto-play strategy ─────────────────────────────────────────
       Music starts ONLY when the gallery section ("19 Memories · 19 Years")
       scrolls into view for the first time.
       If the browser blocks it (no user gesture yet), we register a
       one-shot click/touch listener that retries immediately.
    ─────────────────────────────────────────────────────────────── */
    let autoStarted = false;

    function attemptPlay() {
        if (playing) return;
        audio.play()
            .then(() => {
                autoStarted = true;
                setPlaying(true);
                // Clean up any lingering gesture fallback listeners
                document.removeEventListener('click', attemptPlay);
                document.removeEventListener('touchstart', attemptPlay);
            })
            .catch(() => {
                // Autoplay blocked — wait silently for the first user gesture
                document.addEventListener('click', attemptPlay, { passive: true, once: true });
                document.addEventListener('touchstart', attemptPlay, { passive: true, once: true });
            });
    }

    // Primary trigger: fire exactly once when gallery heading scrolls into view
    ScrollTrigger.create({
        trigger: '.gallery-section',
        start: 'top 80%',
        once: true,
        onEnter: () => {
            if (!autoStarted && !playing) attemptPlay();
        }
    });

    /* Keyboard shortcut: M key to toggle music */
    document.addEventListener('keydown', e => {
        if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey) {
            btn.click();
        }
    });

    /* ── DRAG TO REPOSITION ─────────────────────────────────────
       Drag the player card to any corner / position on screen.
       Only drags if you grab the card body (not buttons/inputs).
    ─────────────────────────────────────────────────────────── */
    let dragActive = false;
    let dragStartX, dragStartY, dragOrigLeft, dragOrigTop;

    function getPlayerRect() {
        return player.getBoundingClientRect();
    }

    function startDrag(clientX, clientY) {
        const rect = getPlayerRect();
        dragActive = true;
        dragStartX = clientX;
        dragStartY = clientY;
        dragOrigLeft = rect.left;
        dragOrigTop = rect.top;

        // Switch from right/bottom to left/top for free movement
        player.style.right = 'auto';
        player.style.bottom = 'auto';
        player.style.left = rect.left + 'px';
        player.style.top = rect.top + 'px';

        player.classList.add('dragging');
        player.classList.add('expanded');   // keep expanded while dragging
    }

    function moveDrag(clientX, clientY) {
        if (!dragActive) return;
        const dx = clientX - dragStartX;
        const dy = clientY - dragStartY;

        const newLeft = dragOrigLeft + dx;
        const newTop = dragOrigTop + dy;

        // Clamp inside viewport
        const pw = player.offsetWidth;
        const ph = player.offsetHeight;
        const maxX = window.innerWidth - pw - 6;
        const maxY = window.innerHeight - ph - 6;

        player.style.left = Math.max(6, Math.min(maxX, newLeft)) + 'px';
        player.style.top = Math.max(6, Math.min(maxY, newTop)) + 'px';
    }

    function endDrag() {
        if (!dragActive) return;
        dragActive = false;
        player.classList.remove('dragging');
    }

    // Mouse drag — only start if NOT clicking a button/input/slider
    player.addEventListener('mousedown', e => {
        if (e.target.closest('button, input')) return;
        startDrag(e.clientX, e.clientY);
        e.preventDefault();
    });
    document.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup', endDrag);

    // Touch drag
    player.addEventListener('touchstart', e => {
        if (e.target.closest('button, input')) return;
        const t = e.touches[0];
        startDrag(t.clientX, t.clientY);
    }, { passive: true });
    document.addEventListener('touchmove', e => {
        if (!dragActive) return;
        const t = e.touches[0];
        moveDrag(t.clientX, t.clientY);
    }, { passive: true });
    document.addEventListener('touchend', endDrag, { passive: true });
})();



/* ----------------------------------------------
   TIMELINE TEASE � Reveal button handler
---------------------------------------------- */
(function () {
    var btn = document.getElementById('tlRevealBtn');
    var tease = document.getElementById('tlTease');
    var reveal = document.getElementById('tlReveal');

    if (!btn || !tease || !reveal) return;

    btn.addEventListener('click', function () {
        // 1. Fade the button immediately
        btn.classList.add('fading');

        // 2. Fade entire tease section
        setTimeout(function () { tease.classList.add('fading-out'); }, 180);

        // 3. Show timeline + GSAP card animations
        setTimeout(function () {
            tease.style.display = 'none';
            reveal.classList.add('revealed');

            // Heading floats in
            gsap.fromTo('.tl-heading',
                { opacity: 0, y: 35 },
                { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.35 }
            );

            // Each card slides in from its side as it enters viewport
            document.querySelectorAll('.tl-card').forEach(function (card) {
                var item = card.closest('.tl-item');
                var side = item ? item.dataset.side : 'left';
                var fromX = side === 'left' ? -40 : 40;

                gsap.fromTo(card,
                    { opacity: 0, y: 30, x: fromX },
                    {
                        opacity: 1, y: 0, x: 0,
                        duration: 1.1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 86%',
                            toggleActions: 'play none none none'
                        }
                    }
                );

                // Dot glow pulse on enter
                var dot = item && item.querySelector('.tl-dot');
                if (dot) {
                    ScrollTrigger.create({
                        trigger: card,
                        start: 'top 84%',
                        onEnter: function () {
                            dot.style.boxShadow =
                                '0 0 0 6px rgba(242,107,157,0.22), 0 0 28px rgba(242,107,157,0.5)';
                        }
                    });
                }
            });

            ScrollTrigger.refresh();
        }, 1050);
    });
}());

