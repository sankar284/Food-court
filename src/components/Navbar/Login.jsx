
import React from "react";
import {useNavigate} from "react-router-dom"
const LoginPage = () => {
  const navigate = useNavigate()
  return (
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
          width: "300px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>
        <form>
          <label
            htmlFor="email"
            style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter email"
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
            placeholder="Enter password"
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
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </button>
        </form>
      </div>
      <button onClick={()=>navigate("/")} className="homebutton">Go to Home</button>
    </div>
  );
};

export default LoginPage;
