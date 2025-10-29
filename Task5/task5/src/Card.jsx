import React from "react";
import "./Card.css"; // external CSS file

function Card({ name, price, description }) {
  // Inline styles (for background color)
  const cardStyle = {
    backgroundColor: "#f0f8ff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  };

  return (
    <div className="card" style={cardStyle}>
      <h2 className="product-name">{name}</h2>
      <p className="product-price">💰 Price: ₹{price}</p>
      <p className="product-description">{description}</p>
    </div>
  );
}

export default Card;