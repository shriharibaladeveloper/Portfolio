import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { FiSun, FiMoon } from "react-icons/fi";

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
};

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore storage errors */
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="#home" className="nav-brand" onClick={() => setMenu("home")}>
          Shri<span>.</span>
        </a>
        <div className="nav-right">
        <ul className="nav-menu">
          <li className={menu === "home" ? "active" : ""}>
            <a
              href="#home"
              className="anchor-link"
              onClick={() => setMenu("home")}
            >
              Home
            </a>
          </li>

          <li className={menu === "about" ? "active" : ""}>
            <a
              href="#about"
              className="anchor-link"
              onClick={() => setMenu("about")}
            >
              About
            </a>
          </li>

          <li className={menu === "projects" ? "active" : ""}>
            <a
              href="#projects"
              className="anchor-link"
              onClick={() => setMenu("projects")}
            >
              Projects
            </a>
          </li>

          <li className={menu === "tech" ? "active" : ""}>
            <a
              href="#tech"
              className="anchor-link"
              onClick={() => setMenu("tech")}
            >
              Skills
            </a>
          </li>

          <li className={menu === "services" ? "active" : ""}>
            <a
              href="#services"
              className="anchor-link"
              onClick={() => setMenu("services")}
            >
              Services
            </a>
          </li>

          <li className={menu === "experience" ? "active" : ""}>
            <a
              href="#experience"
              className="anchor-link"
              onClick={() => setMenu("experience")}
            >
              Experience
            </a>
          </li>

          <li className={menu === "education" ? "active" : ""}>
            <a
              href="#education"
              className="anchor-link"
              onClick={() => setMenu("education")}
            >
              Education
            </a>
          </li>

          <li className={menu === "contact" ? "active" : ""}>
            <a
              href="#contact"
              className="anchor-link"
              onClick={() => setMenu("contact")}
            >
              Contact
            </a>
          </li>
        </ul>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;