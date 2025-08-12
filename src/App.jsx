import React, { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Navbar/Login";
import Signup from "./components/Navbar/signup";
import CartPage from "./components/CartPage";
import LandingPage from "./components/LandingPage";

const App = () => {
   const [cart, setCart] = useState([]);
  return (
    <>
    
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage cart={cart} setCart={setCart} />} />
          <Route path="/loginPage" element={<Login />} />
          <Route path="/signupPage" element={<Signup />} />
          <Route path="/cartPage" element={<CartPage cart={cart}/>} />

        </Routes>
      </Router>
    </>
  );
};

export default App;
