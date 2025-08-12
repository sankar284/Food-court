// Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ searchHandler, cart,addToCart }) => {
  const navigate = useNavigate();
  return (
    <div className="nav">
      <div className="title">Food Court🍽️</div>
      <div className="search">
        <input
          type="text"
          placeholder="Search for food....                 🔍"
          onChange={searchHandler}
        />
      </div>
      <div
        className="cart"
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigate("/cartPage");
        }}
      >
        🛒 Cart Items : {cart.length}
      </div>
      <div className="user">
        <button className="sign" onClick={() => navigate("/signupPage")}>
          SignIn
        </button>
        <button className="log" onClick={() => navigate("/loginPage")}>
          LogIn
        </button>
      </div>
    </div>
  );
};

export default Navbar;
