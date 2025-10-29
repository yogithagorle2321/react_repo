import React from "react";
import Card from "./Card";

function App() {
  const product = {
    name: "Wireless Headphones",
    price: 2499,
    description: "High-quality Bluetooth headphones with noise cancellation."
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>🛍 Product Card</h1>
      <Card
        name={product.name}
        price={product.price}
        description={product.description}
      />
    </div>
  );
}

export default App;