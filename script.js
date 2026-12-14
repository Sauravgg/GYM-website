(() => {
  "use strict";
  const menuButton = document.querySelector(".ham-burger");
  const navigation = document.querySelector("header .nav");

  function setMenuOpen(open) {
    if (!menuButton || !navigation) return;
    menuButton.classList.toggle("active", open);
    navigation.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }

  if (menuButton && navigation) {
    menuButton.setAttribute("role", "button");
    menuButton.setAttribute("tabindex", "0");
    menuButton.setAttribute("aria-controls", "site-navigation");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.id = "site-navigation";
    menuButton.addEventListener("click", () => setMenuOpen(!navigation.classList.contains("open")));
    menuButton.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setMenuOpen(!navigation.classList.contains("open"));
      }
    });
    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });
  }

  const accordions = Array.from(document.querySelectorAll(".accordian-container"));
  function setAccordion(container, open) {
    container.classList.toggle("active", open);
    const head = container.querySelector(".head");
    const body = container.querySelector(".body");
    const icon = head && head.querySelector(".fa");
    if (head) head.setAttribute("aria-expanded", String(open));
    if (body) body.hidden = !open;
    if (icon) {
      icon.classList.toggle("fa-angle-down", open);
      icon.classList.toggle("fa-angle-up", !open);
    }
  }
  accordions.forEach((container, index) => {
    const head = container.querySelector(".head");
    const body = container.querySelector(".body");
    if (!head || !body) return;
    head.setAttribute("role", "button");
    head.setAttribute("tabindex", "0");
    head.setAttribute("aria-controls", `service-detail-${index}`);
    body.id = `service-detail-${index}`;
    setAccordion(container, container.classList.contains("active"));
    const toggle = () => {
      const shouldOpen = !container.classList.contains("active");
      accordions.forEach((item) => setAccordion(item, item === container && shouldOpen));
    };
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
      if (history.replaceState) history.replaceState(null, "", targetId);
      document.querySelectorAll("header .nav a").forEach((item) => item.classList.toggle("active", item === link));
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const status = document.getElementById("contactStatus");
      if (status) status.textContent = "Thanks! This front-end demo does not send messages yet. Connect a backend to receive enquiries.";
      contactForm.reset();
    });
  }

  if (window.WOW) new WOW({animateClass: "animated", offset: 0}).init();
})();
