/* =============================================
   MOVIES.JS — Lógica de la página de películas
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. NAVBAR — fondo al hacer scroll
     ========================================== */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }, { passive: true });


  /* ==========================================
     2. HERO CAROUSEL — automático cada 6s
     ========================================== */
  const slides      = document.querySelectorAll('.hero-slide');
  const dots        = document.querySelectorAll('.hero-dots .dot');
  const prevBtn     = document.getElementById('heroPrev');
  const nextBtn     = document.getElementById('heroNext');
  const progressBar = document.getElementById('heroProgress');

  let current  = 0;
  let timer    = null;
  const DELAY  = 6000; // ms entre slides

  function goToSlide(index) {
    // Quitar activo
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');

    // Ir al nuevo
    current = (index + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('active');

    // Reiniciar barra de progreso
    resetProgress();
  }

  function nextSlide() { goToSlide(current + 1); }
  function prevSlide() { goToSlide(current - 1); }

  function startAutoPlay() {
    clearInterval(timer);
    timer = setInterval(nextSlide, DELAY);
  }

  function resetProgress() {
    if (!progressBar) return;
    progressBar.classList.remove('animating');
    // Forzar reflow para reiniciar la animación CSS
    void progressBar.offsetWidth;
    progressBar.classList.add('animating');
  }

  // Controles manuales
  prevBtn?.addEventListener('click', () => {
    prevSlide();
    startAutoPlay();
  });

  nextBtn?.addEventListener('click', () => {
    nextSlide();
    startAutoPlay();
  });

  // Dots
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAutoPlay();
    });
  });

  // Pausar al hacer hover sobre el banner
  const heroBanner = document.getElementById('heroBanner');
  heroBanner?.addEventListener('mouseenter', () => {
    clearInterval(timer);
    progressBar?.classList.remove('animating');
  });
  heroBanner?.addEventListener('mouseleave', () => {
    startAutoPlay();
  });

  // Touch/swipe en móvil
  let touchStartX = 0;
  heroBanner?.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  heroBanner?.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      dx < 0 ? nextSlide() : prevSlide();
      startAutoPlay();
    }
  }, { passive: true });

  // Iniciar
  resetProgress();
  startAutoPlay();


  /* ==========================================
     3. CARRUSELES HORIZONTALES de filas
     ========================================== */
  document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    const row  = wrapper.querySelector('.movies-row');
    const prev = wrapper.querySelector('.carousel-btn.prev');
    const next = wrapper.querySelector('.carousel-btn.next');

    if (!row) return;

    const SCROLL_AMOUNT = 640;

    prev?.addEventListener('click', () => {
      row.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' });
    });

    next?.addEventListener('click', () => {
      row.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' });
    });

    // Mostrar / ocultar botones según posición de scroll
    function updateBtns() {
      if (prev) prev.style.opacity = row.scrollLeft > 10 ? '1' : '0.3';
      if (next) {
        const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 10;
        next.style.opacity = atEnd ? '0.3' : '1';
      }
    }

    row.addEventListener('scroll', updateBtns, { passive: true });
    updateBtns();
  });


  /* ==========================================
     4. TARJETAS — click para demo
     ========================================== */
  document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3')?.textContent || 'esta película';
      // En una app real redirigirías a la página del detalle
      console.log(`Abriendo: ${title}`);
    });
  });


  /* ==========================================
     5. BÚSQUEDA — toggle (UI básica)
     ========================================== */
  const searchBtn = document.querySelector('.nav-icon[aria-label="Buscar"]');

  searchBtn?.addEventListener('click', () => {
    // En una app completa aquí abrirías un panel de búsqueda
    const query = prompt('¿Qué quieres ver?');
    if (query?.trim()) {
      alert(`Buscando: "${query.trim()}" (función demo)`);
    }
  });

});
