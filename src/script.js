feather.replace()

gsap.registerPlugin(ScrollTrigger);

// Hero
gsap.from(".hero-text", { y: 60, opacity: 0, duration: 1.2, ease: "power3.out" });
gsap.from(".hero-image", { y: 80, opacity: 0, duration: 1.6, delay: 0.2, ease: "power3.out" });


// Titles
gsap.utils.toArray("h2").forEach((title) => {
  gsap.from(title, {
    scrollTrigger: { trigger: title, start: "top 90%" },
    y: 40, opacity: 0, duration: 0.8, ease: "power3.out"
  });
});

// Feature Cards
gsap.utils.toArray(".featureCardBox").forEach((box, i) => {
  gsap.from(box, {
    scrollTrigger: { trigger: box, start: "top 85%" },
    y: 40, opacity: 0, duration: 0.8, delay: i * 0.1, ease: "power2.out"
  });
});

// Banking Images
gsap.from(".featureCard2 img", {
  scrollTrigger: { trigger: ".featureCard2", start: "top 85%" },
  x: 80, opacity: 0, duration: 1, ease: "power3.out"
});

// Testimonial
gsap.from(".testimonial-box", {
  scrollTrigger: { trigger: ".testimonial-box", start: "top 80%" },
  x: -120, opacity: 0, duration: 1.2, ease: "power4.out"
});

// CTA
gsap.from(".ctaSection", {
  scrollTrigger: { trigger: ".ctaSection", start: "top 90%" },
  opacity: 0, y: 50, duration: 1.5, ease: "power3.out"
});










const pages = document.querySelectorAll('.page');
    const upBtn = document.getElementById('upBtn');
    const downBtn = document.getElementById('downBtn');
    let currentIndex = 0;
    let isAnimating = false;

    function animateElements(page) {
      const title = page.querySelector('h1');
      const subtitle = page.querySelector('p.subtitle');
      const cards = page.querySelectorAll('.card');

      // Reset first
      title.classList.remove('fade-slide-up');
      subtitle.classList.remove('fade-slide-up');
      cards.forEach(card => card.classList.remove('fade-slide-up'));

      // Trigger reflow for restart animation
      void title.offsetWidth;

      // Animate with stagger
      title.classList.add('fade-slide-up');
      subtitle.classList.add('fade-slide-up');
      subtitle.style.animationDelay = '180ms';
      cards.forEach((card, i) => {
        card.classList.add('fade-slide-up');
        card.style.animationDelay = `${350 + i * 170}ms`;
      });
    }

    function clearAnimations(page) {
      page.querySelector('h1').classList.remove('fade-slide-up');
      page.querySelector('p.subtitle').classList.remove('fade-slide-up');
      page.querySelectorAll('.card').forEach(card => card.classList.remove('fade-slide-up'));
    }

    function updateButtons() {
      upBtn.disabled = currentIndex === 0;
      downBtn.disabled = currentIndex === pages.length - 1;
    }

    function showPage(newIndex, direction) {
      if (newIndex < 0 || newIndex >= pages.length || isAnimating) return;
      isAnimating = true;

      const current = pages[currentIndex];
      const next = pages[newIndex];

      clearAnimations(current);

      if (direction === 'down') {
        next.classList.remove('move-up');
        next.classList.add('move-down');
      } else {
        next.classList.remove('move-down');
        next.classList.add('move-up');
      }
      next.style.opacity = '0';
      next.style.pointerEvents = 'auto';

      next.getBoundingClientRect();

      current.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
      current.style.transform = direction === 'down' ? 'translateY(-100%)' : 'translateY(100%)';
      current.style.opacity = '0';

      next.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
      next.style.transform = 'translateY(0)';
      next.style.opacity = '1';

      setTimeout(() => {
        current.classList.remove('active');
        current.style.transform = '';
        current.style.opacity = '';
        current.style.pointerEvents = 'none';

        next.classList.add('active');
        next.classList.remove('move-up', 'move-down');
        next.style.pointerEvents = 'auto';

        currentIndex = newIndex;
        updateButtons();
        isAnimating = false;
        animateElements(next);
      }, 850);
    }

    upBtn.addEventListener('click', () => showPage(currentIndex - 1, 'up'));
    downBtn.addEventListener('click', () => showPage(currentIndex + 1, 'down'));

    window.addEventListener('wheel', e => {
      if (isAnimating) return;
      if (e.deltaY > 0 && currentIndex < pages.length - 1) showPage(currentIndex + 1, 'down');
      else if (e.deltaY < 0 && currentIndex > 0) showPage(currentIndex - 1, 'up');
    }, { passive: true });

    window.addEventListener('keydown', e => {
      if (isAnimating) return;
      if (e.key === 'ArrowDown' && currentIndex < pages.length - 1) showPage(currentIndex + 1, 'down');
      else if (e.key === 'ArrowUp' && currentIndex > 0) showPage(currentIndex - 1, 'up');
    });

    window.onload = () => {
      animateElements(pages[0]);
      updateButtons();
    };