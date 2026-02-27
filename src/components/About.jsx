import React from "react";
import Same from "./same";
import Homy from "../Images/pic2.jpeg";

const About = () => {
  return (
    <>
      <Same
        title="Know More About Us"
        text=" Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Reprehenderit esse a aliquid animi! Consequuntur possimus enim
            necessitatibus doloribus doloremque sequi nihil perspiciatis ipsa,
            fugiat suscipit, voluptate odit aspernatur unde nesciunt?"
        img={Homy}
        btn="Know  More"
      ></Same>
    </>
  );
};

export default About;
