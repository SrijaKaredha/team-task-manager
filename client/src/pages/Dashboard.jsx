import { useState } from "react";

function Dashboard() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
    alert("Task Added Successfully");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard</h1>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
            marginRight: "10px"
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px 20px",
            background: "green",
            color: "white",
            border: "none"
          }}
        >
          Add Task
        </button>
      </div>

      <h2 style={{ marginTop: "30px" }}>Task List</h2>

      {tasks.map((item, index) => (
        <div
          key={index}
          style={{
            background: "white",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "8px"
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

export default Dashboard;