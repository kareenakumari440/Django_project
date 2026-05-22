import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <>
    <div className="panel">
       <p>Free shipping on orders over $50 amount</p>
    </div>

    <div className="pic">
      <h1>
     Contact-us
      </h1>
    </div>

    <div className="divide">
      <div className="txt-1">
        <h1>Headquarters</h1>
        <p>The Mina Studio<br />
        8241 Us 41, <br />
        Monteagle, <br />
         TN, 37356</p><br /><br/>

         <h1>Collaborations</h1>
         <p>collab@mina.com<br />
          +0 000 000 000</p>
         </div>

         <div className="txt-2">
          <h1>Email*</h1>
          <input type="text" placeholder="Your Email address"></input>

           <h1>Name*</h1>
          <input type="text" placeholder="Your Name"></input>

           <h1>Message*</h1>
          <input type="text" placeholder="Enter your message"></input>
          <button className="BTN">Submit</button>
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

export default Contact;