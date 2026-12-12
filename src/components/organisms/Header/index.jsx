import styles from "./header.module.css";

import ThemeButton from "../../atoms/ThemeButton";
import BagCount from "../../atoms/BagCount";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>♻️ Garimpo</h1>

      <div className={styles.actions}>
        <ThemeButton />

        <BagCount />
      </div>
    </header>
  );
}
