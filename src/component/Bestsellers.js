import React from "react";
import Product from "./Product";
import productoneimg from "../product1.png";
import producttwoimg from "../wallet.png";
import productthreeimg from "../fruits.png";
import productfourimg from "../flat-hill.png";
import productfiveimg from "../wallet.png";
// import handleAddToCart from "./handleAddToCart";
// import handleAddToCart from "../App.js";

function Bestsellers(props){
    return<>
<h1 style={{textAlign:"center"}}>Shop Our Best Sellers</h1>
<div className="best_sellers_container">
    <div>
    <Product name="Fresh Juice" description="description" bestseller_img={productoneimg} price={200} onAddToCart={props.onAddToCart} onWishList={props.onWishList} /></div>
      <Product name="Wallet" description="Black" bestseller_img={producttwoimg} price={900} onAddToCart={props.onAddToCart} onWishList={props.onWishList}/>
        <Product name="Bag" description="White" bestseller_img={productthreeimg} price={290} onAddToCart={props.onAddToCart} onWishList={props.onWishList}/>
          <Product name="heels" description="Grey" bestseller_img={productfourimg} price={900}onAddToCart={props.onAddToCart} onWishList={props.onWishList} />
            <Product name="Wallet" description="Pink" bestseller_img={productfiveimg} price={1200} onAddToCart={props.onAddToCart} onWishList={props.onWishList}/>
   </div>
    </>
}
export default Bestsellers;