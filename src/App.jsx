import React from "react";
import ProductCard from "./components/ProductCard"; // ✅ use your new component

const products = [
  {
    image: "https://static.toiimg.com/photo/112611465/112611465.jpg",
    name: "Snake Plant",
    price: 15.99,
    description: "Low-maintenance indoor plant that purifies the air.",
  },
  {
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFHMB_XIR2ay4SXK5saozi5Tbr8W4_GY_NCQ&s",
    name: "Monstera Deliciosa",
    price: 25.0,
    description: "Tropical plant with big split leaves, perfect for décor.",
  },
  {
    image:
      "https://planetdesert.com/cdn/shop/collections/Untitled_design_10.png?v=1682545649",
    name: "Mini Cactus",
    price: 9.99,
    description: "Cute cactus for desks and small spaces.",
  },
  {
    image:
      "https://cdn.mos.cms.futurecdn.net/qYNPupRnspGWPF4886Z7hB-1200-80.jpg",
    name: "Peace Lily",
    price: 20.99,
    description: "Elegant plant with white flowers, thrives indoors.",
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUIYruzNuuP7bP1EfoF2JyayQAHN_zlNGlPA&s",
    name: "ZZ Plant",
    price: 18.99,
    description: "Hardy plant that survives with little water and light.",
  },
  {
    image:
      "https://abeautifulmess.com/wp-content/uploads/2023/06/rubbertree-10.jpg",
    name: "Rubber Plant",
    price: 30.99,
    description: "Glossy-leaf plant that grows tall indoors.",
  },
];

const App = () => {
  return (
    <div style={styles.container}>
      <h1 style={{ textAlign: "center" }}>Plantiptoe</h1>
      <div style={styles.grid}>
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  },
};

export default App;
