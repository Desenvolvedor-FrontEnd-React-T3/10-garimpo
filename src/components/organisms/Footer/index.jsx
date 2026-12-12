import styles from "./footer.module.css";

export default function Footer() {
  const bag = [];
  return (
    <footer className={styles.footer}>
      ♻️ Garimpo · Peças na sacola: {bag.length}
    </footer>
  );
}
