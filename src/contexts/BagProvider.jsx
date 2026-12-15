import { useState } from "react";

import BagContext from "./BagContext";

export default function BagProvider({children}) {
  const [bag, setBag] = useState([{ id: 4, name: "Bolsa de couro", size: "Único", price: 75, emoji: "👜" }])

  function addToBag(product) {
    setBag([...bag, product])
  }

  return (
    <BagContext.Provider value={{ bag, addToBag }}>
      {children}
    </BagContext.Provider>
  )
}
