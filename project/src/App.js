import React from "react";
import "./App.css"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Shop from "./components/Shop";
import Sustainability from "./components/Sustainability"; 
import About from './components/About';
import Contact from './components/Contact';
import Hero from "./components/Hero";



function App() {
  return (
    <>
    <Router>

      <Navbar logo="Header LOGO" title="Home"/>

      <Routes>
         <Route path="/shop" element={<Shop />} />
         <Route path="/sustainability" element={<Sustainability />} /> 
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
          <Route path="/" element={<Hero />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
