import React, { useState, useEffect } from "react";
import { useHistory, Link } from "react-router-dom"; // ✅ useHistory for navigation
import { useAuth } from "../hooks/useAuth";
import api from "../api/api";

const Login = () => {
  const { login, user } = useAuth();
  const history = useHistory();
  const [form, setForm] = useState({ email: "", password: "" });

  // If already logged in, redirect away from login
  useEffect(() => {
    if (user) history.replace("/");
  }, [user, history]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      login(res.data.data.user, res.data.data.token);
      history.replace("/"); // ✅ replace instead of push
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
      </form>
      <div>
        <p>
          Don&apos;t have an account?{" "}
          <Link to="/register">Register</Link> {/* ✅ use Link */}
        </p>
      </div>
    </div>
  );
};

export default Login;
