import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <h2>Car Showroom</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/cars">Cars</Link>
      </div>
    </nav>
  );
};

export default Navbar;
