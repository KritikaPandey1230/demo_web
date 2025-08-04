import React from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Gallery from "./components/Gallery";
import VolunteerForm from "./components/VolunteerForm";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="font-sans bg-gradient-to-br from-yellow-50 via-orange-100 to-pink-50 text-gray-800">
      <Hero />
      <About />
      <Programs />
      <Gallery />
      <VolunteerForm />
      <Contact />
    </div>
  );
}

export default App;
