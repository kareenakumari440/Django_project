import React from "react";
import "./About.css";
import pot12 from "../assets/pot12.avif";
import pot13 from "../assets/pot13.avif";
function About() {
  return (
    <>
    <div className="panel">
       <p>Free shipping on orders over $50 amount</p>
    </div>

    <div className="HERO-section1">
      <h1>
       About Mina
      </h1>
    </div>

    <div className="para">
      <p>
      Mina is a brand born out of love for ceramics, <br />vivid colours and passion for life.
       </p>
    </div>

    <div className="container">
      <div className="IMG">
        <img src={pot12} alt="pottery" />
      </div>
      <div className="text">
        <h1>Alex & Laura</h1>
        <p>Two creative minds that came together at art school,<br /> Alex and Laura
           founded Mina with a shared passion for design and sustainability. For<br /> them, 
           success is more<br /> than just about having a bestselling product. Every piece in 
           our store has been created with love by Alex <br />and Laura. They take inspiration 
           from the world around <br />them when it comes to shapes, colors, and the clay<br /> that they work with.
           Join us on our mission to fill every home with beautiful, sustainable décor. </p>
      </div>
    </div>

    <div className="container">
      <div className="text-1">
        <h1>Sustainability</h1>
        <p>Our thoughts about the planet impact everything we<br /> do,
           from the clay we use to the packaging we provide. <br />
           Find out how we stay responsible.</p>
              <button className="Best-1-btn">Learn more</button>
      </div>
       <div className="Img">
        <img src={pot13} alt="pottery" />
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

export default About;