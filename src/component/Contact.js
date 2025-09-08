import React from "react";
function Contact(){
return <>
<h1 style={{textAlign:"center"}}>Contact Us</h1>
<div className="contact_wrapper">
    
    <div className="contact_item">
       <a>1800-2236-0122</a>
    </div>
        <div className="contact_item"><a href="mailto:customercare@me.co.in" style={{textDecoration:"none"}}>customercare@me.co.in</a></div>
            <div className="contact_item"><a>Help & Contact</a></div>
             <div className="contact_item"><a>FAQs</a></div>
</div>
</>
}
export default Contact;