import { useContext } from "react";

import styles from "./page-layout.module.css";

import ThemeContext from "../../../contexts/ThemeContext";

export default function PageLayout({ children }) {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme == "dark" ? styles.pageDark : styles.page}>
      {children}
    </div>
  );
}
