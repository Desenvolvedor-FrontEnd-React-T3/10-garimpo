import { useContext } from "react";

import styles from "./header.module.css";

import ThemeContext from "../../../contexts/ThemeContext";

import ThemeButton from "../../atoms/ThemeButton";
import BagCount from "../../atoms/BagCount";

export default function Header() {
  const { theme } = useContext(ThemeContext);
  return (
    <header className={theme == "dark" ? styles.headerDark : styles.header}>
      <h1 className={styles.logo}>♻️ Garimpo</h1>

      <div className={styles.actions}>
        <ThemeButton />

        <BagCount />
      </div>
    </header>
  );
}
