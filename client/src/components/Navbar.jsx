import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <nav className="navbar">

      <div className="nav-left">

        <h2>TaskFlow</h2>

        <input
          className="search-box"
          type="text"
          placeholder="Search tasks..."
        />

      </div>

      <div className="nav-right">

        <button className="icon-btn">
          🔔
        </button>

        <button className="icon-btn">
          ⚙️
        </button>

        <div className="profile">

          <div
            style={{
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              background: "#2563eb",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              fontWeight: "bold",
              fontSize: "18px"
            }}
          >
            {user?.fullName?.charAt(0).toUpperCase() || "U"}
          </div>

          <div>

            <h4>
              {user?.fullName || "User"}
            </h4>

            <p>
              Developer
            </p>

          </div>

        </div>

        <button
          className="icon-btn"
          onClick={handleLogout}
          title="Logout"
        >
          🚪
        </button>

      </div>

    </nav>

  );

}

export default Navbar;