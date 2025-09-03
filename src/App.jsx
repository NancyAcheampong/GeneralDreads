import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import HeroStrip from "./components/HeroStrip/HeroStrip";
import Exclusive from "./components/Exclusive/Exclusive";
import ImageCarousel from "./components/ImageCarousel/ImageCarousel";
import Information from "./components/Information/Information";


function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <HeroStrip />
      <Exclusive />
      <ImageCarousel />
      <Information />
    </div>
  );
}

export default App;
