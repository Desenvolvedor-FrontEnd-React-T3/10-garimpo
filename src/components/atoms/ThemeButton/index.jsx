import { useContext } from "react";

import styles from "./theme-button.module.css";

import ThemeContext from "../../../contexts/ThemeContext";

export default function ThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button className={styles.button} onClick={toggleTheme}>
      {theme == "dark" ? "☀️ Claro" : "🌙 Escuro"}
    </button>
  );
}
