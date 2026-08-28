import React from "react";
import "../css/footer.css";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="cf fl">
          <div className="ic">
            <i className="fab fa-twitter im"></i>
            <i className="fab fa-facebook im"></i>
            <i className="fab fa-instagram im"></i>
            <i className="fab fa-linkedin im"></i>
          </div>
          <div className="line">
            <hr className="hr"></hr>
            <hr className="hr"></hr>
          </div>
          <div className="cr">
            <p>All rights reserved &copy;</p>
            <p>Made by Mubarak</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
