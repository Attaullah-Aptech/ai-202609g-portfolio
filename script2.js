
document.addEventListener("DOMContentLoaded", () => {

  // =================================
  // ELEMENTS
  // =================================

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const paletteToggle = document.getElementById("paletteToggle");
  const paletteMenu = document.getElementById("paletteMenu");

  const hero = document.querySelector(".hero");
  const colorOptions = document.querySelectorAll(".color-option");

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  // =================================
  // DARK / LIGHT MODE
  // =================================

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

  document.documentElement.dataset.theme = savedTheme;
  updateThemeIcon(savedTheme);

  function updateThemeIcon(theme) {
    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
  }

  themeToggle.addEventListener("click", () => {

    const currentTheme = document.documentElement.dataset.theme;

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = newTheme;

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeIcon(newTheme);

  });

  // =================================
  // HERO COLOR PALETTE
  // =================================

  const savedAccent =
    localStorage.getItem("hero-accent") || "cyan";

  applyAccent(savedAccent);

  paletteToggle.addEventListener("click", (event) => {

    event.stopPropagation();

    paletteMenu.classList.toggle("show");

  });

  colorOptions.forEach(option => {

    option.addEventListener("click", () => {

      const selectedColor = option.dataset.accent;

      applyAccent(selectedColor);

      localStorage.setItem("hero-accent", selectedColor);

      paletteMenu.classList.remove("show");

    });

  });

  function applyAccent(color) {

    const validColors = [
      "cyan",
      "purple",
      "green",
      "rose",
      "amber"
    ];

    if (!validColors.includes(color)) {
      color = "cyan";
    }

    hero.dataset.accent = color;

    colorOptions.forEach(option => {

      const isActive = option.dataset.accent === color;

      option.classList.toggle("active", isActive);

      if (isActive) {
        option.setAttribute("aria-pressed", "true");
      } else {
        option.setAttribute("aria-pressed", "false");
      }

    });

  }

  // Close palette when clicking outside

  document.addEventListener("click", event => {

    if (
      !paletteMenu.contains(event.target) &&
      !paletteToggle.contains(event.target)
    ) {
      paletteMenu.classList.remove("show");
    }

  });

  // =================================
  // MOBILE NAVIGATION
  // =================================

  hamburger.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    hamburger.setAttribute("aria-expanded", isOpen);

  });

  document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("show");

      hamburger.setAttribute("aria-expanded", "false");

      document.querySelectorAll(".nav-link").forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

    });

  });

  // =================================
  // TYPING ANIMATION
  // =================================

  const typingText = document.getElementById("typingText");

  const phrases = [
    "Web Developer",
    "Frontend Developer",
    "Creative Coder",
    "Programmer",
    "Tech Enthusiast"
  ];

  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {

    const currentPhrase = phrases[phraseIndex];

    if (deleting) {

      characterIndex--;

    } else {

      characterIndex++;

    }

    typingText.textContent =
      currentPhrase.substring(0, characterIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && characterIndex === currentPhrase.length) {

      deleting = true;
      speed = 1500;

    } else if (deleting && characterIndex === 0) {

      deleting = false;

      phraseIndex = (phraseIndex + 1) % phrases.length;

      speed = 400;

    }

    setTimeout(typeEffect, speed);

  }

  typeEffect();

  // =================================
  // FOOTER YEAR
  // =================================

  document.getElementById("year").textContent =
    new Date().getFullYear();

  // =================================
  // ACTIVE NAVIGATION ON SCROLL
  // =================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  window.addEventListener("scroll", () => {

    let currentSection = "home";

    sections.forEach(section => {

      const sectionTop = section.offsetTop - 130;

      if (window.scrollY >= sectionTop) {
        currentSection = section.id;
      }

    });

    document.querySelectorAll(".nav-link").forEach(link => {

      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentSection}`
      );

    });

  });

  // =================================
  // ESCAPE KEY
  // =================================

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      paletteMenu.classList.remove("show");

      navLinks.classList.remove("show");

      hamburger.setAttribute("aria-expanded", "false");

    }

  });

});
