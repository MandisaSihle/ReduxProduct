import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function ProductComponent() {
  const products = useSelector((state) => state.allProducts.products);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
        padding: "20px 40px",
      }}
    >
      {products.map((product) => {
        const { id, title, image, price, category } = product;

        return (
          <div
            key={id}
            style={{
              backgroundColor: "white",
              border: "1px solid #7a7979",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              textAlign: "center",
              minHeight: "420px",
            }}
          >
            <Link to={`/product/${id}`} style={{ textDecoration: "none", color: "black" }}>
              <img
                src={image}
                alt={title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "contain",
                  borderRadius: "8px",
                  backgroundColor: "#fff",
                }}
              />

              <h3 style={{ marginTop: "12px", fontSize: "18px", minHeight: "50px" }}>{title}</h3>
              <p style={{ textTransform: "capitalize" }}>{category}</p>
              <p style={{ fontWeight: "bold", color: "#757374" }}>${price}</p>
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export default ProductComponent;

