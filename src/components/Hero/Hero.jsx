import React from "react";
import "./Hero.css";
import profile from "../../assets/shri1.jpeg";
import resume from "../../assets/Software Engineer N Shri Hari Bala Resume.pdf";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">

        {/* Profile Image */}
        <div className="hero-image">
          <img src={profile} alt="Shri Hari Bala N - Software Engineer" />
        </div>

        {/* Hero Text */}
        <div className="hero-text">

          <h1>
            Hi, I'm <span>Shri Hari Bala N</span>
          </h1>

          <h2>Software Engineer</h2>

          <p>
            Software Engineer with <strong>1.6 years of experience</strong> in
            building scalable <strong>LMS</strong> and <strong>CRM</strong> systems
            within the fintech and lead management domain. Skilled in developing
            backend applications using <strong>PHP (CodeIgniter)</strong> and
            <strong> Node.js</strong> with databases like
            <strong> MongoDB</strong>, <strong>MySQL</strong>, and
            <strong> Redis</strong>, along with cloud services such as
            <strong> AWS</strong>. Experienced in designing
            <strong> REST APIs</strong>, optimizing high-volume database queries,
            and implementing <strong>dialer automation</strong> to improve system
            performance, scalability, and efficiency.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">

            <a href="#contact" className="btn primary">
              Connect With Me
            </a>

            <a href={resume} download className="btn secondary">
              Download Resume
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;