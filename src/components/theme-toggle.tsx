"use client";

import { useEffect, useState } from "react";

// Light / black switch. The choice is saved in this browser; with no choice the site follows the system.
// The <head> script in layout.tsx sets data-theme before paint, so there is no flash.
const KEY = "solox-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSys = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(KEY); } catch {}
      if (saved) return;
      document.documentElement.dataset.theme = mq.matches ? "dark" : "light";
      setDark(mq.matches);
    };
    mq.addEventListener("change", onSys);
    return () => mq.removeEventListener("change", onSys);
  }, []);

  const flip = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch {}
    setDark(!dark);
  };
  const label = dark ? "Switch to light mode" : "Switch to black mode";

  return (
    <button type="button" className="mb-theme" onClick={flip} aria-label={label} title={label} aria-pressed={!!dark}>
      {/* sun shows in black mode, moon in light mode (CSS picks by data-theme, so the first paint is right too) */}
      <svg className="i-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      <svg className="i-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" /></svg>
    </button>
  );
}
