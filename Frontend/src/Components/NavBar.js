import "../Styles/NavBar.css";
import Logo from '../Assets/Logo.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faBook } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function NavBar() {
    const [isMobileMenuVisible, setMobileMenuVisible] = useState(false);
    const [isProgramDropdownOpen, setProgramDropdownOpen] = useState(false);

    const navigate = useNavigate();

    const isLoggedIn = localStorage.getItem("login")
    const userName = localStorage.getItem("userName")
    const cartCount = 3;

    const toggleMobileMenu = () => {
        setMobileMenuVisible(!isMobileMenuVisible);
        setProgramDropdownOpen(false);
    };

    const handleLinkClick = () => {
        setMobileMenuVisible(false);
        setProgramDropdownOpen(false);
    };

    const toggleDropdown = () => {
        setProgramDropdownOpen(!isProgramDropdownOpen);
    };

    const handleLogin = () => {
        navigate("/login");
    };

    const handleCourseClick = () => {
        navigate("/mycourse");
    };
    return (
        <nav id="nav" style={{ paddingBottom: isMobileMenuVisible ? "350px" : "0px" }}>
            {/* Nav links */}
            <div id="nav-link">
                <NavLink to="/" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
                <NavLink to="/about" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>About</NavLink>

                <div id="dropdown" onClick={toggleDropdown}>
                    <span id="dropdown-toggle">
                        Program <span id="down-arrow">▼</span>
                    </span>
                    {isProgramDropdownOpen && (
                        <div id="dropdown-menu">
                            <NavLink to="/singles-multi-feed-program" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>
                                Singles Multi Feed Program
                            </NavLink>
                            <NavLink to="/prepare-like-a-pro" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>
                                Prepare Like a Pro
                            </NavLink>
                        </div>
                    )}
                </div>

                <NavLink to="/contact" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>Contact</NavLink>
            </div>

            {/* Logo */}
            <div className="nav-logo">
                <img src={Logo} alt="Logo" />
            </div>

            {/* Hamburger icon */}
            <div className="nav-bar">
                <FontAwesomeIcon className="icon-bar" icon={faBars} onClick={toggleMobileMenu} />
            </div>

            {/* Mobile menu */}
            <div className={`nav-link-mobile ${isMobileMenuVisible ? 'show' : ''}`}>
                <NavLink to="/" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
                <NavLink to="/about" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>About</NavLink>
                <NavLink to="/singles-multi-feed-program" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>Singles Multi Feed Program</NavLink>
                <NavLink to="/prepare-like-a-pro" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>Prepare Like a Pro</NavLink>
                <NavLink to="/contact" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>Contact</NavLink>
                <NavLink to="/mycourse" onClick={handleLinkClick} className={({ isActive }) => isActive ? "active-link" : ""}>My Course</NavLink>
            </div>

            {/* Cart + Profile/Login */}
            <div className="nav-auth">
                {isLoggedIn ? (
                    <>
                        <div className="cart-wrapper">
                        <FontAwesomeIcon className="cart-icon" icon={faBook} onClick={handleCourseClick} />
                            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                        </div>
                        <div className="avatar">
                            {userName.charAt(0).toUpperCase()}
                        </div>
                    </>
                ) : (
                    <button className="login-btn" onClick={handleLogin}>Login</button>
                )}
            </div>
        </nav>
    );
}

export default NavBar;
