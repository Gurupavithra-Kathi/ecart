import React from "react";
import { useState } from "react";
import handleAddToCart from "./handleAddToCart";
function Product(props) {
    // const [cart, setCart] = useState([]);
     const [liked, setLiked] = useState(false);
     const[notify,setNotify]=useState(false);
const toggleLike=()=>{
        const newLiked = !liked;
setLiked(!liked);
setNotify(true);
setTimeout(()=>{
setNotify(false)
},1000)
props.onWishList({
     name: props.name,
            description: props.description,
            bestseller_img: props.bestseller_img,
            price: props.price,
            liked:newLiked
})
};
    const addToCart = () => {

        props.onAddToCart({
            name: props.name,
            description: props.description,
            bestseller_img: props.bestseller_img,
            price: props.price
        })
    }
    return <>
        <div className="bestseller_container">
            <div className="bestseller_img">
                <img src={props.bestseller_img}></img>
            </div>
            <div className="bestseler_desc">
                <h1>{props.name}</h1>
                <p>{props.description}</p>
                <p>Rs.{props.price}</p>
                <div className="wrap_cart_wishlist">
                    <div className="wrap_cart_wishlist_item">
                        <button style={{ margin: "5px" }} onClick={addToCart}>Add To Cart&rarr;</button>
                        </div>
                        <div className="wrap_cart_wishlist_item heart_icon" onClick={toggleLike}>
                            <span><svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill={liked?"red":"black"}
                        >
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg></span></div>
               </div>
              
             { notify&&  (<div className="notify_wishlist">
              {liked?"Item Wishlisted":"removed from Wishlist"}
                </div>)}
            </div>
        </div>
    </>
}
export default Product;