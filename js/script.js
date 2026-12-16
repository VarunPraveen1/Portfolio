/* =========================================================
   VARUN PRAVEEN — PORTFOLIO INTERACTIONS
   Vanilla JavaScript only. Each feature is kept small and clear.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const typedRole = document.getElementById("typedRole");

  // Mobile navigation: open/close and close after selecting a section.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Smooth scrolling for in-page links (CSS also provides scroll behavior).
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Typing animation for the hero role.
  const roles = ["BCA student", "curious problem-solver", "developer in progress"];
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    const currentRole = roles[roleIndex];
    if (deleting) {
      characterIndex--;
      typedRole.textContent = currentRole.substring(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
      setTimeout(typeRole, 55);
    } else {
      const nextRole = roles[roleIndex];
      characterIndex++;
      typedRole.textContent = nextRole.substring(0, characterIndex);
      if (characterIndex >= nextRole.length) {
        deleting = true;
        setTimeout(typeRole, 1500);
      } else {
        setTimeout(typeRole, 90);
      }
    }
  }
  setTimeout(typeRole, 1800);

  // Reveal elements as they enter the viewport.
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach(element => revealObserver.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // Highlight the navigation item for the section currently in view.
  function updateActiveNavigation() {
    let currentSection = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) {
        currentSection = section.id;
      }
    });
    navItems.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
    });
  }

  // Show the back-to-top control after scrolling.
  function handleScroll() {
    updateActiveNavigation();
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }
  window.addEventListener("scroll", handleScroll);
  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Light/dark theme toggle. Preference is saved locally in this browser.
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-mode");
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("light-mode") ? "light" : "dark");
    updateThemeButton();
  });

  function updateThemeButton() {
    const isLight = document.body.classList.contains("light-mode");
    themeToggle.innerHTML = `<span class="theme-icon">${isLight ? "☾" : "☼"}</span>`;
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.title = isLight ? "Switch to dark mode" : "Switch to light mode";
  }

  // Certificate preview modal. Add a real URL in the data-link attribute to enable its link.
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalOrg = document.getElementById("modalOrg");
  const modalDate = document.getElementById("modalDate");
  const modalLink = document.getElementById("modalLink");
  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll(".certificate-preview").forEach(button => {
    button.addEventListener("click", () => {
      modalTitle.textContent = button.dataset.title;
      modalOrg.textContent = button.dataset.org;
      modalDate.textContent = button.dataset.date;
      const certificateUrl = button.dataset.link;
      if (certificateUrl) {
        modalLink.href = certificateUrl;
        modalLink.hidden = false;
      } else {
        modalLink.hidden = true;
      }
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      modalClose.focus();
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  modalClose.addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach(element => element.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // Contact form validation only. No message is sent without backend integration.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let error = "";
    if (name.length < 2) error = "Please enter a name with at least 2 characters.";
    else if (!emailPattern.test(email)) error = "Please enter a valid email address.";
    else if (subject.length < 2) error = "Please add a subject.";
    else if (message.length < 10) error = "Your message should be at least 10 characters.";

    if (error) {
      feedback.textContent = error;
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = "Looks good! This demo has validated your message, but it has not been sent. Add a backend or form service to receive it.";
    feedback.className = "form-feedback success";
  });

  // Prevent unfinished placeholder links from jumping to the top of the page.
  document.querySelectorAll(".placeholder-link").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert(link.dataset.placeholder || "Replace this placeholder with your profile URL.");
    });
  });

  // Keep the footer year current automatically.
  document.getElementById("year").textContent = new Date().getFullYear();
});
