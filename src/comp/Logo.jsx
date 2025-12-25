import React from "react";
import logo from "../assets/logo.png";

function Logo() {
  return (
    <div className="logo-container">
      <img
        onClick={() => (window.location.href = "/")}
        style={{ cursor: "pointer" }}
        src={logo}
        alt="MovieFinder Logo"
        className="logo-image"
      />
      <h1
        onClick={() => (window.location.href = "/")}
        style={{ cursor: "pointer" }}
        className="logo-text"
      >
        MovieFinder
      </h1>
    </div>
  );
}

export default Logo;
