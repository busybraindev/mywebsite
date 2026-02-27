import React from "react";
import Cd from "./Cd";
import Data from "./Data";
import "../css/service.css";
const Services = () => {
  return (
    <>
      <div className="mt">
        <h1>Our Services</h1>
        <div className="sv">
          {Data.map((val) => {
            return (
              <Cd
                key={val.title}
                title={val.title}
                img={val.img}
                desc={val.desc}
                btn={val.btnSev}
              ></Cd>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Services;
