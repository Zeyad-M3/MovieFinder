import React from "react";
import Nav from "./Nav.jsx";
import Logo from "./Logo.jsx";
import Foot from "./Foot.jsx";
import Form from "./Form.jsx";
import AllMov from "./AllMov.jsx";

function Home() {
  return (
    <div className="home">
        <Nav />
      
        <AllMov />

        
        <Foot />
    </div>
  );
}

export default Home;
