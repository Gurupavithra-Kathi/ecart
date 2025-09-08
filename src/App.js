

import './component/Headerstyles.css';
import Header from './component/Header';
import Banner from './component/Banner';
import AboutUs from './component/AboutUs';
import Bestsellers from './component/Bestsellers';
import Download from './component/Download';
import { useState } from 'react';
import Cart from './component/Cart';
import WishList from './component/WishList';
import Contact from './component/Contact';
import Testimonial from './component/Testimonial';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import handleAddToCart from './component/handleAddToCart';
function App() {

  const [cart, setCart] = useState([]);
  const [wishlist, setwishlist] = useState([]);
  const [activescreen,setActiveScreen]=useState("home");
  const handleAddToCart = (product) => {
    setCart(prevCart => [...prevCart, product]);
    console.log(cart.length);
  }
  const handleWishList = (product) => {
    setwishlist(prevWishList => [...prevWishList, product]);
    console.log(wishlist);
    // console.log(object)
  }
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  return (

    <div className="App">
      <>
        <Header setActiveScreen={setActiveScreen}handleAddToCart={handleAddToCart} cart={cart} handleWishList={handleWishList} wishlist={wishlist}  />
       

        {activescreen === "cart" ? (
          <Cart items={cart} />

        ) :
        activescreen === "wishlist" ? (
          <WishList wishitems={wishlist} />

        ) :(
          <>

            <Banner />
            <AboutUs />
            <Bestsellers onAddToCart={handleAddToCart} onWishList={handleWishList} cart={cart}/>
            <Download />
             <Testimonial />
           <Contact />
          
          </>)}


      </>
    </div>
  );
}

export default App;
