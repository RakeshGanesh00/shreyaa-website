/* =============================================
   SHREYA 19TH BIRTHDAY — LOVE SITE script.js
   Cinematic · Emotional · Romantic
   ============================================= */
'use strict';

gsap.registerPlugin(ScrollTrigger);


/* ══════════════════════════════════════════════
   TEASE REVEAL — Button click handler
══════════════════════════════════════════════ */
(function () {
    const revealBtn = document.getElementById('revealBtn');
    const teaseGate = document.getElementById('teaseGate');
    const loveReveal = document.getElementById('loveReveal');

    if (!revealBtn || !teaseGate || !loveReveal) return;

    revealBtn.addEventListener('click', function () {
        // 1. Fade the button itself out immediately
        revealBtn.classList.add('fading');

        // Start music if not playing
        const musicBtn = document.getElementById('musicBtn');
        if (musicBtn && !musicBtn.classList.contains('playing')) {
            musicBtn.click();
        }

        // 2. Fade the entire tease section out (slight delay so button exits first)
        setTimeout(() => {
            teaseGate.classList.add('fading-out');
        }, 200);

        // 3. Reveal journey + finale after tease has faded
        setTimeout(() => {
            teaseGate.style.display = 'none';
            loveReveal.classList.add('revealed');

            // Refresh ScrollTrigger so all scroll animations
            // recalculate positions now that content is visible
            ScrollTrigger.refresh();
        }, 1100);
    });
})();



/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */

