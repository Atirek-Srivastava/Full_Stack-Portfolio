import React, { useState, useRef, useEffect, useContext } from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from '../../assets/call_icon.svg';
import { gsap } from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PortfolioContext } from "../../context/PortfolioContext";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const { data, loading } = useContext(PortfolioContext);
  const [status, setStatus] = useState("");
  const formRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    if (!contactRef.current) return;
    
    // Smooth fade in and up when scrolling into view
    gsap.fromTo(contactRef.current.children, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: contactRef.current,
          start: "top 80%",
        }
      }
    );
  }, [loading]);

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      setStatus("Sending...");
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });
      const responseData = await res.json();
      if (res.ok) {
        setStatus("Message sent successfully!");
        event.target.reset();
      } else {
        setStatus(responseData.message || "Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Error sending message.");
    }
  };

  if (loading || !data?.contact) return null;
  const contactData = data.contact;

  return (
    <div id="contact" className="contact" ref={contactRef}>
      <div className="contact-title">
        <h1>{contactData.title}</h1>
      </div>
      <div className="contact-section glass-panel">
        <div className="contact-left">
          <h1>{contactData.subtitle}</h1>
          <p style={{fontFamily : "Lato"}}>{contactData.description}
</p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="Email" /> <p>{contactData.email}</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="Call" /> <p>{contactData.phone}</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="Location" /> <p>{contactData.location}</p>
            </div>
          </div>
        </div>
        <form ref={formRef} onSubmit={onSubmit} className="contact-right">
          <div className="input-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder="Enter your name" name="name" required />
          </div>
          <div className="input-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required />
          </div>
          <div className="input-group">
            <label htmlFor="message">Write Your Message</label>
            <textarea id="message" name="message" rows="6" placeholder="Enter your message" required></textarea>
          </div>
          <button type="submit" className="contact-submit">Submit Now</button>
          {status && <p className={`form-status ${status.includes('Error') || status.includes('Failed') ? 'error' : 'success'}`}>{status}</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;
