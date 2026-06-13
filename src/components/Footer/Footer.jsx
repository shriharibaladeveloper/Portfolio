import React, { useState } from "react";
import "./Footer.css";
import user1 from "../../../src/assets/user1.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Footer = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");

    const formData = {
      email: event.target.email.value,
    };

    try {
      const response = await fetch(
        "http://localhost:5000/api/subscribe/createSubscribe",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {
        toast.success("Subscribed Successfully ✅", {
          position: "top-right",
          autoClose: 1500,
          onClose: () => setResult(""),
        });
        event.target.reset();
      } else {
        toast.error("Error: " + data.message);
      }
    } catch (error) {
      console.error(error);
      setResult("Failed to send message");
      toast.error("Network Error ❌");
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-top-left">
            <p>
              I am a Backend Developer from Chennai, Tamil Nadu, with 1 year
              of experience as a Software Engineer at Tecdata IT Service
              Private Limited.
            </p>
          </div>

          <div className="footer-top-right">
            <form onSubmit={onSubmit} className="footer-email-input">
              <img src={user1} alt="user" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
              <button type="submit" className="footer-subscribe">
                Subscribe
              </button>
            </form>
            {result && <p className="footer-result">{result}</p>}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-bottom-left">
            ©2025 Shri Hari Bala. All rights reserved
          </p>

          <div className="footer-bottom-right">
            <p>Terms of Services</p>
            <p>Privacy Policy</p>
            <p>Connect with me</p>
          </div>
        </div>
      </div>

      <ToastContainer />
    </footer>
  );
};

export default Footer;