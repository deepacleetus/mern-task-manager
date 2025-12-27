import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Task Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">No tasks available</p>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task._id} className="task-card">
              <h4>{task.title}</h4>
              <p>{task.description}</p>
              <span className={task.completed ? "done" : "pending"}>
                {task.completed ? "Completed" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
