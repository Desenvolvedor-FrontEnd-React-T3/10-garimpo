import { useState } from "react";

import BagContext from "./BagContext";

export default function BagProvider({ children }) {
  const [bag, setBag] = useState([]);

  function addToBag(product) {
    setBag([...bag, product]);
  }

  function removeFromBag(id) {
    setBag(
      bag.filter((item) => {
        return item.id != id;
      }),
    );
  }

  return (
    <BagContext.Provider value={{ bag, addToBag, removeFromBag }}>
      {children}
    </BagContext.Provider>
  );
}
