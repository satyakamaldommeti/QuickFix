import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Quick<span>Fix.</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/bookings">My Bookings</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </div>

      <Link to="/services" className="nav-button">
        Book Now
      </Link>
    </nav>
  );
}

export default Navbar;