import styles from "./bag-count.module.css";

export default function BagCount() {
  const bag = [];

  return <span className={styles.count}>🛍️ {bag.length}</span>;
}
