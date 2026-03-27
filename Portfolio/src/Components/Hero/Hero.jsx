import React, { useContext, useEffect, useRef } from "react";
import "./Hero.css";
import profile_img from "../../assets/profile_img.png";
import gsap from 'gsap';
import { PortfolioContext } from "../../context/PortfolioContext";

const Hero = () => {
  const { data, loading } = useContext(PortfolioContext);
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (loading || !data?.hero) return;

    const tl = gsap.timeline();
    
    tl.fromTo(imgRef.current, 
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)" }
    )
    .fromTo(textRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
      "-=0.5"
    );

    // Floating animation
    gsap.to(imgRef.current, {
      y: -15,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

  }, [loading, data]);

  if (loading || !data?.hero) return null;
  const heroData = data.hero;

  return (
    <div id="home" className="hero" ref={heroRef}>
      <img ref={imgRef} src={profile_img} alt="Profile" className="profile-img" />
      <div className="hero-content" ref={textRef}>
        <h1>
          {heroData.title} <span className="gradient-text">{heroData.name}</span>, <br />
          {heroData.subtitle}
        </h1>
        <p className="hero-desc">{heroData.description}</p>
        
        <div className="hero-action">
          <a className="hero-btn primary" href={heroData.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="hero-btn secondary" href={heroData.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="hero-btn outline" href={heroData.resume} target="_blank" rel="noopener noreferrer">
            My Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
