import { useEffect, useState } from "react";

function getStartTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch {
    // storage is blocked, so use the device setting
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getStartTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const next = theme === "dark" ? "light" : "dark";

  function toggle() {
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // the choice lasts for this visit only
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="absolute right-4 top-4 z-20 rounded-full bg-black/50 px-4 py-2 text-sm text-white backdrop-blur transition active:scale-95"
    >
      {next === "light" ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}

export default ThemeToggle;