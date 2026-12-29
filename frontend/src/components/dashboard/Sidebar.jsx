import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-logo">Task Tracker</h2>

      <nav>
        <NavLink to="/dashboard">
          Dashboard
        </NavLink>
      </nav>

      <p className="sidebar-caption">
        Manage your daily tasks easily.
      </p>
    </aside>
  );
};

export default Sidebar;