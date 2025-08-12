import React, { useState } from "react";
import foodData from "./foodData.json";
import Navbar from "./Navbar/Navbar";

const Bodypage = ({addToCart,search,cart}) => {

 const filteredData = foodData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase().trim())
  );


  return (
    <>
      <div className="itemPage">
        {filteredData.length === 0 ? (
          <p>Items not found</p>
        ) : (
          filteredData.map((item) => (
            <div
              className="card"
              key={item.id}
              style={{
                width: "250px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "10px",
                textAlign: "center",
                margin: "10px",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h4>Name: {item.name}</h4>
              <p>Price: 💰₹{item.price}</p>
              <p>Location: 📍{item.location}</p>
              <p>Rating: ⭐{item.rating}</p>
              <button
                className="button"
                onClick={addToCart}
                style={{
                  marginTop: "10px",
                  padding: "8px ",
                  border: "none",
                  borderRadius: "5px",
                  backgroundColor: "#28a745",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>

    </>
  );
};

export default Bodypage;
