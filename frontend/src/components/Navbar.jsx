import logo from "../assets/logo.png";
import "./../styles/Navbar.css";
import { Link } from "react-router-dom";
function Navbar() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/";
  };

  return (
    <nav className="navbar">

      <div className="navbar-left">

        <div className="navbar-logo">

  <img
    src={logo}
    alt="School Logo"
    className="navbar-logo-img"
  />


</div>

        <h2>Campus Lost & Found</h2>

      </div>
      

      <div className="navbar-right">

        <span>
          Welcome, {user?.name}
        </span>

        <button
  className="logout-btn"
  onClick={handleLogout}
>
  Logout
</button>

      </div>
      

    </nav>
  );
}

export default Navbar;