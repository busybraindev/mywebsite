import React, { useState } from "react";
import logo from "../Images/lg1.png";
import { NavLink } from "react-router-dom";
import "../css/Ls.css";
const List = () => {
  const [ac, sac] = useState("Home");
  const [cl, scl] = useState(false);
  return (
    <>
      <header>
        <div className="cf">
          <div className="lc">
            <img src={logo} className="lg"></img>
          </div>
          <nav>
            <div className={cl ? "mn" : "lt"} onClick={() => scl(false)}>
              <NavLink
                to="/"
                className={`lm ${ac === "Home" ? "ac" : ""}`}
                onClick={() => sac("Home")}
              >
                Home
              </NavLink>

              <NavLink
                onClick={() => sac("About")}
                to="/about"
                className={`lm ${ac === "About" ? "ac" : ""}`}
              >
                About
              </NavLink>

              <NavLink
                onClick={() => sac("Service")}
                to="/services"
                className={`lm ${ac === "Service" ? "ac" : ""}`}
              >
                Services
              </NavLink>
              <NavLink
                onClick={() => sac("Contact")}
                to="/contact"
                className={`lm ${ac === "Contact" ? "ac" : ""}`}
              >
                Contacts
              </NavLink>

              <NavLink
                onClick={() => sac("Policy")}
                to="/policy"
                className={`lm ${ac === "Policy" ? "ac" : ""}`}
              >
                Policy
              </NavLink>
            </div>
          </nav>
          <div className="ic">
            <i className="fas fa-search im"></i>
            <i className="fas fa-user im"></i>
            <i className="fas fa-phone im"></i>
          </div>
          <div className="tb" onClick={() => scl(!cl)}>
            X
          </div>
        </div>
      </header>
    </>
  );
};

export default List;
