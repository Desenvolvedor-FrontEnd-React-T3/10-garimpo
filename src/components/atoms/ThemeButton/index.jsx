import styles from "./theme-button.module.css";

export default function ThemeButton() {
  const theme = "light";

  return (
    <button className={styles.button}>
      {theme == "dark" ? "☀️ Claro" : "🌙 Escuro"}
    </button>
  );
}
