import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Tech from "./components/Tech/Tech";
import Services from "./components/Services/Services";
import Experience from "./components/Experience/experience";
import Education from "./components/Education/education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Tech />
      <Services />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </>
  );
};

export default App;