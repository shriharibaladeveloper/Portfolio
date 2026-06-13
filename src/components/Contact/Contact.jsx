import React, { useState } from "react";
import "./Contact.css";
import mail from "../../assets/mail.svg";
import call from "../../assets/call.svg";
import location from "../../assets/location.svg";

const Contact = () => {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending message...");

    const formData = {
      name: event.target.name.value,
      email: event.target.email.value,
      message: event.target.message.value
    };

    try {

      const backendResponse = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const backendData = await backendResponse.json();

      const web3FormData = new FormData(event.target);
      web3FormData.append("access_key","f8448f5b-6afd-4f8d-b17a-a5c3709680a0");

      const web3Response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: web3FormData
      });

      const web3Data = await web3Response.json();

      if (backendData.success && web3Data.success) {
        setResult("✅ Message sent successfully!");
        event.target.reset();
      } else {
        setResult("❌ Something went wrong.");
      }

    } catch (error) {
      console.log(error);
      setResult("❌ Failed to send message.");
    }
  };

  return (
    <section id="contact" className="contact">

      <div className="contact-container">

        <div className="contact-title">
          <h1>Contact Me</h1>
          <p>Let's build something amazing together</p>
        </div>

        <div className="contact-content">

          {/* LEFT INFO */}

          <div className="contact-info">

            <h2>Let's Talk</h2>

            <p>
              I'm always open to discussing new projects, creative ideas,
              or opportunities to be part of your vision.
            </p>

            <div className="info-item">
              <img src={location} alt="" />
              <span>Maraimalai Nagar, Chennai</span>
            </div>

            <div className="info-item">
              <img src={mail} alt="" />
              <span>shriharibala21@gmail.com</span>
            </div>

            <div className="info-item">
              <img src={call} alt="" />
              <span>+91 7010418198</span>
            </div>

          </div>

          {/* FORM */}

          <form className="contact-form" onSubmit={onSubmit}>

            <div className="input-group">
              <input type="text" name="name" required />
              <label>Your Name</label>
            </div>

            <div className="input-group">
              <input type="email" name="email" required />
              <label>Your Email</label>
            </div>

            <div className="input-group">
              <textarea rows="5" name="message" required></textarea>
              <label>Your Message</label>
            </div>

            <button type="submit" className="send-btn">
              Send Message
            </button>

            {result && <p className="form-result">{result}</p>}

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;