import { Parallax } from "react-scroll-parallax";

import "../styles/floatingShapes.css";

const FloatingShapes = () => {
  return (
    <>

      <Parallax speed={-10}>

        <div className="shape shape1"></div>

      </Parallax>

      <Parallax speed={15}>

        <div className="shape shape2"></div>

      </Parallax>

      <Parallax speed={-20}>

        <div className="shape shape3"></div>

      </Parallax>

    </>
  );
};

export default FloatingShapes;