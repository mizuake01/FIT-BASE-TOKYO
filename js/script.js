document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Header Scroll Effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Hero Slider (Swiper)
  const swiper = new Swiper('.hero-slider', {
    loop: true,
    effect: 'fade',
    fadeEffect: {
      crossFade: true
    },
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });

  // Intersection Observer for Scroll Animations
  const transformOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      if (entry.target.classList.contains('fade-up')) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      } else if (entry.target.classList.contains('slide-in-left')) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateX(0)';
      } else if (entry.target.classList.contains('slide-in-right')) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateX(0)';
      } else if (entry.target.classList.contains('count-up')) {
        const countAttr = entry.target.getAttribute('data-count');
        // Check if float
        const isFloat = countAttr.includes('.');
        const targetNumber = parseFloat(countAttr);
        animateValue(entry.target, 0, targetNumber, 2000, isFloat);
        observer.unobserve(entry.target); // Run only once
        return;
      }

      observer.unobserve(entry.target);
    });
  }, transformOptions);

  // Helper function for number count up
  function animateValue(obj, start, end, duration, isFloat = false) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Calculate current value
      let currentVal = progress * (end - start) + start;

      // Formatting
      if (isFloat) {
        // Keep 1 decimal place matching input 5.8
        obj.innerHTML = currentVal.toFixed(1);
      } else {
        obj.innerHTML = Math.floor(currentVal);
      }

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        // Final value formatting
        if (isFloat) {
          obj.innerHTML = end.toString();
        } else {
          obj.innerHTML = end.toLocaleString(); // Add commas
        }
      }
    };
    window.requestAnimationFrame(step);
  }

  // Observe elements
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    // Set initial styles for animation
    el.style.opacity = 0;
    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';

    if (el.classList.contains('fade-up')) {
      el.style.transform = 'translateY(30px)';
    } else if (el.classList.contains('slide-in-left')) {
      el.style.transform = 'translateX(-50px)';
    } else if (el.classList.contains('slide-in-right')) {
      el.style.transform = 'translateX(50px)';
    }

    observer.observe(el);
  });
});
