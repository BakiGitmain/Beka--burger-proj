import React, { useState } from "react";
import "./header.css";
import logo from "../assets/logo.png";
import { FaCartArrowDown } from "react-icons/fa";

function Header() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="header-container">

        <img src={logo} alt="Beka Burger Logo" className="logo" />

        <div className={`nav-links ${open ? "open" : ""}`}>

          <a
            href="#"
            className={active === "home" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActive("home");
              setOpen(false);
            }}
          >
            Home
          </a>

          <a
            href="#"
            className={active === "menu" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActive("menu");
              setOpen(false);
            }}
          >
            Menu
          </a>

          <a
            href="#"
            className={active === "contact" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActive("contact");
              setOpen(false);
            }}
          >
            Contact
          </a>

          <a
            href="#"
            className={active === "about" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setActive("about");
              setOpen(false);
            }}
          >
            About
          </a>

        </div>

        <div className="cart-box">
          <button className="chartbtn">
            <FaCartArrowDown /> Chart
          </button>
        </div>

        <div
          className={`menu-icon ${open ? "active" : ""}`}
          onClick={() => setOpen(prev => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
}

export default Header;