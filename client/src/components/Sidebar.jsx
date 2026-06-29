import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h1 className="logo">
        TaskFlow
      </h1>

      <NavLink to="/dashboard">
        🏠 Dashboard
      </NavLink>

      <NavLink to="/board/1">
        📋 Boards
      </NavLink>

      <NavLink to="#">
        📅 Calendar
      </NavLink>

      <NavLink to="#">
        📊 Analytics
      </NavLink>

      <NavLink to="#">
        ⚙️ Settings
      </NavLink>

      <NavLink to="/">
        🚪 Logout
      </NavLink>

    </aside>
  );
}

export default Sidebar;