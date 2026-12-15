import { useContext } from "react";

import styles from "./footer.module.css";

import BagContext from "../../../contexts/BagContext";
import ThemeContext from "../../../contexts/ThemeContext";

export default function Footer() {
  const { bag } = useContext(BagContext);
  const { theme } = useContext(ThemeContext);

  return (
    <footer className={theme == "dark" ? styles.footerDark : styles.footer}>
      ♻️ Garimpo · Peças na sacola: {bag.length}
    </footer>
  );
}
