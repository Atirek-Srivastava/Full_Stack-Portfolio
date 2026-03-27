import React, { useContext, useEffect, useRef } from 'react';
import './Experience.css';
import { PortfolioContext } from '../../context/PortfolioContext';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const { data, loading } = useContext(PortfolioContext);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (loading || !data?.experience) return;
    
    const elements = sectionRef.current.querySelectorAll('.exp-card');
    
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

  if (loading || !data?.experience) return null;
  const experienceData = data.experience;

  return (
    <div id="experience" className="experience" ref={sectionRef}>
      <div className="experience-title">
        <h1>Experience</h1>
      </div>
      
      <div className="experience-container">
        {experienceData.map((exp, index) => (
          <div key={index} className="exp-card glass-panel">
            <div className="exp-serial">{exp.s_no}</div>
            <div className="exp-content">
              <h2>{exp.s_name}</h2>
              <p>{exp.s_desc}</p>
              <span className="exp-duration">{exp.s_ex}</span>
            </div>
            <div className="exp-hover-effect"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;