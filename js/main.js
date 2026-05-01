/* ============================================================
   ANDYCA SL — JavaScript Principal
   ============================================================ */

(function () {
    'use strict';

    /* ---- Navbar: scroll effect ---- */
    const header = document.getElementById('header');
    const navbar = document.getElementById('navbar');

    function handleScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 80) {
            navbar && navbar.classList.add('nav-scrolled');
        } else {
            navbar && navbar.classList.remove('nav-scrolled');
        }

        const scrollTopBtn = document.getElementById('scroll-top');
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', scrollY > 400);
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ---- Scroll to top ---- */
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---- Menú hamburguesa ---- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navLinks.classList.toggle('open');
            document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    /* ---- Smooth scroll para anclas ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const headerH = (header ? header.offsetHeight : 80);
                const top = target.getBoundingClientRect().top + window.scrollY - headerH;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ---- Contador animado en Hero ---- */
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-num[data-target]');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const duration = 1800;
                const step = Math.ceil(target / (duration / 16));
                let current = 0;

                const timer = setInterval(() => {
                    current = Math.min(current + step, target);
                    el.textContent = current;
                    if (current >= target) clearInterval(timer);
                }, 16);

                observer.unobserve(el);
            });
        }, { threshold: 0.5 });

        counters.forEach(c => observer.observe(c));
    }

    animateCounters();

    /* ---- Animaciones fade-up con IntersectionObserver ---- */
    function initFadeAnimations() {
        const targets = document.querySelectorAll(
            '.servicio-card, .razon-card, .galeria-item, .testimonio-card, .info-card, .nosotros-feat'
        );

        if (!targets.length) return;

        targets.forEach(el => el.classList.add('fade-up'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        targets.forEach(el => observer.observe(el));
    }

    initFadeAnimations();

    /* ---- Galería: filtros ---- */
    const filtroBtns = document.querySelectorAll('.filtro-btn');
    const galeriaItems = document.querySelectorAll('.galeria-item');

    if (filtroBtns.length) {
        filtroBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filtroBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.dataset.filter;

                galeriaItems.forEach(item => {
                    const cat = item.dataset.category;
                    if (filter === 'all' || cat === filter) {
                        item.style.display = '';
                        item.style.opacity = '1';
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => {
                            if (btn.dataset.filter !== cat) {
                                item.style.display = 'none';
                            }
                        }, 300);
                    }
                });
            });
        });
    }

    /* ---- Lightbox ---- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let lightboxImages = [];
    let currentLightboxIndex = 0;

    function openLightbox(index) {
        if (!lightbox || !lightboxImages.length) return;
        currentLightboxIndex = index;
        const img = lightboxImages[index];
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption) lightboxCaption.textContent = img.caption || '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function prevLightbox() {
        currentLightboxIndex = (currentLightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
        openLightbox(currentLightboxIndex);
    }

    function nextLightbox() {
        currentLightboxIndex = (currentLightboxIndex + 1) % lightboxImages.length;
        openLightbox(currentLightboxIndex);
    }

    if (lightbox) {
        document.querySelectorAll('.galeria-item').forEach((item, idx) => {
            const img = item.querySelector('img');
            const caption = item.querySelector('.galeria-info h4');

            if (img) {
                lightboxImages.push({
                    src: img.src,
                    alt: img.alt,
                    caption: caption ? caption.textContent : ''
                });
            }

            const zoomBtn = item.querySelector('.galeria-zoom');
            if (zoomBtn) {
                zoomBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openLightbox(idx);
                });
            }
            item.querySelector('.galeria-img')?.addEventListener('click', () => openLightbox(idx));
        });

        lightboxClose?.addEventListener('click', closeLightbox);
        lightboxPrev?.addEventListener('click', prevLightbox);
        lightboxNext?.addEventListener('click', nextLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') prevLightbox();
            if (e.key === 'ArrowRight') nextLightbox();
        });
    }

    /* ---- Formulario de presupuesto ---- */
    const formPresupuesto = document.getElementById('form-presupuesto');
    if (formPresupuesto) {
        formPresupuesto.addEventListener('submit', handleFormSubmit.bind(null, formPresupuesto, 'form-mensaje'));
    }

    /* ---- Formulario de contacto ---- */
    const formContacto = document.getElementById('form-contacto');
    if (formContacto) {
        formContacto.addEventListener('submit', handleFormSubmit.bind(null, formContacto, 'form-contacto-mensaje'));
    }

    function handleFormSubmit(form, msgId, e) {
        e.preventDefault();
        const msgEl = document.getElementById(msgId);

        // Validación básica
        let valid = true;
        form.querySelectorAll('[required]').forEach(field => {
            field.classList.remove('error');
            if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
                field.classList.add('error');
                valid = false;
            }
            if (field.type === 'email' && field.value && !/\S+@\S+\.\S+/.test(field.value)) {
                field.classList.add('error');
                valid = false;
            }
        });

        if (!valid) {
            showFormMsg(msgEl, 'Por favor, completa todos los campos obligatorios correctamente.', 'error-msg');
            return;
        }

        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        btn.disabled = true;

        // Simulación de envío (integrar con backend real o Formspree/EmailJS)
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            form.reset();
            showFormMsg(msgEl, '¡Mensaje enviado correctamente! Nos pondremos en contacto contigo en menos de 24 horas.', 'success');
        }, 1800);
    }

    function showFormMsg(el, text, type) {
        if (!el) return;
        el.textContent = text;
        el.className = 'form-mensaje ' + type;
        el.style.display = 'block';
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => { el.style.display = 'none'; }, 7000);
    }

    /* ---- Active nav link on scroll ---- */
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navItems = document.querySelectorAll('.nav-links a[href^="#"]');
        if (!sections.length || !navItems.length) return;

        const scrollY = window.scrollY + 100;

        sections.forEach(section => {
            if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
                navItems.forEach(a => {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + section.id);
                });
            }
        });
    }

    window.addEventListener('scroll', setActiveNavLink, { passive: true });

    /* ---- Inicialización ---- */
    handleScroll();

})();
