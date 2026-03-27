import React, { useContext, useEffect, useRef } from "react";
import "./Myproject.css";
import arrow_icon from "../../assets/arrow_icon.svg";
import { PortfolioContext } from "../../context/PortfolioContext";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import images mapping
import project1_img from '../../assets/project_1.png';
import project2_img from '../../assets/project_2.png';
import project3_img from '../../assets/project_3.png';
import project4_img from '../../assets/project_4.png';
import project5_img from '../../assets/project_5.jpeg';
import project6_img from '../../assets/project_6.png';

const imageMap = {
  "project_1": project1_img,
  "project_2": project2_img,
  "project_3": project3_img,
  "project_4": project4_img,
  "project_5": project5_img,
  "project_6": project6_img,
};

gsap.registerPlugin(ScrollTrigger);

const Mywork = () => {
  const { data, loading } = useContext(PortfolioContext);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (loading || !data?.projects) return;

    const elements = sectionRef.current.querySelectorAll('.project-card');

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
          start: "top 75%",
        }
      }
    );
  }, [loading, data]);

  if (loading || !data?.projects) return null;
  const projectsData = data.projects;

  return (
    <div id="work" className="mywork" ref={sectionRef}>
      <div className="mywork-title">
        <h1>My Projects</h1>
      </div>
      
      <div className="myproject-container">
        {projectsData.map((work, index) => {
          const imgSrc = imageMap[work.w_img] || project1_img;
          return (
            <a key={index} href={work.w_link} target="_blank" rel="noopener noreferrer" className="project-card glass-panel">
              <div className="project-img-wrapper">
                <img src={imgSrc} alt={work.w_name} className="project-img" />
              </div>
              <div className="project-info">
                <h3>{work.w_name}</h3>
              </div>
            </a>
          );
        })}
      </div>
      
      <div className="mywork-showmore glass-panel">
        <a href="https://github.com/Atirek-Srivastava" target="_blank" rel="noopener noreferrer">
          Show More
        </a>
        <img src={arrow_icon} alt="Arrow" />
      </div>
    </div>
  );
};

export default Mywork;
