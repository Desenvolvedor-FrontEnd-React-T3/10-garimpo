import styles from "./product-card.module.css";

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <span className={styles.emoji}>{product.emoji}</span>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.size}>{product.size}</p>
      <p className={styles.price}>{product.price}</p>

      <button className={styles.button}>Adicionar à sacola</button>
    </article>
  );
}
