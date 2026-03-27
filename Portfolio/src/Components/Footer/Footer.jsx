import React from 'react';
import './Footer.css';
import logo from '../../assets/logo.png';
import AnchorLink from 'react-anchor-link-smooth-scroll';
import instagram from '../../assets/instagram.png';
import linkedin from '../../assets/linkedin.png';
import twitter from '../../assets/twitter.avif';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-left">
            <AnchorLink href='#home'>
              <img src={logo} alt="Logo" className="footer-logo" />
            </AnchorLink>
            <p className="footer-tagline">Thank you for visiting! Let's build something amazing together.</p>
          </div>
          
          <div className="footer-right">
            <div className="footer-socials">
              <a href="https://www.instagram.com/__atirek_/" target="_blank" rel="noopener noreferrer" className="social-icon">
                <img src={instagram} alt="Instagram" />
              </a>
              <a href="https://twitter.com/__atirek_" target="_blank" rel="noopener noreferrer" className="social-icon">
                <img src={twitter} alt="Twitter" />
              </a>
              <a href="https://www.linkedin.com/in/atirek-srivastava-586151217/" target="_blank" rel="noopener noreferrer" className="social-icon">
                <img src={linkedin} alt="LinkedIn" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-divider"></div>
        
        <div className="footer-bottom">
          <p className="footer-quote">
            "Embrace the challenge, for every line of code is a step towards innovation and mastery."
          </p>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Atirek Srivastava. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;