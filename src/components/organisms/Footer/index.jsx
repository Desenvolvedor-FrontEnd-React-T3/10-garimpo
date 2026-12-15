import { useContext } from "react";

import styles from "./footer.module.css";

import BagContext from "../../../contexts/BagContext";

export default function Footer() {
  const { bag } = useContext(BagContext);

  return (
    <footer className={styles.footer}>
      ♻️ Garimpo · Peças na sacola: {bag.length}
    </footer>
  );
}
