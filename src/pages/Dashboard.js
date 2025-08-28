import React, { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../api/api";
import KanbanBoard from "../components/KanbanBoard";
import TaskForm from "../components/TaskForm";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  // Filters
  const [filterUser, setFilterUser] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDeadline, setFilterDeadline] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setTasks(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch tasks:", err.response?.data || err.message);
      }
    };

    const fetchUsers = async () => {
      try {
        const res = await api.get("/auth/users", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setUsers(res.data.data || []);
      } catch (err) {
        console.error("Failed to fetch users:", err.response?.data || err.message);
      }
    };

    fetchTasks();
    if (user.role === "manager") fetchUsers();
  }, [user.role]);

  // Interns see only their tasks
  let visibleTasks =
    user.role === "intern"
      ? tasks.filter((t) => t.assignedUserId === user.id)
      : tasks;

  // Apply filters
  if (filterUser) visibleTasks = visibleTasks.filter((t) => t.assignedUserId === filterUser);
  if (filterStatus) visibleTasks = visibleTasks.filter((t) => t.status === filterStatus);
  if (filterDeadline) {
    visibleTasks = visibleTasks.filter(
      (t) => new Date(t.deadline).toISOString().split("T")[0] === filterDeadline
    );
  }

  return (
    <div className="container">
      <h2>Welcome {user.name}</h2>

      {/* Manager: task creation form */}
      {user.role === "manager" && (
        <div className="stack">
          <h3>Create Task</h3>
          <TaskForm onTaskCreated={(task) => setTasks([...tasks, task])} />
        </div>
      )}

      {/* Filters (only for managers) */}
      {user.role === "manager" && (
        <div className="card row" style={{ marginTop: "16px" }}>
          <select value={filterUser} onChange={(e) => setFilterUser(e.target.value)}>
            <option value="">All Users</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>

          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <input
            type="date"
            value={filterDeadline}
            onChange={(e) => setFilterDeadline(e.target.value)}
          />

          <button
            className="secondary"
            onClick={() => {
              setFilterUser("");
              setFilterStatus("");
              setFilterDeadline("");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Kanban Board */}
      {visibleTasks.length === 0 ? (
        <p className="muted" style={{ marginTop: "16px" }}>
          No tasks found.
        </p>
      ) : (
        <KanbanBoard tasks={visibleTasks} setTasks={setTasks} user={user} />
      )}
    </div>
  );
};

export default Dashboard;
