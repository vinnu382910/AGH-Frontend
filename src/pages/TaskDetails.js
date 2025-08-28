import React, { useEffect, useState } from "react";
import { useParams, useHistory } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import api from "../api/api";

const TaskDetails = () => {
  const { id } = useParams();
  const history = useHistory();
  const { user } = useAuth();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await api.get(`/api/tasks/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setTask(res.data.data);
        setStatus(res.data.data.status);
      } catch {
        alert("Error fetching task");
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleUpdate = async () => {
    try {
      const res = await api.put(
        `/api/tasks/update/${id}`,
        {
          title: task.title,
          description: task.description,
          deadline: task.deadline,
          status,
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setTask(res.data.data);
      alert("Task updated successfully");
    } catch {
      alert("Error updating task");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.delete(`/api/tasks/delete/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Task deleted");
      history.push("/");
    } catch {
      alert("Error deleting task");
    }
  };

  const handleStatusChange = async () => {
    try {
      const res = await api.patch(
        `/api/tasks/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setTask(res.data.data);
      alert("Status updated");
    } catch {
      alert("Error updating status");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!task) return <p>Task not found</p>;

  return (
    <div className="container card">
      <h2>{task.title}</h2>
      <p><b>Description:</b> {task.description}</p>
      <p><b>Status:</b> {task.status}</p>
      <p><b>Deadline:</b> {new Date(task.deadline).toLocaleDateString()}</p>
      <p><b>Assigned To:</b> {task.assignedUserId?.name}</p>
      <p><b>Created By:</b> {task.createdBy?.name}</p>

      {user.role === "intern" && (
        <div className="stack">
          <label>Update Status: </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <button onClick={handleStatusChange}>Save</button>
        </div>
      )}

      {user.role === "manager" && (
        <div className="stack">
          <h3>Edit Task</h3>
          <input value={task.title} onChange={(e) => setTask({ ...task, title: e.target.value })} />
          <textarea value={task.description} onChange={(e) => setTask({ ...task, description: e.target.value })} />
          <input type="date" value={task.deadline?.split("T")[0]} onChange={(e) => setTask({ ...task, deadline: e.target.value })} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <button onClick={handleUpdate}>Update Task</button>
          <button onClick={handleDelete} className="danger">Delete Task</button>
        </div>
      )}
    </div>
  );
};

export default TaskDetails;
