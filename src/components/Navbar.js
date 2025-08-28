import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/">Dashboard</Link>
      {user?.role === "manager" && <Link to="/create-task">Create Task</Link>}
      <span>{user?.name}</span>
      {user ? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
    </nav>
  );
};

export default Navbar;
