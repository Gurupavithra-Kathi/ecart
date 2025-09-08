import React from "react";
import Logoso from "../juice.png";
import fruit from "../fruits.png";
import bread from "../bread.png"
import bannerbg from "../background-pattern-banner.jpg"
function Banner(){
return <>
<div className="banner_container" style={{backgroundImage:{bannerbg}}}>
<div className="banner_inner_container">
<div className="banner_section item1">
    <div className="item1_text">
    <h2>100% Natural</h2>
    <h1>Fresh & Smooth Summer Drinks</h1>
    <p>There is no one who loves pain itself, who seeks after it and wants to have it, simply because it is pain...
</p>
</div>
<div className="item1_img">
<img src={Logoso}></img>
</div>
</div>
<div className="banner_section item2">
    <h1>
        Fruits & Veggies
    </h1>
    <button>
        Shop Collection&rarr;
    </button>
</div>
<div className="banner_section item3">
    <h1>
        Fashion
    </h1>
     <button>
        Shop Collection&rarr;
    </button>
</div>
</div>
</div>
</>
}
export default Banner;