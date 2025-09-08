import React from "react";
// import './component/Headerstyles.css';
// import { useNavigate } from "react-router-dom";

function Cart(props){
  
    return<>
    
       <h2>Your Cart</h2>
    <div className="cart_container">
    
   <div className="cart_item">
     
      {props.items.map((product) => (
        <div key={product.id} className="product_cart_item">
        
          <img src={product.bestseller_img}></img>
          <p className="product_name">{product.name}</p>
          <p className="product_description"> {product.description}</p>
          <p>{product.price}</p>
        </div>
      ))}
      
    </div>
</div>
 
<div style={{display:"flex",justifyContent:"center",padding:"20px",alignContent:"center"}}>
  <button style={{textAlign:"center"}}>Proceed To Pay </button>

</div>
</>
   
}
export default Cart;