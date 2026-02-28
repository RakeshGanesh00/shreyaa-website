/* memories.js — Scroll Parallax (GSAP + ScrollTrigger) */
(function () {
    'use strict';

    /* ── Wait for GSAP to be ready ──────────────── */
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.error('GSAP or ScrollTrigger not loaded!');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ── Config ─────────────────────────────────────
       ltr = sticker enters from LEFT, exits RIGHT
       rtl = sticker enters from RIGHT, exits LEFT
    ──────────────────────────────────────────────── */
    var STICKERS = [
        { imgId: 's1', bandId: 'band-1', dir: 'ltr' },
        { imgId: 's2', bandId: 'band-2', dir: 'rtl' },
        { imgId: 's3', bandId: 'band-3', dir: 'ltr' },
        { imgId: 's4', bandId: 'band-4', dir: 'rtl' },
    ];

    /* ── Progress bar ──────────────────────────── */
    var pb = document.getElementById('progressBar');
    if (pb) {
        window.addEventListener('scroll', function () {
            var h = document.documentElement.scrollHeight - window.innerHeight;
            pb.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
        }, { passive: true });
    }

    /* ── Hero ──────────────────────────────────── */
    gsap.from('.hero-title', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', delay: 0.3 });
    gsap.from('.hero-sub', { opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', delay: 0.8 });

    /* ════════════════════════════════════════════
       STICKER ANIMATION — using xPercent
  
       STRUCTURE:
       • CSS keeps sticker at centre by default
         (transform: translate(-50%, -50%))
       • GSAP takes over the transform matrix via
         xPercent + yPercent
       • yPercent: -50 maintains vertical centering
       • xPercent goes from negative (off-left)
         → to positive (off-right) for ltr
         → reversed for rtl
  
       TRIGGER:
       • start: "top bottom" — when band TOP
         reaches viewport BOTTOM (band enters)
       • end: "bottom top" — when band BOTTOM
         reaches viewport TOP (band leaves)
       • scrub: 1 — smooth 1s lag behind scroll
  
       CENTRE MOMENT:
       • xPercent: -50 = element centred
         (since left:50% + translateX(-50%) = centred)
       • Halfway between fromX and toX = -50
         fromX = -150, toX = 50 → mid = -50 ✓
    ════════════════════════════════════════════ */
    STICKERS.forEach(function (cfg) {
        var img = document.getElementById(cfg.imgId);
        var band = document.getElementById(cfg.bandId);
        if (!img || !band) {
            console.warn('Missing element:', cfg.imgId, cfg.bandId);
            return;
        }

        var isLtr = cfg.dir === 'ltr';

        /* Tell GSAP to take over transform.
           xPercent:-50 + yPercent:-50 centres the image
           (equivalent of CSS translate(-50%,-50%)) */
        gsap.set(img, { xPercent: -50, yPercent: -50 });

        /* Animate xPercent from off-screen to off-screen.
           At midpoint xPercent = -50 → image is centred.
           fromX = -150 (off left)  toX = 50 (off right)  mid = -50 ✓ */
        var fromX = isLtr ? -150 : 50;
        var toX = isLtr ? 50 : -150;

        gsap.fromTo(img,
            { xPercent: fromX, yPercent: -50 },
            {
                xPercent: toX,
                yPercent: -50,
                ease: 'none',
                scrollTrigger: {
                    trigger: band,
                    start: 'top bottom',   /* animation starts when band enters viewport */
                    end: 'bottom top',     /* animation ends when band leaves viewport */
                    scrub: 1,              /* ties progress to scroll, reverses on scroll up */
                    invalidateOnRefresh: true,
                    onUpdate: function (self) {
                        /* Show captions near the centre of scroll (progress 0.4–0.6) */
                        var captions = band.querySelectorAll('.caption');
                        var near = self.progress > 0.38 && self.progress < 0.62;
                        captions.forEach(function (c) {
                            c.classList.toggle('show', near);
                        });
                    }
                }
            }
        );
    });

    /* ── Finale ────────────────────────────────── */
    var finale = document.getElementById('finale');
    if (finale) {
        ScrollTrigger.create({
            trigger: finale,
            start: 'top 70%',
            once: true,
            onEnter: function () {
                finale.classList.add('visible');
                /* Petals */
                setTimeout(function () {
                    var wrap = document.getElementById('petals');
                    if (!wrap) return;
                    var syms = ['🌸', '🌷', '✿', '❀', '💕', '✨', '🌹'];
                    for (var i = 0; i < 20; i++) {
                        var p = document.createElement('div');
                        p.className = 'petal';
                        p.textContent = syms[i % syms.length];
                        p.style.left = (Math.random() * 100) + '%';
                        p.style.fontSize = (Math.random() * 12 + 8) + 'px';
                        p.style.animationDuration = (Math.random() * 6 + 6) + 's';
                        p.style.animationDelay = (Math.random() * 5) + 's';
                        wrap.appendChild(p);
                    }
                }, 600);
            }
        });
    }

    /* ── Resize ────────────────────────────────── */
    window.addEventListener('resize', function () {
        ScrollTrigger.refresh();
    }, { passive: true });

}());
