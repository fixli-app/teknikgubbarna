const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealItems.length > 0 && "IntersectionObserver" in window && !prefersReducedMotion) {
  document.documentElement.classList.add("motion-ready");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
}

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const cookieNoticeKey = "teknikgubbarna-cookie-notice-dismissed";
let cookieNoticeDismissed = false;

try {
  cookieNoticeDismissed = localStorage.getItem(cookieNoticeKey) === "true";
} catch (error) {
  console.warn("Kunde inte läsa cookieinformationens sparade status.", error);
}

if (!cookieNoticeDismissed) {
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith("en");
  const cookieCopy = isEnglish
    ? {
        region: "Cookie information",
        title: "Cookies & local storage",
        message: "We have chosen not to use analytics or marketing cookies to respect your privacy and security. We only store locally that you have closed this notice.",
        policy: "Read our cookie policy",
        dismiss: "Close"
      }
    : {
        region: "Information om cookies",
        title: "Cookies & lokal lagring",
        message: "Vi har valt bort analys- och marknadsföringscookies för att värna din integritet, säkerhet och ditt privatliv. Vi sparar bara lokalt att du stängt meddelandet.",
        policy: "Läs vår cookiepolicy",
        dismiss: "Stäng"
      };
  const cookieNotice = document.createElement("aside");
  cookieNotice.className = "cookie-notice";
  cookieNotice.setAttribute("role", "region");
  cookieNotice.setAttribute("aria-label", cookieCopy.region);
  cookieNotice.setAttribute("aria-live", "polite");
  cookieNotice.innerHTML = `
    <div class="cookie-notice__copy">
      <p class="cookie-notice__label">${cookieCopy.title}</p>
      <p>${cookieCopy.message}</p>
      <a href="${isEnglish ? "/cookie-policy-en.html" : "/cookiepolicy.html"}">${cookieCopy.policy}</a>
    </div>
    <button class="cookie-notice__dismiss" type="button">${cookieCopy.dismiss}</button>
  `;

  cookieNotice.querySelector(".cookie-notice__dismiss").addEventListener("click", () => {
    try {
      localStorage.setItem(cookieNoticeKey, "true");
    } catch (error) {
      console.warn("Kunde inte spara att cookieinformationen stängts.", error);
    }

    cookieNotice.remove();
  });

  document.body.append(cookieNotice);
}
