import React from "react";
import { NavLink } from "react-router-dom";
// import "../css/service.css";

const Cd = ({ title, img, desc, btn }) => {
  return (
    <>
      <div className="cd">
        <h2>{title}</h2>
        <img src={img} alt="" className="img1" />
        <p>{desc}</p>
        <div className="btnb bh">
          <div className="btn">
            <NavLink to="/about" className="rm">
              {btn}
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cd;
