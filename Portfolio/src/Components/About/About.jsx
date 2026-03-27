import React, { useContext, useEffect, useRef } from "react";
import "./About.css";
import about_profile from "../../assets/about_profile.jpg";
import { PortfolioContext } from "../../context/PortfolioContext";
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { data, loading } = useContext(PortfolioContext);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (loading || !data?.about) return;
    
    const elements = sectionRef.current.querySelectorAll('.about-anim');
    
    gsap.fromTo(elements,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%"
        }
      }
    );
  }, [loading, data]);

  if (loading || !data?.about) return null;
  const aboutData = data.about;

  return (
    <div id="about" className="about" ref={sectionRef}>
      <div className="about-title about-anim">
        <h1>{aboutData.title}</h1>
      </div>
      
      <div className="about-sections">
        <div className="about-left about-anim">
          <img src={about_profile} alt="About Me" className="about-profile-img" />
        </div>
        
        <div className="about-right">
          <div className="about-para about-anim">
            {aboutData.paragraphs.map((para, index) => (
              <p key={index} style={{ fontFamily: "Lato" }} >{para}</p>
            ))}
          </div>
          
          <div className="about-skills about-anim glass-panel">
            {aboutData.skills.map((skill, index) => (
              <div key={index} className="about-skill">
                <p>{skill.name}</p>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: skill.width }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="about-achievments about-anim">
        {aboutData.achievements.map((ach, index) => (
          <React.Fragment key={index}>
            <div className="about-achievment glass-panel">
              <h1>{ach.value}</h1>
              <h2>{ach.label}</h2>
              <p>{ach.desc}</p>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default About;
