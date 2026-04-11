import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";
function Admin() {
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      sessionStorage.removeItem("loggedIn"); // 🔥 logout when leaving
    };
  }, []);

  return (
    <div >
      <div>
        <h1>Admin Panel 🔐</h1>

        <button
          onClick={() => {
            sessionStorage.removeItem("loggedIn");
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Admin;