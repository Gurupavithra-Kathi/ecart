import React from "react";
import download from "../download.png";
function Download(){
return <>
 <div className="download_upper_container">
  <h1 style={{textAlign:"center"}}>Download Now</h1>
    <div className="download_container">
       
        <div className="download_item1">  
<img src={download}></img>
        </div>
        <div className="download_item1 desc">  
<h1>We are on Playstore</h1>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sagittis sed ptibus liberolectus nonet psryroin. Amet sed lorem posuere sit iaculis amet, ac urna. Adipiscing fames semper erat ac in suspendisse iaculis</p>
        </div>
    </div>
      </div>
    </>
}

export default Download;