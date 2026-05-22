import React from "react";
import "./Sustainability.css";
import pot10 from "../assets/pot10.avif";
import pot11 from "../assets/pot11.avif";
function Sustainability() {
  return (
    <>
    <div className="panel">
       <p>Free shipping on orders over $50 amount</p>
    </div>

    <div className="HERO-SECTION">
      <h1>
       Sustainability
      </h1>
    </div>

    <div className="para">
      <p>
       We care about our planet. For this reason, Mina <br />
       aims to be operating sustainably and ethically at <br />
       every level.
       </p>
    </div>

    <div className="container">
      <div className="IMG">
        <img src={pot10} alt="pottery" />
      </div>
      <div className="text">
        <h1>Working Ethos</h1>
        <p>For Alex and Laura, planning ahead is a <br />
          central component of sustainable design.<br />
           Work begins with sketches of ideas before <br />
           any clay is modeled. Fully conceptualizing<br />
            and refining each design beforehand helps <br /> us to
             reduce material waste.We strive to<br /> work collaboratively at every stage.
           Our<br /> team efforts minimize energy usage in the studio.</p>
      </div>
    </div>

    <div className="container">
      <div className="text-1">
        <h1>Materials</h1>
        <p>Surrounded by beautiful landscapes, it is only <br />right that our studio is
           stocked with only the finest <br /> local materials that haven't had to travel far to get <br />to us.
            Our clay is as locally sourced as possible for<br /> every product. We ensure that the paint
             we use on<br />
           our products is low-VOC and never washed into <br />local waterways during production.</p>
      </div>
       <div className="Img">
        <img src={pot11} alt="pottery" />
      </div>
    </div>
 <div className="section-3">
        <div className="logo">
  <h1>MINA</h1>

  <div className="social-icons">
    <i className="fa-brands fa-twitter"></i>
    <i className="fa-brands fa-facebook"></i>
    <i className="fa-brands fa-instagram"></i>
  </div>

</div>
         
           <div className="link">
          <li>contact</li>
          <li>Returns</li>
          <li>Payments & Delivery</li>
        </div>
      </div>


    </>
  );
}

export default Sustainability;