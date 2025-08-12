import React, { useState } from 'react'
import Navbar from './Navbar/Navbar'
import Bodypage from './Bodypage'
import Footer from './Footer'

const LandingPage = ({cart,setCart}) => {
     const [search, setSearch] = useState("");

  
    const searchHandler = (e) => {
      setSearch(e.target.value);
    };
  
    const addToCart = (item) => {
      setCart([...cart, item]);
    };
  return (
    <>
      <Navbar searchHandler={searchHandler} cart={cart} addToCart={addToCart} />
      <Bodypage search={search} addToCart={addToCart} cart={cart}/>
      <Footer/>
    </>
  )
}

export default LandingPage