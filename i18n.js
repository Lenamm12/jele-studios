(function initializeLocalization() {
  const supportedLocales = ["de", "en"];
  const storageKey = "jele-studios.locale";
  const queryLocale = new URLSearchParams(window.location.search).get("lang");
  let savedLocale;
  try {
    savedLocale = window.localStorage.getItem(storageKey);
  } catch {
    // Language URLs also work when browser storage is unavailable.
  }
  const browserLocale = (navigator.languages || [navigator.language])
    .map((language) => language?.split("-")[0])
    .find((language) => supportedLocales.includes(language));
  const locale = [queryLocale, savedLocale, browserLocale, "de"].find((language) =>
    supportedLocales.includes(language),
  );
  document.documentElement.lang = locale;
  try {
    window.localStorage.setItem(storageKey, locale);
  } catch {
    // Internal links retain the selected language without browser storage.
  }

  function translate(key, values = {}, sourceText) {
    const text =
      window.SITE_TEXTS[locale]?.[key] ?? window.SITE_TEXTS.de[key] ?? sourceText;
    if (text === undefined) {
      console.warn(`Missing translation: ${locale}.${key}`);
      return key;
    }
    return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }

  function localize(value) {
    return typeof value === "string" ? value : value?.[locale] ?? value?.de ?? "";
  }

  function languageUrl(href, language = locale) {
    const url = new URL(href, document.baseURI);
    if (
      url.origin === window.location.origin &&
      (url.pathname.endsWith(".html") || url.pathname.endsWith("/"))
    ) {
      url.searchParams.set("lang", language);
    }
    return url.href;
  }

  function translateDocument() {
    const hasSourceText =
      document.documentElement.hasAttribute("data-i18n-source");
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const sourceText = hasSourceText ? element.textContent.trim() : undefined;
      element.textContent = translate(element.dataset.i18n, {}, sourceText);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      element.innerHTML = translate(element.dataset.i18nHtml);
    });
    for (const attribute of ["placeholder", "alt", "aria-label", "content"]) {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((element) => {
        const sourceText = hasSourceText
          ? element.getAttribute(attribute)
          : undefined;
        element.setAttribute(
          attribute,
          translate(
            element.getAttribute(`data-i18n-${attribute}`),
            {},
            sourceText,
          ),
        );
      });
    }
    document.querySelectorAll("a[href]").forEach((link) => {
      if (!link.getAttribute("href").startsWith("#")) {
        link.href = languageUrl(link.href);
      }
    });
  }

  function createLanguageButton() {
    const navigation = document.getElementById("nav");
    if (!navigation) return;
    const targetLocale = locale === "de" ? "en" : "de";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "languageButton";
    button.lang = targetLocale;
    button.setAttribute("aria-label", translate("language.switch"));
    button.title = translate("language.switch");
    button.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9"></circle>
        <ellipse cx="12" cy="12" rx="4" ry="9"></ellipse>
        <path d="M3 12h18M5 6.5h14M5 17.5h14"></path>
      </svg>
      <span aria-hidden="true">${targetLocale.toUpperCase()}</span>
    `;
    button.addEventListener("click", () => {
      window.location.assign(languageUrl(window.location.href, targetLocale));
    });
    navigation.insertBefore(button, navigation.querySelector(".mobile-only"));
  }

  window.SITE_I18N = Object.freeze({
    locale,
    translate,
    localize,
    languageUrl,
  });
  document.addEventListener("DOMContentLoaded", () => {
    translateDocument();
    createLanguageButton();
  });
})();
