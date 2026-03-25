import { NavLink } from 'react-router-dom';
import '../App.css';
const Navbar = () => (
  <nav className="navbar">
    <NavLink to="/" className="nav-link">Ana Sayfa</NavLink>
    <NavLink to="/filmler" className="nav-link">Filmleri Keşfet</NavLink>
  </nav>
);
export default Navbar;