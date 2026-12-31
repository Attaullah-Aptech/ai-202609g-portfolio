

/* =========================
   ABOUT PAGE INTERACTIONS
========================= */

// Mobile navbar is already handled by index.js.

// Scroll reveal animation

const revealElements = document.querySelectorAll(
  '.who-content, .who-visual, .mission-card, .choose-card, .value-item'
);

const revealObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add('show');

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.15
});


revealElements.forEach(element => {

  element.classList.add('reveal');

  revealObserver.observe(element);

});


// Smooth navigation for internal sections

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener('click', function(e) {

    const target = document.querySelector(
      this.getAttribute('href')
    );

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth'
      });

    }

  });

});