import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="navbar">

      {/* LEFT */}
      <div className="nav-left" onClick={() => navigate("/")}>
        📝 TodoApp
      </div>

    
       {/* <div className="nav-center">
        <button onClick={() => navigate("/create")}>➕</button>
        <button onClick={() => navigate("/tasks")}>View Tasks</button>
      </div> */}

      {/* RIGHT */}
      <div className="nav-right">
        <button onClick={() => navigate(-1)}>⬅️</button>
      </div>

    </div>
  );
};

export default Navbar;