import React, { useEffect, useState } from "react";
import { BsMoonStars, BsSun } from "react-icons/bs";
import "./themetoggle.css";

const STORAGE_KEY = "theme";
const THEME_COLORS = { dark: "#1f1f38", light: "#f4f6fb" };
// The inline script in index.html has already set data-theme before first paint
// (the saved choice, else dark).
const getInitialTheme = () =>
  document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked (private mode etc.): the choice just won't be remembered.
    }
  };

  const nextLabel = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="theme__toggle"
      onClick={toggle}
      aria-label={`Switch to ${nextLabel} theme`}
      title={`Switch to ${nextLabel} theme`}
    >
      {theme === "dark" ? <BsSun /> : <BsMoonStars />}
    </button>
  );
};

export default ThemeToggle;
