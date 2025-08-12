// CartPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
    const navigate = useNavigate()
  return (
    <>
      <center>
        <div style={{ padding: "20px" }}>
          <h1>🛒 Your Cart</h1>
          <h2>Updated soon your cart</h2>
          <button
            onClick={() => navigate("/")}
            style={{
              backgroundColor: "green",
              width: "100px",
              height: "30px",
              margin: "15px",
              fontSize: "15px",
              fontWeight: "500",
            }}
          >
            Go to Home
          </button>
        </div>
      </center>
    </>
  );
};

export default CartPage;
