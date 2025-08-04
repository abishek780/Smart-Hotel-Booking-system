import { Link } from 'react-router-dom'
import { Search, MapPin, Calendar, Star } from 'lucide-react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <Star className="logo-icon" />
            <span>Abishek creation</span>
          </Link>
          
          <nav className="nav">
            {/* Remove Search Hotels and Locations as links if not needed */}
            {/* <Link to="/" className="nav-link">
              <Search size={18} />
              <span>Search Hotels</span>
            </Link>
            <Link to="/" className="nav-link">
              <MapPin size={18} />
              <span>Locations</span>
            </Link> */}
            <Link to="/my-bookings" className="nav-link">
              <Calendar size={18} />
              <span>My Bookings</span>
            </Link>
            <Link to="/login" className="nav-link login-link">
              Login
            </Link>
            <Link to="/register" className="nav-link register-link">
              Register
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header 