import styles from "./product-card.module.css";

export default function ProductCard() {
  return (
    <article className={styles.card}>
      <span className={styles.emoji}>⚠️</span>
      <h3 className={styles.name}>Nome do Produto</h3>
      <p className={styles.size}>Tamanho G</p>
      <p className={styles.price}>R$ 500</p>

      <button className={styles.button}>Adicionar à sacola</button>
    </article>
  );
}
