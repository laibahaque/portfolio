export type Theme = "light" | "dark";

const storageKey = "portfolio-theme";
const themeEvent = "portfolio:theme";

// Apply the saved theme before the first paint.
export const themeBootstrap = `try{var t=localStorage.getItem("${storageKey}");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t;else document.documentElement.dataset.theme="light"}catch(e){document.documentElement.dataset.theme="light"}`;

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(storageKey, theme); } catch { /* Storage may be unavailable. */ }
  window.dispatchEvent(new Event(themeEvent));
}

export function subscribeTheme(listener: () => void) {
  function storage(event: StorageEvent) {
    if (event.key !== storageKey && event.key !== null) return;
    document.documentElement.dataset.theme = event.newValue === "dark" ? "dark" : "light";
    listener();
  }
  window.addEventListener(themeEvent, listener);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(themeEvent, listener);
    window.removeEventListener("storage", storage);
  };
}
