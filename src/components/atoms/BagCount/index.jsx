import { useContext } from "react";

import styles from "./bag-count.module.css";

import BagContext from "../../../contexts/BagContext"

export default function BagCount() {
  const { bag } = useContext(BagContext)

  return <span className={styles.count}>🛍️ {bag.length}</span>;
}
