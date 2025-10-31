import { FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar = (props) => {
    const { showSidebar, setShowSidebar } = props;

    return (
        <aside className={showSidebar ? "sidebar show-sidebar" : "sidebar"}>
            <header>
                <button
                    onClick={(event) => setShowSidebar(false)}
                    className="link close-sidebar-btn"
                >
                    <FaTimes />
                </button>
            </header>
            <ul>
                <li>
                    <NavLink to="/">home</NavLink>
                </li>
                <li>
                    <NavLink to="/about">about</NavLink>
                </li>
                <li>
                    <NavLink to="/contact">contact</NavLink>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;
