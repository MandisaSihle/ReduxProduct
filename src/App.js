import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./containers/Header";
import ProductListing from "./containers/ProductListing";
import ProductDetails from "./containers/ProductDetails";

function AppContent() {
  const location = useLocation();

  return (
    <div style={{ backgroundColor: "#fff8fb", minHeight: "100vh" }}>
      {location.pathname === "/" && <Header />}

      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/product/:productId" element={<ProductDetails />} />
      </Routes>

      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          marginTop: "30px",
          backgroundColor: "#938c8e",
          fontWeight: "bold",
        }}
      >
        © StyleBloom | Copyright
      </footer>
    </div>
  );
}

function App() {
  return <AppContent />;
}

export default App;

