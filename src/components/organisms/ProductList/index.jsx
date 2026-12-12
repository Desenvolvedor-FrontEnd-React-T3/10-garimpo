import styles from "./product-list.module.css";

import products from "../../../data/products";

import ProductCard from "../../molecules/ProductCard";

export default function ProductList() {
  return (
    <section className={styles.list}>
      <h2 className={styles.title}>Peças garimpadas</h2>

      <div className={styles.cards}>
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
