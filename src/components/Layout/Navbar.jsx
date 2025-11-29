import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaDumbbell, FaUser, FaHistory } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          💪 FitTracker
        </Link>

        <div className="navbar-links desktop">
          <Link to="/" className={isActive('/')}>
            <FaHome /> Dashboard
          </Link>
          <Link to="/exercises" className={isActive('/exercises')}>
            <FaDumbbell /> Exercises
          </Link>
          <Link to="/history" className={isActive('/history')}>
            <FaHistory /> History
          </Link>
          <Link to="/profile" className={isActive('/profile')}>
            <FaUser /> Profile
          </Link>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="bottom-nav mobile">
        <Link to="/" className={isActive('/')}>
          <FaHome />
          <span>Home</span>
        </Link>
        <Link to="/exercises" className={isActive('/exercises')}>
          <FaDumbbell />
          <span>Exercises</span>
        </Link>
        <Link to="/history" className={isActive('/history')}>
          <FaHistory />
          <span>History</span>
        </Link>
        <Link to="/profile" className={isActive('/profile')}>
          <FaUser />
          <span>Profile</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;