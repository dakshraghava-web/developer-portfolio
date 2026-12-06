/* DAKSH Raghav | Futuristic Portfolio Interactivity */
(() => {
  const THEME_KEY = "daksh-portfolio-theme";

  const applyTheme = (theme) => {
    if (!theme || theme === "cyan") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeChoice === (theme || "cyan"));
    });
  };

  applyTheme(localStorage.getItem(THEME_KEY) || "cyan");

  // Scroll progress bar
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Mobile nav drawer
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.textContent = open ? "✕" : "☰";
    });
  }

  // Scroll reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Hero typing effect
  const typingEl = document.getElementById("typing-role");
  if (typingEl && typingEl.dataset.roles) {
    const roles = typingEl.dataset.roles.split("|");
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 42);
      } else {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 68);
      }
    };
    setTimeout(tick, 1600);
  }

  // Projects filter & modal
  const filterBtns = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("#projects-grid .project-card");
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        projectCards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  const PROJECT_SPECS = {
    portfolio: {
      tag: "WEB // MULTI-PAGE",
      title: "Futuristic Personal Portfolio",
      desc: "A 5-page cyber-glass personal portfolio built from scratch with semantic HTML5, CSS custom properties, keyframe HUD animations, and vanilla JS.",
      highlights: [
        "Glassmorphic cards with neon hover glow and backdrop blur",
        "Responsive breakpoints for mobile, tablet, and desktop",
        "Live accent theme persistence across all pages"
      ]
    },
    "python-suite": {
      tag: "PYTHON // FUNDAMENTALS",
      title: "Python Practice Suite",
      desc: "A structured set of beginner-to-intermediate Python programs focused on clean logic and problem-solving.",
      highlights: [
        "Covers conditionals, loops, functions, and OOP classes",
        "Input validation and modular helper functions",
        "Designed as a foundation for backend and algorithmic thinking"
      ]
    },
    experiments: {
      tag: "UI // CSS LAB",
      title: "Mini Web Experiments",
      desc: "Focused front-end sandboxes exploring layout geometry, pure CSS illustrations, and micro-interactions.",
      highlights: [
        "Orbiting HUD rings and floating code chips",
        "Respects prefers-reduced-motion accessibility settings",
        "Zero external UI frameworks required"
      ]
    },
    terminal: {
      tag: "JS // INTERACTIVE SHELL",
      title: "Cyber Terminal & Theme Lab",
      desc: "An interactive in-browser command shell and live CSS variable theme switcher built for the UI Lab page.",
      highlights: [
        "Supports commands like help, whoami, skills, projects, theme, clear",
        "Instant DOM updates without page reloads",
        "Keyboard-friendly and accessible output log"
      ]
    },
    "task-cli": {
      tag: "PYTHON // CLI UTILITY",
      title: "Student Task & Grade CLI",
      desc: "A command-line productivity helper built in Python for organizing B.Tech lab assignments and tracking scores.",
      highlights: [
        "Simple menu-driven terminal interface",
        "GPA / average calculation logic",
        "Clean data structures for tasks and deadlines"
      ]
    },
    "landing-kit": {
      tag: "CSS GRID // RESPONSIVE",
      title: "Responsive Landing System",
      desc: "A reusable responsive layout kit using clamp() fluid typography and CSS Grid auto-fit patterns.",
      highlights: [
        "Tested across 375px, 768px, and 1366px viewports",
        "Accessible focus states and semantic landmarks",
        "Lightweight and fast-loading"
      ]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  if (modal && modalClose) {
    const closeModal = () => modal.classList.remove("open");
    document.querySelectorAll("[data-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spec = PROJECT_SPECS[btn.dataset.project];
        if (!spec) return;
        document.getElementById("modal-tag").textContent = spec.tag;
        document.getElementById("modal-title").textContent = spec.title;
        document.getElementById("modal-desc").textContent = spec.desc;
        const list = document.getElementById("modal-highlights");
        list.innerHTML = spec.highlights.map((item) => `<li>${item}</li>`).join("");
        modal.classList.add("open");
      });
    });
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // UI Lab: Theme Swatches & Interactive Terminal
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.dataset.themeChoice;
      localStorage.setItem(THEME_KEY, choice);
      applyTheme(choice);
    });
  });

  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const termOutput = document.getElementById("terminal-output");
  if (termForm && termInput && termOutput) {
    const appendLine = (text, isAccent = false) => {
      const p = document.createElement("p");
      p.className = isAccent ? "term-line accent" : "term-line";
      p.textContent = text;
      termOutput.appendChild(p);
      termOutput.scrollTop = termOutput.scrollHeight;
    };

    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = termInput.value.trim();
      if (!raw) return;
      appendLine(`> ${raw}`, true);
      const [cmd, arg] = raw.toLowerCase().split(/\s+/);

      if (cmd === "help") {
        appendLine("Commands: whoami | skills | projects | theme [cyan|coral|violet] | clear");
      } else if (cmd === "whoami") {
        appendLine("DAKSH Raghav — B.Tech CSE Student & Future Full Stack Developer.");
      } else if (cmd === "skills") {
        appendLine("Stack: HTML5 (92%), CSS3 (88%), Python (80%), JavaScript (72%).");
      } else if (cmd === "projects") {
        appendLine("06 builds online: Futuristic Portfolio, Python Suite, UI Lab, Task CLI, Landing Kit.");
      } else if (cmd === "theme") {
        if (["cyan", "coral", "violet"].includes(arg)) {
          localStorage.setItem(THEME_KEY, arg);
          applyTheme(arg);
          appendLine(`Accent theme switched to: ${arg}`);
        } else {
          appendLine("Usage: theme cyan | theme coral | theme violet");
        }
      } else if (cmd === "clear") {
        termOutput.innerHTML = "";
      } else {
        appendLine(`Unknown command "${cmd}". Type "help" for available commands.`);
      }
      termInput.value = "";
    });
  }

  // Contact page: Copy & Form feedback
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = prev;
        }, 1500);
      } catch {
        btn.textContent = "Copied";
      }
    });
  });

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const name = document.getElementById("name").value.trim();
      formStatus.textContent = `Transmission prepared for ${name}! (Front-end demo: connect a backend or form service to deliver live emails.)`;
      formStatus.classList.add("show");
      contactForm.reset();
    });
  }
})();
