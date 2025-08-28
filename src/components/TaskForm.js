import React, { useState, useEffect } from "react";
import api from "../api/api";

const TaskForm = ({ onTaskCreated }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
    assignedUserId: "",
  });
  const [users, setUsers] = useState([]);

  // fetch all users (to assign interns)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/api/auth/users", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setUsers(res.data.data.filter((u) => u.role === "intern"));
      } catch (err) {
        console.error("Failed to load users", err);
      }
    };
    fetchUsers();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/api/tasks/create", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      onTaskCreated(res.data.data);
      setForm({ title: "", description: "", deadline: "", assignedUserId: "" });
    } catch (err) {
      alert("Error creating task");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
      <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required />
      <select name="assignedUserId" value={form.assignedUserId} onChange={handleChange} required>
        <option value="">-- Select Intern --</option>
        {users.map((u) => (
          <option key={u._id} value={u._id}>{u.name}</option>
        ))}
      </select>
      <button type="submit">Create Task</button>
    </form>
  );
};

export default TaskForm;
