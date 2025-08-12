import React from "react";
import { useNavigate } from "react-router-dom";
// import Navbar from "../Navbar/Navbar"
const SignupPage = () => {
  const navigate = useNavigate()
  return (
<>
{/* <Navbar/> */}
<div
      style={{
        height: "100vh",
        backgroundColor: "#f0f2f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "320px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Sign Up</h2>
        <form>
          <label
            htmlFor="name"
            style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Enter your name"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <label
            htmlFor="email"
            style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <label
            htmlFor="password"
            style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "20px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <button
            type="button"
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#28a745",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Sign Up
          </button>
        </form>
        
      </div>
      <button className="logbutton" onClick={()=>navigate("/loginPage")}>Go to login</button>
    </div>
    
</>
    
  );
};

export default SignupPage;
