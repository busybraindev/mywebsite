import React from "react";
// import "../css/homeAb.css";
import Same from "./same";
import Homy from "../Images/pic.jpeg";

const Home = () => {
  return (
    <>
      <Same
        title="Learning made easy"
        text=" Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Reprehenderit esse a aliquid animi! Consequuntur possimus enim
            necessitatibus doloribus doloremque sequi nihil perspiciatis ipsa,
            fugiat suscipit, voluptate odit aspernatur unde nesciunt?"
        img={Homy}
        btn="Read More"
      ></Same>
    </>
  );
};

export default Home;
