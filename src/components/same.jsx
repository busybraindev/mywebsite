import React from "react";
import "../css/homeAb.css";
import { NavLink } from "react-router-dom";

const Same = ({ title, text, btn, img }) => {
  return (
    <>
      <div className="ms">
        <div className="cb">
          <h1>{title}</h1>
          <p>{text}</p>
          <div className="btnb">
            <div className="btn">
              <NavLink to="/about" className="rm">
                {btn}
              </NavLink>
            </div>
          </div>
        </div>
        <div className="img">
          <img src={img}></img>
        </div>
      </div>
    </>
  );
};

export default Same;
