import { useState } from "react";

import BagContext from "./BagContext";

export default function BagProvider({children}) {
  const [bag, setBag] = useState(["info 1","info 1","info 1"])

  function addToBag(product) {
    setBag([...bag, product])
  }

  return (
    <BagContext.Provider value={{ bag, addToBag }}>
      {children}
    </BagContext.Provider>
  )
}
