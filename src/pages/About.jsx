import { Link, Outlet } from "react-router-dom";

const About = () => {
  return (
    <>
      <div>
        <h1>About</h1>
        <Link to="aboutme" style={{ marginRight: "20px" }}>
          About ME
        </Link>
        <Link to="aboutyou">About You</Link>
      </div>
      <Outlet />
    </>
  );
};

export default About;
