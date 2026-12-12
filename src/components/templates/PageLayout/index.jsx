import styles from "./page-layout.module.css";

export default function PageLayout({ children }) {
  const theme = "light";

  return (
    <div className={theme == "dark" ? styles.pageDark : styles.page}>
      {children}
    </div>
  );
}
