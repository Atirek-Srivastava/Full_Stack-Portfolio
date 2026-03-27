import React, { useRef, useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import AnchorLink from 'react-anchor-link-smooth-scroll';
import menu_open from '../../assets/menu_open.svg';
import menu_close from '../../assets/menu_close.svg';

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openMenu = () => {
    menuRef.current.style.right = "0";
  };
  
  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Me" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <div className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <AnchorLink href="#home">
        <img src={logo} alt="Logo" className="logo-image" />
      </AnchorLink> 
      <img src={menu_open} onClick={openMenu} alt="Open Menu" className="nav-mob-open" />
      
      <ul ref={menuRef} className="nav-menu">
        <img src={menu_close} onClick={closeMenu} alt="Close Menu" className="nav-mob-close" />
        
        {navItems.map(item => (
          <li key={item.id} onClick={() => setActiveMenu(item.id)}>
            <AnchorLink 
              className={`anchor-name ${activeMenu === item.id ? 'active' : ''}`} 
              offset={50} 
              href={`#${item.id}`}
            >
              {item.label}
            </AnchorLink>
          </li>
        ))}
      </ul>

      <div className="nav-connect">
        <AnchorLink className="connect-link" offset={50} href="#contact">
          Connect With Me
        </AnchorLink>
      </div>
    </div>
  );
};

export default Navbar;
