(function () {
      "use strict";

      /* ========================================================================
         1. Data: Skills & Projects
         ======================================================================== */
      const skillsData = [
        // Frontend
        { name: "HTML5", category: "frontend", level: 96, exp: "Semantic & A11y" },
        { name: "CSS3", category: "frontend", level: 94, exp: "Grid, Flex & Anim" },
        { name: "JavaScript (ES6+)", category: "frontend", level: 95, exp: "Core & Async" },
        { name: "TypeScript", category: "frontend", level: 90, exp: "Type-Safe Apps" },
        { name: "React", category: "frontend", level: 93, exp: "Hooks & State" },
        { name: "Next.js", category: "frontend", level: 88, exp: "SSR & App Router" },
        { name: "Vue", category: "frontend", level: 85, exp: "Composition API" },
        // Backend
        { name: "Node.js", category: "backend", level: 92, exp: "Scalable Services" },
        { name: "Express", category: "backend", level: 91, exp: "REST Middleware" },
        { name: "Python", category: "backend", level: 88, exp: "Scripting & APIs" },
        { name: "Django", category: "backend", level: 84, exp: "ORM & Security" },
        { name: "PHP", category: "backend", level: 86, exp: "Server-Side Web" },
        { name: "Laravel", category: "backend", level: 88, exp: "MVC & Eloquent" },
        { name: "REST / GraphQL APIs", category: "backend", level: 94, exp: "Design & Auth" },
        // Databases & Storage
        { name: "SQL", category: "databases", level: 92, exp: "Joins & Indexing" },
        { name: "PostgreSQL", category: "databases", level: 90, exp: "Relational DB" },
        { name: "MySQL", category: "databases", level: 92, exp: "Production RDBMS" },
        { name: "MongoDB", category: "databases", level: 89, exp: "NoSQL Documents" },
        { name: "Redis", category: "databases", level: 83, exp: "Caching & Pub/Sub" },
        // Tools & DevOps
        { name: "Git", category: "devops", level: 94, exp: "Branching & Flow" },
        { name: "Docker", category: "devops", level: 86, exp: "Containerization" },
        { name: "AWS", category: "devops", level: 82, exp: "EC2, S3 & RDS" },
        { name: "CI/CD", category: "devops", level: 85, exp: "Automated Deploys" }
      ];

      const projectsData = [
        {
          id: 1,
          title: "OmniCart E-Commerce Platform",
          category: "fullstack",
          tag: "Full Stack",
          bannerClass: "banner-1",
          shortDesc: "Multi-vendor online marketplace with cart persistence, payment integration, inventory management, and role-based admin dashboard.",
          fullDesc: "A full-featured e-commerce platform engineered for high conversion and seamless store administration. Includes product search with faceted filters, real-time inventory validation, secure JWT authentication, and automated order confirmation pipelines.",
          tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker"],
          features: [
            "Faceted search, dynamic sorting, and wishlist persistence",
            "Role-based access control for buyers, vendors, and admins",
            "Redis-powered session and product catalog caching",
            "Automated invoice generation and order status tracking"
          ],
          repoUrl: "https://github.com/attaullahchandio",
          liveUrl: "https://example.com"
        },
        {
          id: 2,
          title: "PulseBoard SaaS Analytics",
          category: "saas",
          tag: "SaaS & Dashboard",
          bannerClass: "banner-2",
          shortDesc: "Real-time business intelligence dashboard for tracking MRR, churn, user funnels, and custom KPI widgets across teams.",
          fullDesc: "A multi-tenant SaaS analytics suite enabling startups to unify product telemetry and billing metrics in one clean workspace. Features configurable dashboards, scheduled CSV/PDF exports, and granular team permissions.",
          tech: ["React", "TypeScript", "Python", "Django", "PostgreSQL", "AWS"],
          features: [
            "Multi-tenant workspace architecture with row-level security",
            "Interactive revenue, retention, and cohort analysis views",
            "Background ETL jobs aggregating millions of event rows",
            "Granular webhook alerts for threshold anomalies"
          ],
          repoUrl: "https://github.com/attaullahchandio",
          liveUrl: "https://example.com"
        },
        {
          id: 3,
          title: "SyncSpace Collaboration App",
          category: "realtime",
          tag: "Real-Time",
          bannerClass: "banner-3",
          shortDesc: "Live workspace with instant messaging, presence indicators, shared kanban boards, and collaborative markdown notes.",
          fullDesc: "Built for remote engineering teams to stay aligned without switching tools. Leverages WebSockets and Redis Pub/Sub to synchronize chat messages, typing states, and board drag-and-drop updates instantaneously across connected clients.",
          tech: ["Vue", "Node.js", "Express", "MongoDB", "Redis", "WebSockets"],
          features: [
            "Sub-100ms bi-directional messaging and presence tracking",
            "Drag-and-drop sprint boards with live multi-user sync",
            "Encrypted file attachments stored in object storage",
            "Threaded discussions with @mentions and notifications"
          ],
          repoUrl: "https://github.com/attaullahchandio",
          liveUrl: "https://example.com"
        },
        {
          id: 4,
          title: "TaskFlow API & Workspace UI",
          category: "api",
          tag: "API & Platform",
          bannerClass: "banner-4",
          shortDesc: "Scalable REST & GraphQL task management engine paired with a fast, keyboard-first productivity interface.",
          fullDesc: "A developer-friendly task orchestration platform offering both RESTful and GraphQL endpoints. Built with clean OpenAPI documentation, rate limiting, automated testing, and a sleek zero-lag frontend.",
          tech: ["React", "Node.js", "GraphQL", "PostgreSQL", "Docker", "CI/CD"],
          features: [
            "Dual REST & GraphQL APIs with interactive schema explorer",
            "Rate limiting, request validation, and audit logs",
            "Keyboard shortcuts for instant task creation and filtering",
            "Containerized deployment with automated CI/CD checks"
          ],
          repoUrl: "https://github.com/attaullahchandio",
          liveUrl: "https://example.com"
        },
        {
          id: 5,
          title: "ConnectHub Social Platform",
          category: "realtime",
          tag: "Real-Time",
          bannerClass: "banner-5",
          shortDesc: "Community social network with newsfeeds, media uploads, live notifications, follow graphs, and content moderation.",
          fullDesc: "A responsive social networking web app designed to handle dynamic feeds, rich media posts, likes, nested comments, and real-time notification streams with optimized database indexing.",
          tech: ["React", "PHP", "Laravel", "MySQL", "Redis", "AWS"],
          features: [
            "Personalized infinite-scroll feed with cursor pagination",
            "Nested comments, reactions, and bookmark collections",
            "Automated media resizing and cloud CDN delivery",
            "Admin moderation queue with spam filtering controls"
          ],
          repoUrl: "https://github.com/attaullahchandio",
          liveUrl: "https://example.com"
        },
        {
          id: 6,
          title: "MedBook Healthcare Portal",
          category: "fullstack",
          tag: "Full Stack",
          bannerClass: "banner-6",
          shortDesc: "Patient appointment booking system with doctor schedules, automated reminders, digital prescriptions, and billing.",
          fullDesc: "A modern healthcare scheduling platform bridging patients and clinics. Streamlines appointment slots, prevents double bookings with atomic transactions, and provides secure patient history access.",
          tech: ["Next.js", "Express", "MongoDB", "PostgreSQL", "Docker", "CI/CD"],
          features: [
            "Conflict-free slot booking with timezone-aware calendars",
            "Doctor availability manager and instant rescheduling",
            "Secure digital prescriptions and visit summaries",
            "Automated email/SMS reminder workflows"
          ],
          repoUrl: "https://github.com/attaullahchandio",
          liveUrl: "https://example.com"
        }
      ];

      /* ========================================================================
         2. Theme Toggle (localStorage persistence)
         ======================================================================== */
      const rootEl = document.documentElement;
      const themeToggle = document.getElementById("themeToggle");
      const savedTheme = localStorage.getItem("ac-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        rootEl.setAttribute("data-theme", savedTheme);
      }

      themeToggle.addEventListener("click", () => {
        const current = rootEl.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        rootEl.setAttribute("data-theme", next);
        localStorage.setItem("ac-theme", next);
      });

      /* ========================================================================
         3. Mobile Navigation & Active Link Highlight
         ======================================================================== */
      const navbar = document.getElementById("navbar");
      const hamburger = document.getElementById("hamburger");
      const navLinks = document.getElementById("navLinks");
      const navLinkItems = document.querySelectorAll(".nav-link");

      hamburger.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        hamburger.classList.toggle("active", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));
      });

      navLinkItems.forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          hamburger.classList.remove("active");
          hamburger.setAttribute("aria-expanded", "false");
        });
      });

      const sections = document.querySelectorAll("section[id]");
      const backToTop = document.getElementById("backToTop");

      window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle("scrolled", scrollY > 30);
        backToTop.classList.toggle("show", scrollY > 420);

        sections.forEach((sec) => {
          const top = sec.offsetTop - 110;
          const height = sec.offsetHeight;
          const id = sec.getAttribute("id");
          if (scrollY >= top && scrollY < top + height) {
            navLinkItems.forEach((l) => l.classList.remove("active"));
            const active = document.querySelector(`.nav-link[href="#${id}"]`);
            if (active) active.classList.add("active");
          }
        });
      });

      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      /* ========================================================================
         4. Typing Animation in Hero
         ======================================================================== */
      const typingEl = document.getElementById("typingText");
      const phrases = [
        "React & Next.js",
        "Node.js & Express",
        "Python & Django",
        "PHP & Laravel",
        "PostgreSQL & MongoDB",
        "Docker & AWS DevOps"
      ];
      let phraseIdx = 0;
      let charIdx = 0;
      let isDeleting = false;

      function typeLoop() {
        const currentPhrase = phrases[phraseIdx];
        if (!isDeleting) {
          typingEl.textContent = currentPhrase.slice(0, charIdx + 1);
          charIdx++;
          if (charIdx === currentPhrase.length) {
            isDeleting = true;
            setTimeout(typeLoop, 1450);
            return;
          }
        } else {
          typingEl.textContent = currentPhrase.slice(0, charIdx - 1);
          charIdx--;
          if (charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
          }
        }
        setTimeout(typeLoop, isDeleting ? 45 : 85);
      }
      typeLoop();

      /* ========================================================================
         5. Render & Filter Skills
         ======================================================================== */
      const skillsGrid = document.getElementById("skillsGrid");
      const skillFilterBtns = document.querySelectorAll("#skillFilters .filter-btn");

      function renderSkills() {
        skillsGrid.innerHTML = skillsData
          .map(
            (skill) => `
          <div class="skill-card" data-category="${skill.category}">
            <div class="skill-top">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-cat">${skill.category}</span>
            </div>
            <div class="skill-bar-track" aria-hidden="true">
              <div class="skill-bar-fill" style="--level: ${skill.level}%;"></div>
            </div>
            <div class="skill-meta">
              <span>${skill.exp}</span>
              <span>${skill.level}%</span>
            </div>
          </div>`
          )
          .join("");
      }
      renderSkills();

      skillFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          skillFilterBtns.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-selected", "true");

          const filter = btn.getAttribute("data-filter");
          document.querySelectorAll(".skill-card").forEach((card) => {
            const match = filter === "all" || card.getAttribute("data-category") === filter;
            card.classList.toggle("hidden", !match);
          });
        });
      });

      /* ========================================================================
         6. Render, Filter & Modal for Projects
         ======================================================================== */
      const projectsGrid = document.getElementById("projectsGrid");
      const projectFilterBtns = document.querySelectorAll("#projectFilters .filter-btn");
      const modal = document.getElementById("projectModal");
      const closeModalBtn = document.getElementById("closeModal");
      const modalTitle = document.getElementById("modalTitle");
      const modalDesc = document.getElementById("modalDesc");
      const modalFeatures = document.getElementById("modalFeatures");
      const modalTech = document.getElementById("modalTech");
      const modalRepo = document.getElementById("modalRepo");
      const modalLive = document.getElementById("modalLive");

      function renderProjects() {
        projectsGrid.innerHTML = projectsData
          .map(
            (p) => `
          <article class="project-card" data-category="${p.category}">
            <div class="project-banner ${p.bannerClass}">
              <span class="project-tag">${p.tag}</span>
              <div class="project-banner-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
            </div>
            <div class="project-content">
              <h3>${p.title}</h3>
              <p>${p.shortDesc}</p>
              <div class="tech-stack">
                ${p.tech.slice(0, 4).map((t) => `<span class="tech-pill">${t}</span>`).join("")}
              </div>
              <div class="project-actions">
                <button class="btn btn-primary btn-sm open-modal-btn" data-id="${p.id}">View Details</button>
                <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Code</a>
              </div>
            </div>
          </article>`
          )
          .join("");

        document.querySelectorAll(".open-modal-btn").forEach((btn) => {
          btn.addEventListener("click", () => openProjectModal(Number(btn.getAttribute("data-id"))));
        });
      }
      renderProjects();

      projectFilterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          projectFilterBtns.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-selected", "true");

          const filter = btn.getAttribute("data-filter");
          document.querySelectorAll(".project-card").forEach((card) => {
            const match = filter === "all" || card.getAttribute("data-category") === filter;
            card.classList.toggle("hidden", !match);
          });
        });
      });

      function openProjectModal(id) {
        const project = projectsData.find((p) => p.id === id);
        if (!project) return;
        modalTitle.textContent = project.title;
        modalDesc.textContent = project.fullDesc;
        modalFeatures.innerHTML = project.features.map((f) => `<li>${f}</li>`).join("");
        modalTech.innerHTML = project.tech.map((t) => `<span class="tech-pill">${t}</span>`).join("");
        modalRepo.href = project.repoUrl;
        modalLive.href = project.liveUrl;
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
      }

      function closeProjectModal() {
        modal.classList.remove("open");
        document.body.style.overflow = "";
      }

      closeModalBtn.addEventListener("click", closeProjectModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeProjectModal();
      });

      /* ========================================================================
         7. Contact Form Validation
         ======================================================================== */
      const contactForm = document.getElementById("contactForm");
      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const subjectInput = document.getElementById("subject");
      const messageInput = document.getElementById("message");
      const formFeedback = document.getElementById("formFeedback");

      function setFieldError(input, errorId, hasError) {
        input.classList.toggle("error", hasError);
        document.getElementById(errorId).classList.toggle("visible", hasError);
        return !hasError;
      }

      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        formFeedback.className = "form-feedback";
        formFeedback.textContent = "";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const validName = setFieldError(nameInput, "nameError", nameInput.value.trim().length < 2);
        const validEmail = setFieldError(emailInput, "emailError", !emailRegex.test(emailInput.value.trim()));
        const validSubject = setFieldError(subjectInput, "subjectError", subjectInput.value.trim().length < 4);
        const validMessage = setFieldError(messageInput, "messageError", messageInput.value.trim().length < 15);

        if (validName && validEmail && validSubject && validMessage) {
          formFeedback.className = "form-feedback success";
          formFeedback.textContent = "Thank you! Your message has been validated and queued. Attaullah Chandio will get back to you shortly.";
          contactForm.reset();
        }
      });

      /* ========================================================================
         8. Scroll-Reveal with IntersectionObserver
         ======================================================================== */
      const revealEls = document.querySelectorAll(".reveal");
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealEls.forEach((el) => observer.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add("visible"));
      }

      /* Footer Year */
      document.getElementById("year").textContent = new Date().getFullYear();
    })();
