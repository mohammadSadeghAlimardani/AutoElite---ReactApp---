import { FaBars } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Navbar = (props) => {
    const { setShowSidebar } = props;

    return (
        <nav className="navbar">
            <div className="section-center nav-center">
                <h1>
                    <span>Auto</span>
                    <span style={{ color: "var(--danger-500)" }}>Elite</span>
                </h1>
                <ul>
                    <li>
                        <NavLink to="/">home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact">contact</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about">about</NavLink>
                    </li>
                </ul>
                <button
                    onClick={(event) => setShowSidebar(true)}
                    className="link show-sidebar-btn"
                >
                    <FaBars />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
