import React from "react";
import "./Hero.css";
import pot1 from "../assets/pot1.avif";
import pot2 from "../assets/pot2.avif";
import pot3 from "../assets/pot3.avif";
import pot4 from "../assets/pot4.avif";
import pot5 from "../assets/pot5.avif";
import pot6 from "../assets/pot6.avif";
import pot7 from "../assets/pot7.avif";
import pot8 from "../assets/pot8.avif";
import pot9 from "../assets/pot9.avif";

function Hero() {
  return (
    <>
    <div className="panel">
       <p>Free shipping on orders over $50 amount</p>
    </div>
    <div className="hero">
      <h1>
        Handmade
        ceramics
      </h1>

      <p>Painted clay ceramics made with love.</p>

      <button className="hero-btn">Shop Now</button>
    </div>
   
  <div className="bestseller-title">
  <h1>Our bestsellers</h1>
</div>
    <div className="card">
         <div className="bestseller">
           <img src={pot1} alt="pottery" />
           <h1>'candy' Flowerpot</h1>
           <p><mark>$59.90</mark>$49.90</p>
        </div>

        <div className="bestseller">
           <img src={pot2} alt="pottery" />
             <h1>'Drop' Vase</h1>
           <p><mark>$49.90</mark>$40.90</p>
        </div>

       <div className="bestseller">
           <img src={pot3} alt="pottery" />
             <h1>'Wave' vase</h1>
           <p>SOLD OUT</p>
        </div>

         <div className="bestseller">
           <img src={pot4} alt="pottery" />
             <h1>'Sun' Vase</h1>
           <p>$69.90</p>
        </div>

      </div>

      <div className="IMAGE">
        <h1>
        Home decor 
        items
      </h1>

      <p>find your new favourite pieces.</p>
      <button className="IMAGE-btn">Shop Now</button>
      </div>

        <div className="card-1">
         <div className="best">
           <img src={pot5} alt="pottery" />
           <h1>About Mina</h1>
           <p>Mina is a brand born out of a passion for ceramics.</p>
            <button className="card-1-btn">Learn more</button>
        </div>

        <div className="best">
           <img src={pot6} alt="pottery" />
             <h1>Sustainability</h1>
           <p>Mina is an eco-friendly brannd that cares about sustainability.</p>
            <button className="card-1-btn">Learn more</button>
        </div>
        </div>
         <div className="section">
        <h1>
       Sign-up for our newsletter
      </h1>
     <p>Your email</p>
      <input type="text" placeholder="Your email address"></input>
      <button className="section-btn">Submit</button>
      </div>
      
<div className="bestseller-title">
  <h1>Follow us on instagram</h1>
</div>

       <div className="card-3">
         <div className="best-1">
           <img src={pot7} alt="pottery" />
        </div>

        <div className="best-1">
           <img src={pot8} alt="pottery" />
        </div>

       <div className="best-1">
           <img src={pot9} alt="pottery" />
        </div>

      </div>
      <button className="best-1-btn">@mina_studio</button>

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

export default Hero;