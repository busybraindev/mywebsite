import React from "react";
import { NavLink } from "react-router-dom";
import "../css/cont.css";

const Contact = () => {
  return (
    <>
      <div className="mt">
        <h1>Contact us</h1>
        <form className="fm">
          <div>
            <label htmlFor="name">Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input type="text" placeholder="Enter your email" />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>
          <div>
            <label htmlFor="mobile">Mobile</label>
            <input type="text" placeholder="Enter your mobile" />
          </div>
          <div className="btnb bn">
            <div className="btn">
              <NavLink to="/" className="rm">
                Submit Details
              </NavLink>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default Contact;
