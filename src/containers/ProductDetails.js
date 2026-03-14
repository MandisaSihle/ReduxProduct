import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { selectedProduct, removeSelectedProduct } from "../redux/actions/ProductActions";

function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector((state) => state.allProducts.products);
  const product = useSelector((state) => state.product);

  useEffect(() => {
    const selectedItem = products.find((item) => item.id === Number(productId));
    if (selectedItem) {
      dispatch(selectedProduct(selectedItem));
    }

    return () => {
      dispatch(removeSelectedProduct());
    };
  }, [dispatch, productId, products]);

  const handleBuyNow = () => {
    alert(`You selected to buy: ${product.title}`);
  };

  if (!product || !product.id) {
    return <div style={{ padding: "40px" }}>Loading...</div>;
  }

  return (
    <div
      style={{
        backgroundColor: "#f3f3f3",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "40px",
          alignItems: "center",
          padding: "50px 70px 20px 70px",
          flex: "1",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              maxWidth: "700px",
              maxHeight: "760px",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            minHeight: "500px",
          }}
        >
          <h1
            style={{
              fontSize: "56px",
              fontWeight: "700",
              color: "#222831",
              lineHeight: "1.2",
              marginBottom: "28px",
            }}
          >
            {product.title}
          </h1>

          <p
            style={{
              fontSize: "26px",
              color: "#8a7c6f",
              textTransform: "uppercase",
              marginBottom: "24px",
              letterSpacing: "0.5px",
            }}
          >
            {product.category}
          </p>

          <p
            style={{
              fontSize: "36px",
              color: "#1f2937",
              marginBottom: "18px",
            }}
          >
            $ {product.price}
          </p>

          {product.rating && (
            <p
              style={{
                fontSize: "16px",
                color: "#374151",
                marginBottom: "22px",
              }}
            >
              ({product.rating.count})
            </p>
          )}

          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.7",
              color: "#1f2937",
              maxWidth: "760px",
              marginBottom: "26px",
            }}
          >
            {product.description}
          </p>

          <button
            onClick={handleBuyNow}
            style={{
              width: "130px",
              padding: "12px 18px",
              backgroundColor: "#1f2937",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              cursor: "pointer",
              marginBottom: "40px",
            }}
          >
            Buy Now
          </button>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "20px",
            }}
          >
            <button
              onClick={() => navigate("/")}
              style={{
                padding: "12px 20px",
                backgroundColor: "#6b7280",
                color: "white",
                border: "none",
                borderRadius: "6px",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              ← Home
            </button>
          </div>
        </div>
      </div>

      <footer
        style={{
          textAlign: "center",
          borderTop: "1px solid #6b7280",
          padding: "14px 20px",
          fontSize: "18px",
          backgroundColor: "#f3f3f3",
        }}
      >
        © StyleBloom | All rights reserved.
      </footer>
    </div>
  );
}

export default ProductDetails;

