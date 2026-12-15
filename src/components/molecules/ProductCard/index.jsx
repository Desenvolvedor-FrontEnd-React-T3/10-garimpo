import { useContext } from "react";

import styles from "./product-card.module.css";

import BagContext from "../../../contexts/BagContext";
import ThemeContext from "../../../contexts/ThemeContext";

export default function ProductCard({ product }) {
  const { bag, addToBag, removeFromBag } = useContext(BagContext);
  const { theme } = useContext(ThemeContext);

  const pieceInBag = bag.find((item) => {
    return item.id == product.id;
  });

  // console.log(pieceInBag)

  const isInBag = pieceInBag != undefined;

  function handleClick() {
    if (isInBag) {
      removeFromBag(product.id);
    } else {
      addToBag(product);
    }
  }

  return (
    <article className={theme == "dark" ? styles.cardDark : styles.card}>
      <span className={styles.emoji}>{product.emoji}</span>
      <h3 className={styles.name}>{product.name}</h3>
      <p className={styles.size}>{product.size}</p>
      <p className={styles.price}>{product.price}</p>

      <button
        className={isInBag ? styles.added : styles.button}
        onClick={handleClick}
      >
        {isInBag ? "Remover da sacola" : "Adicionar à sacola"}
      </button>
    </article>
  );
}
