import React from "react";

// props will come from App.jsx
const ProductCard = ({ image, name, price, description }) => {
  // Event handler for Buy Now
  const handleBuyNow = () => {
    console.log("Buy Now clicked for product:", name);
  };

  return (
    <div style={styles.card}>
      {/* Product Image */}
      <img src={image} alt={name} style={styles.image} />

      {/* Product Name */}
      <h2>{name}</h2>

      {/* Description */}
      <p>{description}</p>

      {/* Price */}
      <p>
        <b>${price}</b>
      </p>

      {/* ✅ Buy Now Button */}
      <button style={styles.button} onClick={handleBuyNow}>
        Buy Now
      </button>
    </div>
  );
};

// Inline styles
const styles = {
  card: {
    width: "250px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "#fff",
    textAlign: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  button: {
    marginTop: "10px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
};

export default ProductCard;
