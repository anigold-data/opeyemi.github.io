const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const filterButtons = document.querySelectorAll(".filter-tab");
const projects = document.querySelectorAll(".project");
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (menuToggle && navigation) {
  function closeMenu() {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "Close" : "Menu";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    projects.forEach((project) => {
      const matchesFilter =
        filter === "all" || project.dataset.category.split(" ").includes(filter);

      project.classList.toggle("is-hidden", !matchesFilter);
    });
  });
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.setAttribute("aria-selected", "false"));
    panels.forEach((panel) => {
      panel.hidden = true;
    });

    tab.setAttribute("aria-selected", "true");
    document.getElementById(tab.getAttribute("aria-controls")).hidden = false;
  });
});

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');

    formMessage.textContent = "Sending your message…";
    formMessage.classList.remove("is-error");
    form.setAttribute("aria-busy", "true");
    submitButton.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed");
      }

      form.reset();
      formMessage.textContent = "Thanks, your message has been sent.";
    } catch (error) {
      formMessage.textContent = "Sorry, your message could not be sent. Please try again or email me directly.";
      formMessage.classList.add("is-error");
    } finally {
      form.removeAttribute("aria-busy");
      submitButton.disabled = false;
    }
  });
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
