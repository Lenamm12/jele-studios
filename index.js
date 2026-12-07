const LEGAL_ADDRESS = Object.freeze({
  name: "Lena Zeise",
  street: "Sofienstraße 36",
  cityLine: "66333 Völklingen",
});

function buildLegalAddressHtml() {
  return `${LEGAL_ADDRESS.name}<br />${LEGAL_ADDRESS.street}<br />${LEGAL_ADDRESS.cityLine}`;
}

function applyLegalAddress() {
  const addressTargets = document.querySelectorAll("[data-legal-address]");
  const addressHtml = buildLegalAddressHtml();

  addressTargets.forEach((target) => {
    target.innerHTML = addressHtml;
  });
}

function highlightCurrentNavigation() {
  const isContactConfirmation =
    window.location.pathname.endsWith("/kontakt-erfolgt.html");
  const currentPath = window.location.pathname
    .replace(/\/$/, "/index.html")
    .replace(/\/kontakt-erfolgt\.html$/, "/kontakt.html");

  document.querySelectorAll("header a[href], footer a[href]").forEach((link) => {
    const target = new URL(link.href);
    if (
      target.origin === window.location.origin &&
      target.pathname === currentPath
    ) {
      link.setAttribute(
        "aria-current",
        isContactConfirmation ? "location" : "page",
      );
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function setupNavigationToggle() {
  const toggle = document.querySelector(".toggle");
  const navigation = document.getElementById("nav");
  if (!toggle || !navigation) return;

  toggle.setAttribute("aria-controls", navigation.id);
  toggle.setAttribute("aria-expanded", "false");
  toggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  navigation.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navigation.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
  window.matchMedia("(max-width: 1000px)").addEventListener("change", () => {
    navigation.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
}

function revealSectionItems(section) {
  const items = section.querySelectorAll(".card, .overview .container > div");

  items.forEach((item, index) => {
    item.style.setProperty("--card-reveal-delay", `${index * 200}ms`);
    item.classList.add("is-visible");
  });
}

function setupCardRevealAnimations() {
  const sections = document.querySelectorAll("main > .section");

  if (sections.length === 0) {
    return;
  }

  document.body.classList.add("js-card-reveal");

  if (!("IntersectionObserver" in window)) {
    sections.forEach(revealSectionItems);
    return;
  }

  const scrollRoot = document.querySelector("main");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        revealSectionItems(entry.target);
        observer.unobserve(entry.target);
      });
    },
    {
      root: scrollRoot,
      threshold: 0.35,
    },
  );

  sections.forEach((section) => observer.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLegalAddress();
  highlightCurrentNavigation();
  setupNavigationToggle();
  setupCardRevealAnimations();
});
