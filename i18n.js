/**
 * i18n module for VectorSense.
 * Provides locale detection, translation lookup, and Alpine store integration.
 */

const STORAGE_KEY = "locale";
const SUPPORTED_LOCALES = ["en", "uk"];

function getPreferredLocale() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && SUPPORTED_LOCALES.includes(saved)) return saved;

  const browserLang = navigator.language || navigator.languages?.[0] || "en";
  return browserLang.toLowerCase().startsWith("uk") ? "uk" : "en";
}

function setDocumentLang(locale) {
  document.documentElement.lang = locale;
}

function setPageTitle(locale) {
  const title = LOCALES[locale]?.pageTitle || LOCALES.en.pageTitle;
  document.title = title;
}

function format(template, ...args) {
  return template.replace(/\{(\d+)\}/g, (_, i) => String(args[Number(i)] ?? ""));
}

function createT(locale) {
  return function t(key, ...args) {
    const strings = LOCALES[locale] ?? LOCALES.en;
    const value = strings[key];

    if (value === undefined) return key;
    if (Array.isArray(value)) return value;

    return args.length > 0 ? format(value, ...args) : value;
  };
}

function initI18n() {
  const locale = getPreferredLocale();
  setDocumentLang(locale);

  const store = {
    locale,
    t: createT(locale),
    setLocale(newLocale) {
      if (!SUPPORTED_LOCALES.includes(newLocale)) return;

      this.locale = newLocale;
      this.t = createT(newLocale);

      localStorage.setItem(STORAGE_KEY, newLocale);
      setDocumentLang(newLocale);
      setPageTitle(newLocale);

      window.location.reload();
    },
  };

  setPageTitle(locale);

  document.addEventListener("alpine:init", () => {
    Alpine.store("i18n", store);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initI18n);
} else {
  initI18n();
}
