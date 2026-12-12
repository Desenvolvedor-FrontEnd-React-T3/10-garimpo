import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>♻️ Garimpo</h1>

      <div className={styles.actions}>
        <button>🌙 Escuro</button>

        <p>🛍️</p>
      </div>
    </header>
  );
}
