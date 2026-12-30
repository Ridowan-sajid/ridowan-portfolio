// Mobile navigation toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-nav");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });
}

// Copy email helper
const copyButton = document.querySelector("#copy-email");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const email = copyButton.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyButton.textContent = "Email Copied";
    } catch {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      copyButton.textContent = "Email Copied";
    }

    window.setTimeout(() => {
      copyButton.textContent = "Copy Email";
    }, 2000);
  });
}

// EmailJS contact form submission
const contactForm = document.querySelector("#contact-form");
const contactSubmit = document.querySelector("#contact-submit");
const formStatus = document.querySelector("#form-status");

// EmailJS public (browser-safe) configuration
const EMAILJS_SERVICE_ID = "service_ayvi4ir";
const EMAILJS_TEMPLATE_ID = "template_59c0qtf";
const EMAILJS_PUBLIC_KEY = "LUBAQP2YwkrmTGM4O";

if (contactForm && contactSubmit && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Honeypot: silently ignore bots without sending anything.
    const honeypot = contactForm.querySelector('[name="bot-field"]');
    if (honeypot && honeypot.value) return;

    formStatus.hidden = true;
    formStatus.className = "form-status";
    contactSubmit.disabled = true;
    contactSubmit.textContent = "Sending...";

    try {
      if (!window.emailjs) {
        throw new Error("EmailJS SDK failed to load");
      }

      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const inquiry = String(data.get("inquiry") || "General Inquiry").trim();
      const message = String(data.get("message") || "").trim();

      // Template variables expected by the EmailJS template:
      // user_name, user_email, subject, message
      await window.emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          user_name: name,
          user_email: email,
          subject: `Portfolio inquiry: ${inquiry}`,
          message,
          inquiry,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      contactForm.reset();
      formStatus.textContent = "Thanks! Your message has been sent. I'll get back to you soon.";
      formStatus.classList.add("success");
      formStatus.hidden = false;
    } catch (error) {
      console.error("Contact form submission failed:", error);
      formStatus.textContent =
        "Could not send right now. Please email sajidridowan7@gmail.com directly.";
      formStatus.classList.add("error");
      formStatus.hidden = false;
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.textContent = "Send Message";
    }
  });
}

// Dynamic copyright year
const yearEl = document.querySelector("#year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Active nav link on scroll
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll("#primary-nav a");

if ("IntersectionObserver" in window && sections.length && navItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-20% 0px -65% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}
