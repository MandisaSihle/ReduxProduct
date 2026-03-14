import React from "react";
import banner from "../assets/images/images.jpg";

function Header() {
  return (
    <div>
      <nav
        style={{
          backgroundColor: "#1f2933",
          padding: "16px 28px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <span style={{ fontSize: "38px", color: "white", lineHeight: "1" }}>🛍️</span>
        <span
          style={{
            fontSize: "28px",
            fontWeight: "700",
            color: "white",
            letterSpacing: "0.3px",
          }}
        >
          StyleBloom
        </span>
      </nav>

      <div
        style={{
          width: "100%",
          backgroundColor: "#ffffff",
        }}
      >
        <img
          src={banner}
          alt="banner"
                style={{
            width: "100%",
            height: "auto",
            maxHeight: "420px",
            objectFit: "contain",
            display: "block",
          }}

        />
      </div>

      <h2
        style={{
          textAlign: "center",
          marginTop: "55px",
          marginBottom: "30px",
          color: "#1f2933",
          fontSize: "64px",
          fontWeight: "700",
          letterSpacing: "1px",
        }}
      >
        ALL PRODUCTS
      </h2>
    </div>
  );
}

export default Header;