// All 19 files in unlimited-love folder (sorted as listed)
const MEDIA = [
    { file: 'horizontal.MOV', type: 'video', orientation: 'landscape', poster: 'unlimited-love/thumb-video-1.jpg' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.01 AM (1).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.01 AM.jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.02 AM (1).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.02 AM (2).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.03 AM (1).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.03 AM (2).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.03 AM.jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.04 AM (1).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.04 AM (2).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.04 AM.jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.06 AM (1).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.06 AM (2).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.07 AM (1).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.07 AM (2).jpeg', type: 'image' },
    { file: 'WhatsApp Image 2026-02-21 at 11.10.07 AM.jpeg', type: 'image' },
    { file: 'horizontal.mp4', type: 'video', orientation: 'landscape', poster: 'unlimited-love/thumb-video-2.jpg' },
    { file: 'virtical.mp4', type: 'video', orientation: 'portrait', poster: 'unlimited-love/thumb-video-3.jpg' },
    { file: 'photo_2025-01-12_14-37-42.jpg', type: 'image' },
];

const CAPTIONS = [
    "The moment I knew you were everything.",
    "Your smile is my favourite sight in the world.",
    "In this frame lives a thousand unsaid 'I love you's.",
    "I'd pause time just to stay here a little longer.",
    "Every ordinary moment with you becomes extraordinary.",
    "You are the warmth behind every good memory I have.",
    "If hearts could speak, mine would only say your name.",
    "My favourite chapter — the one where you're always there.",
    "You carry magic everywhere you go. Even in photographs.",
    "This is my world — and you are at its centre.",
    "The kind of beauty that no camera can fully capture.",
    "I fall for you a little more in every memory.",
    "You changed the way I see the world. Entirely.",
    "Wherever you are feels like the safest place on earth.",
    "A thousand lifetimes would never be enough with you.",
    "The stillness in this photo feels like peace itself.",
    "A moment worth a thousand words — and none of them enough.",
    "Time slows down when I'm watching you smile.",
    "And in every story I'd tell, it's always you.",
];

// Emotional quotes injected between memories
const QUOTES = [
    { after: 3, text: "You changed my world." },
    { after: 7, text: "You are my <em>safest place.</em>" },
    { after: 11, text: "With you, even silence feels beautiful." },
    { after: 15, text: "Every day with you is a gift I didn't deserve but I'm so grateful for." },
];


/* ══════════════════════════════════════════════
   PARTICLE CANVAS
══════════════════════════════════════════════ */
(function () {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
        makeParticles();
    }

    function makeParticles() {
        particles = [];
        const n = Math.floor((W * H) / 4200);
        for (let i = 0; i < n; i++) {
            particles.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 1.4 + 0.3,
                a: Math.random() * 0.7 + 0.1,
                da: (Math.random() * 0.004 + 0.001) * (Math.random() > 0.5 ? 1 : -1),
                vy: -(Math.random() * 0.15 + 0.03),
                vx: (Math.random() - 0.5) * 0.08,
                hue: Math.random() > 0.7 ? '246,209,106' : '242,107,157',
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const p of particles) {
            p.a += p.da;
            if (p.a > 0.8 || p.a < 0.08) p.da *= -1;
            p.x += p.vx; p.y += p.vy;
            if (p.y < -4) p.y = H + 4;
            if (p.x < -4) p.x = W + 4;
            if (p.x > W + 4) p.x = -4;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.hue},${p.a.toFixed(2)})`;
            ctx.fill();
        }
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
})();


/* ══════════════════════════════════════════════
   PROGRESS BAR
══════════════════════════════════════════════ */
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0).toFixed(2) + '%';
}, { passive: true });



/* ══════════════════════════════════════════════
   BUILD GALLERY ROWS  (infinite marquee)
══════════════════════════════════════════════ */
const track = document.getElementById('memoryTrack');

const ROW_SIZE = 5;
const mediaRows = [];
for (let i = 0; i < MEDIA.length; i += ROW_SIZE) {
    mediaRows.push(MEDIA.slice(i, i + ROW_SIZE));
}

// Emotion quotes keyed by row index (0-based)
const QUOTE_BY_ROW = {};
QUOTES.forEach(q => {
    const rowIdx = Math.floor(q.after / ROW_SIZE);
    QUOTE_BY_ROW[rowIdx] = q;
});

mediaRows.forEach((rowMedia, rowIdx) => {
    const baseIdx = rowIdx * ROW_SIZE;
    const isRTL = rowIdx % 2 !== 0;

    // Inject emotion card BEFORE this row (except first)
    if (rowIdx > 0 && QUOTE_BY_ROW[rowIdx]) {
        const ec = document.createElement('div');
        ec.className = 'emotion-card';
        const et = document.createElement('p');
        et.className = 'emotion-text';
        et.innerHTML = '"' + QUOTE_BY_ROW[rowIdx].text + '"';
        ec.appendChild(et);
        track.appendChild(ec);
    }

    const rowWrap = document.createElement('div');
    rowWrap.className = 'gallery-row-wrap';

    const row = document.createElement('div');
    row.className = 'gallery-row ' + (isRTL ? 'row-rtl' : 'row-ltr');

    // Build 2 identical sets for seamless infinite loop
    for (let pass = 0; pass < 2; pass++) {
        rowMedia.forEach((m, localIdx) => {
            const idx = baseIdx + localIdx;
            const src = 'unlimited-love/' + encodeURIComponent(m.file);

            const card = document.createElement('div');
            card.className = 'gallery-card' + (m.orientation ? ' card-' + m.orientation : '');
            card.dataset.src = src;
            card.dataset.type = m.type;
            card.dataset.caption = CAPTIONS[idx] || '';

            const imgWrap = document.createElement('div');
            imgWrap.className = 'gallery-img-wrap';

            if (m.type === 'image') {
                const img = document.createElement('img');
                img.src = src;
                img.alt = 'Memory ' + (idx + 1);
                img.loading = 'lazy';
                img.decoding = 'async';
                imgWrap.appendChild(img);
            } else {
                const vid = document.createElement('video');
                vid.src = src;
                if (m.poster) vid.poster = m.poster;
                vid.muted = true; vid.loop = true; vid.playsInline = true;
                vid.preload = 'metadata';
                card.addEventListener('mouseenter', () => vid.play().catch(() => { }));
                card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
                card.addEventListener('touchstart', () => {
                    vid.paused ? vid.play().catch(() => { }) : vid.pause();
                }, { passive: true });
                imgWrap.appendChild(vid);
            }

            // Caption overlay
            const cap = document.createElement('div');
            cap.className = 'gallery-caption';
            cap.textContent = CAPTIONS[idx] || '';

            // Number badge
            const badge = document.createElement('span');
            badge.className = 'gallery-badge';
            badge.textContent = (idx + 1) + ' / ' + MEDIA.length;

            card.appendChild(imgWrap);
            card.appendChild(cap);
            card.appendChild(badge);

            if (m.type === 'video') {
                const vidIcon = document.createElement('span');
                vidIcon.className = 'gallery-vid-icon';
                vidIcon.textContent = '🎬';
                card.appendChild(vidIcon);
            }

            row.appendChild(card);
        });
    }

    rowWrap.appendChild(row);
    track.appendChild(rowWrap);

    // Pause scrolling on hover for that row
    rowWrap.addEventListener('mouseenter', () => { row.style.animationPlayState = 'paused'; });
    rowWrap.addEventListener('mouseleave', () => { row.style.animationPlayState = 'running'; });
});


/* ══════════════════════════════════════════════
   HERO ANIMATIONS
══════════════════════════════════════════════ */
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
heroTl
    .to('#hDate', { opacity: 1, y: 0, duration: 1.4 }, 0.4)
    .to('#hTitle', { opacity: 1, y: 0, duration: 2, ease: 'power4.out' }, 0.9)
    .to('#hSub', { opacity: 1, y: 0, duration: 1.6 }, 1.5)
    .to('#hDiv', { opacity: 0.6, duration: 1.2 }, 2.1)
    .to('#hHint', { opacity: 1, y: 0, duration: 1.2 }, 2.5);

gsap.set(['#hDate', '#hTitle', '#hSub', '#hDiv', '#hHint'], { y: 30 });


/* ══════════════════════════════════════════════
   JOURNEY ANIMATIONS
══════════════════════════════════════════════ */

// Gallery intro heading
gsap.fromTo('.journey-intro .journey-eyebrow',
    { opacity: 0, y: 20 },
    {
        opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.journey-intro', start: 'top 78%' }
    }
);
gsap.fromTo('.journey-heading',
    { opacity: 0, y: 35 },
    {
        opacity: 1, y: 0, duration: 1.6, ease: 'power3.out',
        scrollTrigger: { trigger: '.journey-intro', start: 'top 74%' }
    }
);

/* ══════════════════════════════════════════════
   JOURNEY ANIMATIONS  (scroll-trigger for emotion cards only)
══════════════════════════════════════════════ */

// Animate emotion cards as they enter viewport
document.querySelectorAll('.emotion-text').forEach(el => {
    gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
            opacity: 1, y: 0, duration: 1.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 78%' }
        }
    );
});

// Animate gallery row wraps fading in as they enter viewport
document.querySelectorAll('.gallery-row-wrap').forEach((wrap, i) => {
    gsap.fromTo(wrap,
        { opacity: 0, y: 30 },
        {
            opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: wrap, start: 'top 90%' },
            delay: i * 0.05
        }
    );
});



/* ══════════════════════════════════════════════
   FINALE ANIMATIONS
══════════════════════════════════════════════ */
const finaleTl = gsap.timeline({
    scrollTrigger: { trigger: '#finale', start: 'top 72%' }
});
finaleTl
    .to('#fEye', { opacity: 0.65, y: 0, duration: 1.2, ease: 'power3.out' }, 0)
    .to('#fHeart', { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }, 0.4)
    .to('#fTitle', { opacity: 1, y: 0, duration: 2, ease: 'power4.out' }, 0.8)
    .to('#fRule', { opacity: 0.6, duration: 1 }, 1.6)
    .to('#fV1', { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }, 2.0)
    .to('#fV2', { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }, 2.5)
    .to('#fSig', { opacity: 0.5, y: 0, duration: 1.2, ease: 'power3.out' }, 3.1);

gsap.set(['#fEye', '#fHeart', '#fTitle', '#fRule', '#fV1', '#fV2', '#fSig'], { y: 28 });


/* ══════════════════════════════════════════════
   FALLING ROSE PETALS
══════════════════════════════════════════════ */
(function () {
    const container = document.getElementById('petals');
    const PETALS = ['🌸', '🌺', '❤️', '🌹', '✨'];
    const COUNT = window.innerWidth < 600 ? 12 : 22;

    for (let i = 0; i < COUNT; i++) {
        const p = document.createElement('span');
        p.className = 'petal';
        p.textContent = PETALS[Math.floor(Math.random() * PETALS.length)];
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 10 + 8) + 's';
        p.style.animationDelay = (Math.random() * 12) + 's';
        p.style.fontSize = (Math.random() * 0.8 + 0.6) + 'rem';
        container.appendChild(p);
    }

    // Only start petal animation when finale is in view
    ScrollTrigger.create({
        trigger: '#finale',
        start: 'top 80%',
        onEnter: () => {
            container.querySelectorAll('.petal').forEach(p => {
                p.style.animationPlayState = 'running';
            });
        },
        onLeave: () => {
            container.querySelectorAll('.petal').forEach(p => {
                p.style.animationPlayState = 'paused';
            });
        },
        onEnterBack: () => {
            container.querySelectorAll('.petal').forEach(p => {
                p.style.animationPlayState = 'running';
            });
        },
    });
    // Start paused
    document.querySelectorAll('.petal').forEach(p => {
        p.style.animationPlayState = 'paused';
    });
})();


/* ══════════════════════════════════════════════
   MODAL
══════════════════════════════════════════════ */
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalVideo = document.getElementById('modalVideo');
const modalCap = document.getElementById('modalCaption');
const closeBtn = document.getElementById('modalClose');
const backdrop = document.getElementById('modalBackdrop');

function openModal(src, type, caption) {
    modalImg.style.display = 'none';
    modalVideo.classList.remove('active');
    modalVideo.pause && modalVideo.pause();
    modalVideo.src = '';

    if (type === 'image') {
        modalImg.src = src;
        modalImg.style.display = 'block';
    } else {
        modalVideo.src = src;
        modalVideo.classList.add('active');
        modalVideo.muted = false;
        modalVideo.loop = true;
        modalVideo.play().catch(() => { });
    }

    modalCap.textContent = caption;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
        modalImg.src = '';
        modalImg.style.display = 'none';
        modalVideo.pause && modalVideo.pause();
        modalVideo.src = '';
        modalVideo.classList.remove('active');
    }, 420);
}

closeBtn.addEventListener('click', closeModal);
backdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Click any gallery card to open modal
track.addEventListener('click', e => {
    const wrap = e.target.closest('.gallery-card');
    if (!wrap) return;
    openModal(
        decodeURIComponent(wrap.dataset.src),
        wrap.dataset.type,
        wrap.dataset.caption
    );
});


/* ══════════════════════════════════════════════
   MUSIC PLAYER
══════════════════════════════════════════════ */
(function () {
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
    let autoStarted = false;

    audio.volume = 0.55;

    // Format seconds → m:ss
    function fmt(s) {
        s = Math.max(0, s || 0);
        return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    }

    // Update seek bar + thumb CSS variable
    function updateBar(pct) {
        const p = Math.max(0, Math.min(100, pct));
        if (seekFill) seekFill.style.width = p + '%';
        if (sliderWrap) sliderWrap.style.setProperty('--thumb-pos', p + '%');
    }

    function setPlaying(state) {
        playing = state;
        icon.textContent = state ? '⏸' : '▶';
        btn.classList.toggle('playing', state);
        bars.classList.toggle('playing', state);
    }

    function startMusic() {
        autoStarted = true;
        cleanAutoListeners();
        audio.play()
            .then(() => {
                setPlaying(true);
                // Gentle fade in
                audio.volume = 0;
                gsap.to(audio, { volume: 0.55, duration: 2.5, ease: 'power2.out' });
            })
            .catch(err => {
                console.warn('Autoplay blocked:', err.message);
                setPlaying(false);
            });
    }

    function cleanAutoListeners() {
        document.removeEventListener('click', tryAutoPlay);
        document.removeEventListener('touchstart', tryAutoPlay);
        window.removeEventListener('scroll', tryAutoPlay);
    }

    function tryAutoPlay() {
        if (autoStarted || playing) return;
        startMusic();
    }

    // Setup
    audio.addEventListener('loadedmetadata', () => {
        if (seekInput) { seekInput.max = audio.duration; seekInput.value = 0; }
        if (durationEl) durationEl.textContent = fmt(audio.duration);
    });

    audio.addEventListener('timeupdate', () => {
        if (dragging || !audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        updateBar(pct);
        if (seekInput) seekInput.value = audio.currentTime;
        if (currentEl) currentEl.textContent = fmt(audio.currentTime);
    });

    audio.addEventListener('error', () => {
        if (titleEl) titleEl.textContent = 'Add music.mp3';
        icon.textContent = '🎵';
    }, { once: true });

    // Seek slider
    seekInput.addEventListener('input', () => {
        dragging = true;
        const pct = (+seekInput.value / +seekInput.max) * 100;
        updateBar(pct);
        if (currentEl) currentEl.textContent = fmt(+seekInput.value);
    });
    const doSeek = () => { audio.currentTime = parseFloat(seekInput.value); dragging = false; };
    seekInput.addEventListener('change', doSeek);
    seekInput.addEventListener('touchend', doSeek, { passive: true });

    // Manual play/pause
    btn.addEventListener('click', e => {
        e.stopPropagation();
        autoStarted = true;
        cleanAutoListeners();
        if (playing) {
            gsap.to(audio, {
                volume: 0, duration: 1.2, ease: 'power2.in',
                onComplete: () => { audio.pause(); setPlaying(false); audio.volume = 0.55; }
            });
        } else {
            startMusic();
        }
    });

    // Auto-start is now disabled for scroll/global interaction.
    // The music will strictly be started by the Open Our Memories button.

    // Boost music a bit when finale is reached
    ScrollTrigger.create({
        trigger: '#finale',
        start: 'top 70%',
        onEnter: () => {
            if (!audio.paused) gsap.to(audio, { volume: 0.80, duration: 3, ease: 'power2.out' });
        },
        onLeaveBack: () => {
            if (!audio.paused) gsap.to(audio, { volume: 0.55, duration: 2 });
        }
    });

    // Player entrance
    setTimeout(() => {
        player.classList.add('visible');
    }, 1600);

    /* ── DRAG TO REPOSITION ─────────────────────── */
    let dragActive = false, dragStartX, dragStartY, dragOrigLeft, dragOrigTop;

    function startDrag(cx, cy) {
        const rect = player.getBoundingClientRect();
        dragActive = true;
        dragStartX = cx; dragStartY = cy;
        dragOrigLeft = rect.left; dragOrigTop = rect.top;
        player.style.right = 'auto'; player.style.bottom = 'auto';
        player.style.left = rect.left + 'px'; player.style.top = rect.top + 'px';
        player.classList.add('dragging', 'expanded');
    }
    function moveDrag(cx, cy) {
        if (!dragActive) return;
        const newLeft = dragOrigLeft + (cx - dragStartX);
        const newTop = dragOrigTop + (cy - dragStartY);
        const maxX = window.innerWidth - player.offsetWidth - 6;
        const maxY = window.innerHeight - player.offsetHeight - 6;
        player.style.left = Math.max(6, Math.min(maxX, newLeft)) + 'px';
        player.style.top = Math.max(6, Math.min(maxY, newTop)) + 'px';
    }
    function endDrag() {
        if (!dragActive) return;
        dragActive = false;
        player.classList.remove('dragging');
    }

    player.addEventListener('mousedown', e => {
        if (e.target.closest('button, input')) return;
        startDrag(e.clientX, e.clientY); e.preventDefault();
    });
    document.addEventListener('mousemove', e => moveDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup', endDrag);
    player.addEventListener('touchstart', e => {
        if (e.target.closest('button, input')) return;
        startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchmove', e => {
        if (!dragActive) return;
        moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchend', endDrag, { passive: true });

    // Keyboard shortcut
    document.addEventListener('keydown', e => {
        if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey) btn.click();
    });
})();




/* ══════════════════════════════════════════════
   EMOTION CARD — "You are my safest place."
   Inject heart button into that specific card
══════════════════════════════════════════════ */
(function injectHeartBtn() {
    // Wait for the emotion cards to be rendered into the DOM
    var check = setInterval(function () {
        var cards = document.querySelectorAll('.emotion-text');
        cards.forEach(function (el) {
            if (el.dataset.heartInjected) return;
            if (el.textContent.indexOf('safest place') !== -1) {
                el.dataset.heartInjected = 'true';
                // Create the button below the quote text
                var btn = document.createElement('button');
                btn.className = 'ec-heart-btn';
                btn.id = 'hlBtn';
                btn.setAttribute('aria-label', 'Come Close To My Heart');
                btn.innerHTML =
                    '<span class="ec-heart-icon">\uD83D\uDC93</span>' +
                    '<span class="ec-heart-text">Come Close To My Heart</span>' +
                    '<span class="ec-heart-ring"></span>';
                el.parentNode.appendChild(btn);
                clearInterval(check);
                initHeartExperience();
            }
        });
    }, 300);
}());


/* ══════════════════════════════════════════════
   HEART EXPERIENCE  (independent of timeline)
   Click open → press+hold → beats forever
   Tap again → stops + overlay fades out
══════════════════════════════════════════════ */
function initHeartExperience() {
    // Build overlay DOM dynamically
    var overlay = document.createElement('div');
    overlay.id = 'heartOverlay';
    overlay.className = 'heart-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = [
        '<div class="heart-overlay-veil" id="heartVeil"></div>',
        '<div class="heart-overlay-content" id="heartContent">',
        '  <div class="heart-svg-wrap" id="heartSvgWrap">',
        '    <img id="heartSvg" class="heart-img" src="../images/heart.png" alt="Heart" draggable="false" />',
        '  </div>',
        '  <p class="heart-prompt" id="heartPrompt">Place your finger on my heart\u2026</p>',
        '  <p class="heart-hint" id="heartHint">press &amp; hold to feel it beat</p>',
        '</div>'
    ].join('');
    document.body.appendChild(overlay);

    var hlBtn = document.getElementById('hlBtn');
    var heartSvg = document.getElementById('heartSvg');
    var heartWrap = document.getElementById('heartSvgWrap');
    var promptEl = document.getElementById('heartPrompt');
    var hintEl = document.getElementById('heartHint');
    var veil = document.getElementById('heartVeil');
    var bgAudio = document.getElementById('bgMusic');

    var beating = false;
    var holdTimer = null;
    var vibTimer = null;
    var hbTimer = null;
    var HOLD_MS = 600;   // how long to hold before beat starts

    /* ── Web Audio Synth ─────────────────────── */
    var _hbCtx = null, _hbInterval = null;
    function _ctx() {
        if (!_hbCtx || _hbCtx.state === 'closed')
            _hbCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (_hbCtx.state === 'suspended') _hbCtx.resume();
        return _hbCtx;
    }
    function _thump(ctx, d, f, g, dur) {
        var t = ctx.currentTime + d, o = ctx.createOscillator(),
            e = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.35, t + dur);
        e.gain.setValueAtTime(0, t);
        e.gain.linearRampToValueAtTime(g, t + 0.008);
        e.gain.exponentialRampToValueAtTime(0.001, t + dur);
        lp.type = 'lowpass'; lp.frequency.value = 280; lp.Q.value = 3.5;
        o.connect(lp); lp.connect(e); e.connect(ctx.destination);
        o.start(t); o.stop(t + dur + 0.01);
    }
    function _lubDub() {
        var c = _ctx();
        _thump(c, 0.00, 75, 0.55, 0.13); _thump(c, 0.00, 50, 0.38, 0.15);
        _thump(c, 0.17, 110, 0.40, 0.09); _thump(c, 0.17, 80, 0.28, 0.10);
    }
    function startAudio() { _lubDub(); _hbInterval = setInterval(_lubDub, 880); }
    function stopAudio() { clearInterval(_hbInterval); _hbInterval = null; }

    /* --- Start beating --- */
    function startBeat() {
        if (beating) return;
        beating = true;
        heartSvg.classList.add('beating');
        promptEl.textContent = 'Tap again to let it rest\u2026';
        hintEl.style.opacity = '0';
        // Audio only (no vibrate here — vibrate is tied to physical hold)
        startAudio();
        // Music volume up
        if (bgAudio && !bgAudio.paused)
            gsap.to(bgAudio, { volume: 0.85, duration: 1.8, ease: 'power2.out' });
    }

    function vibrateLoop() { navigator.vibrate([80, 120, 80]); }

    /* --- Stop beating --- */
    function stopBeat() {
        if (!beating) return;
        beating = false;
        heartSvg.classList.remove('beating');
        if (navigator.vibrate) navigator.vibrate(0);
        stopAudio();
        if (bgAudio && !bgAudio.paused)
            gsap.to(bgAudio, { volume: 0.55, duration: 1.5 });

        // Fade overlay out after brief pause
        setTimeout(function () {
            overlay.style.transition = 'opacity 0.9s ease';
            overlay.style.opacity = '0';
            setTimeout(function () {
                overlay.classList.remove('active');
                overlay.setAttribute('aria-hidden', 'true');
                overlay.style.opacity = '';
                overlay.style.transition = '';
                promptEl.textContent = 'Place your finger on my heart\u2026';
                hintEl.style.opacity = '1';
            }, 950);
        }, 300);
    }

    /* --- Open overlay --- */
    if (hlBtn) {
        hlBtn.addEventListener('click', function () {
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            beating = false;
            heartSvg.classList.remove('beating');
            promptEl.textContent = 'Place your finger on my heart\u2026';
            hintEl.style.opacity = '1';
        });
    }

    /* --- Press & Hold on heart (vibrate ONLY while finger is down) --- */
    function onPressStart() {
        if (beating) { stopBeat(); return; }   // tap again = stop
        // Start vibrating immediately on touch/press
        if (navigator.vibrate) {
            vibrateLoop();
            vibTimer = setInterval(vibrateLoop, 880);
        }
        holdTimer = setTimeout(startBeat, HOLD_MS);
    }
    function onPressEnd() {
        clearTimeout(holdTimer);
        // Stop vibration the moment finger lifts
        clearInterval(vibTimer); vibTimer = null;
        if (navigator.vibrate) navigator.vibrate(0);
    }
    heartWrap.addEventListener('mousedown', onPressStart);
    heartWrap.addEventListener('touchstart', onPressStart, { passive: true });
    heartWrap.addEventListener('mouseup', onPressEnd);
    heartWrap.addEventListener('mouseleave', onPressEnd);
    heartWrap.addEventListener('touchend', onPressEnd, { passive: true });
    heartWrap.addEventListener('touchcancel', onPressEnd, { passive: true });
    // Block browser context menu / long-press image callout
    heartWrap.addEventListener('contextmenu', function (e) { e.preventDefault(); return false; });
    document.getElementById('heartOverlay').addEventListener('contextmenu', function (e) { e.preventDefault(); return false; });

    /* ── Veil click = close (if not beating) ── */
    veil.addEventListener('click', function () {
        if (!beating) {
            overlay.style.transition = 'opacity 0.7s ease';
            overlay.style.opacity = '0';
            setTimeout(function () {
                overlay.classList.remove('active');
                overlay.setAttribute('aria-hidden', 'true');
                overlay.style.opacity = ''; overlay.style.transition = '';
            }, 720);
        }
    });
}


/* ══════════════════════════════════════════════
   OPEN OUR MEMORIES — injected into "silence" card
══════════════════════════════════════════════ */
(function injectOpenMemories() {
    var check = setInterval(function () {
        var cards = document.querySelectorAll('.emotion-text');
        cards.forEach(function (el) {
            if (el.dataset.memInjected) return;
            if (el.textContent.indexOf('silence feels beautiful') !== -1) {
                el.dataset.memInjected = 'true';
                var btn = document.createElement('button');
                btn.className = 'om-btn om-inline';
                btn.id = 'openMemoriesBtn';
                btn.setAttribute('aria-label', 'Open Our Memories');
                btn.innerHTML =
                    '<span class="om-btn-icon">\uD83D\uDC8C</span>' +
                    '<span class="om-btn-text">Open Our Memories</span>' +
                    '<span class="om-btn-ring"></span>';
                el.parentNode.appendChild(btn);
                clearInterval(check);
                bindOpenMemories();
            }
        });
    }, 300);
}());

function bindOpenMemories() {
    var btn = document.getElementById('openMemoriesBtn');
    var ourStory = document.getElementById('ourStory');
    if (!btn || !ourStory) return;

    btn.addEventListener('click', function () {
        // Prevent double-click
        btn.style.pointerEvents = 'none';

        // Find the emotion card that contains this button
        var card = btn.closest('.emotion-card') || btn.parentNode;

        // ── Move #ourStory into the DOM right after the emotion card ──
        // This makes it appear immediately below the button
        card.parentNode.insertBefore(ourStory, card.nextSibling);

        // ── Fade the button out first ──
        gsap.to(btn, {
            opacity: 0, y: -6, duration: 0.35, ease: 'power2.in',
            onComplete: function () { btn.style.display = 'none'; }
        });

        // ── Reveal the timeline with a smooth fade + rise ──
        // Remove hidden class and set initial state for animation
        ourStory.classList.remove('hl-timeline-hidden');
        ourStory.style.opacity = '0';
        ourStory.style.transform = 'translateY(28px)';
        ourStory.style.transition = 'none';
        ourStory.style.pointerEvents = 'all';

        // Small delay so DOM insertion paint happens first
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                ourStory.style.transition = 'opacity 1.2s cubic-bezier(0.22,1,0.36,1), transform 1.2s cubic-bezier(0.22,1,0.36,1)';
                ourStory.style.opacity = '1';
                ourStory.style.transform = 'translateY(0)';
            });
        });

        // ── Animate heading and cards with GSAP ──
        setTimeout(function () {
            gsap.fromTo('.tl-heading',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1.3, ease: 'power3.out' }
            );

            document.querySelectorAll('.tl-card').forEach(function (tlCard) {
                var item = tlCard.closest('.tl-item');
                var side = item ? item.dataset.side : 'left';
                gsap.fromTo(tlCard,
                    { opacity: 0, y: 24, x: side === 'left' ? -35 : 35 },
                    {
                        opacity: 1, y: 0, x: 0,
                        duration: 1.0,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: tlCard,
                            start: 'top 90%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
                var dot = item && item.querySelector('.tl-dot');
                if (dot) {
                    ScrollTrigger.create({
                        trigger: tlCard,
                        start: 'top 88%',
                        onEnter: function () {
                            dot.style.boxShadow = '0 0 0 6px rgba(242,107,157,0.22), 0 0 28px rgba(242,107,157,0.5)';
                        }
                    });
                }
            });

            ScrollTrigger.refresh();
        }, 450);
    });
}


/* ══════════════════════════════════════════════════════════════════
   PAUSE THIS MOMENT — Cinematic Time Freeze
   Injected directly under the THIRD image row (.gallery-row-wrap[2])
   Placement identical to Heartbeat (row 1) & Timeline (row 2).
   Fully independent — no page reload — no interference.
══════════════════════════════════════════════════════════════════ */
(function initPauseThisMoment() {
    'use strict';

    /* ── 1. Inject button directly after the 3rd gallery-row-wrap ── */
    var injectInterval = setInterval(function () {
        var rowWraps = document.querySelectorAll('.gallery-row-wrap');
        // We need at least 3 rows (index 0, 1, 2)
        if (rowWraps.length < 3) return;

        // Check not already injected
        if (document.getElementById('ptmBtn')) {
            clearInterval(injectInterval);
            return;
        }

        var thirdRow = rowWraps[2]; // 3rd row = index 2
        clearInterval(injectInterval);

        var wrap = document.createElement('div');
        wrap.className = 'ptm-btn-wrap';

        var btn = document.createElement('button');
        btn.className = 'ptm-btn';
        btn.id = 'ptmBtn';
        btn.setAttribute('aria-label', 'Pause This Moment');
        btn.innerHTML =
            '<span class="ptm-btn-icon">\uD83D\uDD70\uFE0F</span>' +
            '<span class="ptm-btn-text">Pause This Moment</span>' +
            '<span class="ptm-btn-ring"></span>';

        wrap.appendChild(btn);

        // Insert the button wrap right after the 3rd row wrap
        thirdRow.parentNode.insertBefore(wrap, thirdRow.nextSibling);

        buildOverlay();
        bindPauseButton();
    }, 300);

    /* ── 2. Build overlay DOM ───────────────────────────────────── */
    function buildOverlay() {
        if (document.getElementById('ptmOverlay')) return;

        var overlay = document.createElement('div');
        overlay.id = 'ptmOverlay';
        overlay.setAttribute('aria-hidden', 'true');
        overlay.innerHTML = [
            '<div id="ptmVeil"></div>',
            '<div id="ptmRipple"></div>',
            '<canvas id="ptmDust"></canvas>',
            '<div id="ptmTextWrap">',
            '  <p class="ptm-line" id="ptmL1">If I could freeze one thing in life\u2026</p>',
            '  <div class="ptm-divider" id="ptmD1"></div>',
            '  <p class="ptm-line ptm-gold" id="ptmL2">It would be you\u2026</p>',
            '  <div class="ptm-divider" id="ptmD2"></div>',
            '  <p class="ptm-line" id="ptmL3">Smiling.</p>',
            '  <p class="ptm-line-sub" id="ptmSub">This website has stopped.<br>Try scrolling\u2026 everything is frozen.</p>',
            '  <p class="ptm-line-sub ptm-line-sub2" id="ptmSub2">And just like this world right now,<br>I wish I could freeze time whenever I\u2019m with you.</p>',
            '</div>',
            '<div id="ptmResumeWrap">',
            '  <button id="ptmResumeBtn">\u25B6 Let Time Move Again</button>',
            '</div>',
        ].join('');

        document.body.appendChild(overlay);
    }

    /* ── 3. Whoosh sound synthesiser ────────────────────────────── */
    function playWhoosh() {
        try {
            var ctx = new (window.AudioContext || window.webkitAudioContext)();
            var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.9), ctx.sampleRate);
            var data = buf.getChannelData(0);
            for (var i = 0; i < data.length; i++) {
                data[i] = (Math.random() * 2 - 1) *
                    Math.pow(1 - i / data.length, 2.5) * 0.55;
            }
            var src = ctx.createBufferSource();
            src.buffer = buf;
            var gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.88);
            var lp = ctx.createBiquadFilter();
            lp.type = 'bandpass'; lp.frequency.value = 900; lp.Q.value = 0.7;
            src.connect(lp); lp.connect(gain); gain.connect(ctx.destination);
            src.start();
            setTimeout(function () { try { ctx.close(); } catch (e) { } }, 1200);
        } catch (e) { /* silent fallback */ }
    }

    /* ── 4. Dust particles ──────────────────────────────────────── */
    var dustRaf = null;
    var dustParticles = [];

    function startDust() {
        var canvas = document.getElementById('ptmDust');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        dustParticles = [];
        var count = window.innerWidth < 600 ? 28 : 55;
        for (var i = 0; i < count; i++) {
            dustParticles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.8 + 0.5,
                a: Math.random() * 0.5 + 0.1,
                vx: (Math.random() - 0.5) * 0.35,
                vy: -(Math.random() * 0.55 + 0.15),
                da: (Math.random() * 0.005 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
            });
        }
        function drawDust() {
            if (!canvas.parentNode) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            dustParticles.forEach(function (p) {
                p.x += p.vx; p.y += p.vy;
                p.a += p.da;
                if (p.a > 0.65 || p.a < 0.05) p.da *= -1;
                if (p.y < -4) p.y = canvas.height + 4;
                if (p.x < -4) p.x = canvas.width + 4;
                if (p.x > canvas.width + 4) p.x = -4;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(246,209,106,' + p.a.toFixed(2) + ')';
                ctx.fill();
            });
            dustRaf = requestAnimationFrame(drawDust);
        }
        drawDust();
    }

    function stopDust() {
        if (dustRaf) { cancelAnimationFrame(dustRaf); dustRaf = null; }
        var canvas = document.getElementById('ptmDust');
        if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    }

    /* ── 5. Mark spotlight image (3rd row) ──────────────────────── */
    function markSpotlightImage() {
        var rowWraps = document.querySelectorAll('.gallery-row-wrap');
        document.querySelectorAll('.ptm-spotlight-img').forEach(function (el) {
            el.classList.remove('ptm-spotlight-img');
        });
        var targetWrap = rowWraps[2];
        if (!targetWrap) return;
        targetWrap.querySelectorAll('.gallery-img-wrap img, .gallery-img-wrap video').forEach(function (el) {
            el.classList.add('ptm-spotlight-img');
        });
    }

    /* ── 6. Text reveal sequence ────────────────────────────────── */
    var textTimers = [];
    function clearTextTimers() { textTimers.forEach(clearTimeout); textTimers = []; }

    function revealText() {
        ['ptmL1', 'ptmD1', 'ptmL2', 'ptmD2', 'ptmL3', 'ptmSub', 'ptmSub2', 'ptmResumeWrap'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.classList.remove('visible');
        });

        function show(id, delay) {
            textTimers.push(setTimeout(function () {
                var el = document.getElementById(id);
                if (el) el.classList.add('visible');
            }, delay));
        }

        show('ptmL1', 900);
        show('ptmD1', 1700);
        show('ptmL2', 2600);
        show('ptmD2', 3400);
        show('ptmL3', 4400);
        show('ptmSub', 5800);   // « first sub-para
        show('ptmSub2', 7200);   // « second sub-para (emotional payoff)
        show('ptmResumeWrap', 9200);
    }

    function resetText() {
        clearTextTimers();
        ['ptmL1', 'ptmD1', 'ptmL2', 'ptmD2', 'ptmL3', 'ptmSub', 'ptmSub2', 'ptmResumeWrap'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.classList.remove('visible');
        });
    }

    /* ── 7. Freeze / Unfreeze ───────────────────────────────────── */
    var frozen = false;

    function freeze() {
        if (frozen) return;
        frozen = true;

        playWhoosh();

        var ripple = document.getElementById('ptmRipple');
        if (ripple) {
            ripple.classList.remove('ptm-ripple-go');
            void ripple.offsetWidth;
            ripple.classList.add('ptm-ripple-go');
        }

        var overlay = document.getElementById('ptmOverlay');
        if (overlay) {
            overlay.classList.add('ptm-active');
            overlay.setAttribute('aria-hidden', 'false');
        }

        markSpotlightImage();

        document.body.classList.remove('ptm-restored');
        document.body.classList.add('ptm-frozen');

        var bgAudio = document.getElementById('bgMusic');
        if (bgAudio && !bgAudio.paused) {
            gsap.to(bgAudio, { volume: 0.18, duration: 2, ease: 'power2.out' });
        }

        startDust();
        revealText();
    }

    function unfreeze() {
        if (!frozen) return;
        frozen = false;

        var overlay = document.getElementById('ptmOverlay');
        if (overlay) {
            overlay.classList.remove('ptm-active');
            overlay.setAttribute('aria-hidden', 'true');
        }

        document.body.classList.remove('ptm-frozen');
        document.body.classList.add('ptm-restored');

        var bgAudio = document.getElementById('bgMusic');
        if (bgAudio && !bgAudio.paused) {
            gsap.to(bgAudio, { volume: 0.55, duration: 2.2, ease: 'power2.out' });
        }

        stopDust();
        resetText();

        document.querySelectorAll('.ptm-spotlight-img').forEach(function (el) {
            el.classList.remove('ptm-spotlight-img');
        });

        setTimeout(function () {
            document.body.classList.remove('ptm-restored');
        }, 1800);
    }

    /* ── 8. Bind events ─────────────────────────────────────────── */
    function bindPauseButton() {
        var btn = document.getElementById('ptmBtn');
        if (btn) {
            btn.addEventListener('click', function () { freeze(); });
        }
        // Resume button (delegated — injected inside overlay)
        document.addEventListener('click', function (e) {
            if (e.target && e.target.id === 'ptmResumeBtn') {
                unfreeze();
            }
        });
    }

}());

