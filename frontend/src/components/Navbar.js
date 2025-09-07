import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Navbar.css"

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
    setUser(null);
    navigate("/login");
  };

  return (
    <nav class="nav">
      {user && <button class="btn1" onClick={handleLogout}>Logout</button>}
    </nav>
  );
}

export default Navbar;
