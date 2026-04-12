import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";
import Logo from "../assets/logo.png";
import Burgers from "../components/manageburger";
import Orders from "../components/Orders";
import { 
  FaHome, 
  FaHamburger, 
  FaClipboardList, 
  FaSignOutAlt 
} from "react-icons/fa";

function Admin() {
  const navigate = useNavigate();

  const [active, setActive] = useState("dashboard");
  const [open, setOpen] = useState(false); // 🔥 sidebar toggle

  useEffect(() => {
    return () => {
      sessionStorage.removeItem("loggedIn");
    };
  }, []);

  return (
    <div className="admin-container">

      {/* 🔥 HAMBURGER BUTTON */}
      <div 
        className={`hamburger ${open ? "open" : ""}`} 
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* 🔥 SIDEBAR */}
      <div className={`sidebar ${open ? "show" : ""}`}>

        <div className="logo-box">
          <FaHamburger className="logo-icon" />
          <div>
            <h2>Burger</h2>
            <span>House</span>
          </div>
        </div>

        <div className="admin-box">
          <img src={Logo} alt="admin" />
          <div>
            <h4>Beka Admin</h4>
            <p>Beka burger-shake admin</p>
          </div>
        </div>

        <div className="menu">

          <div
            className={`menu-item ${active === "dashboard" ? "active" : ""}`}
            onClick={() => {
              setActive("dashboard");
              setOpen(false); // 🔥 auto close mobile
            }}
          >
            <FaHome />
            <span>Dashboard</span>
          </div>

          <div
            className={`menu-item ${active === "burgers" ? "active" : ""}`}
            onClick={() => {
              setActive("burgers");
              setOpen(false);
            }}
          >
            <FaHamburger />
            <span>Manage Burgers</span>
          </div>

          <div
            className={`menu-item ${active === "orders" ? "active" : ""}`}
            onClick={() => {
              setActive("orders");
              setOpen(false);
            }}
          >
            <FaClipboardList />
            <span>Orders</span>
          </div>

          <div
            className="menu-item logout"
            onClick={() => {
              sessionStorage.removeItem("loggedIn");
              navigate("/");
            }}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </div>

        </div>
      </div>

      {/* CONTENT */}
      <div className="admin-content">
        {active === "dashboard" && <h1>Dashboard 📊</h1>}
        {active === "burgers" && <Burgers />}
        {active === "orders" && <Orders />}
      </div>

    </div>
  );
}

export default Admin;