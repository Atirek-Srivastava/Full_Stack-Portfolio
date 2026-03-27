import React, { useContext, useEffect, useRef } from 'react';
import './Education.css';
import { PortfolioContext } from '../../context/PortfolioContext';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  const { data, loading } = useContext(PortfolioContext);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (loading || !data?.education) return;
    
    const elements = sectionRef.current.querySelectorAll('.edu-card');
    
    gsap.fromTo(elements,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      }
    );
  }, [loading, data]);

  if (loading || !data?.education) return null;
  const educationData = data.education;

  return (
    <div id="education" className="education" ref={sectionRef}>
      <div className="education-title">
        <h1>Education</h1>
      </div>
      
      <div className="education-container">
        {educationData.map((edu, index) => (
          <div key={index} className="edu-card glass-panel">
            <div className="edu-serial">{edu.s_no}</div>
            <div className="edu-content">
              <h2>{edu.s_name}</h2>
              <p>{edu.s_desc}</p>
            </div>
            <div className="edu-hover-effect"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;