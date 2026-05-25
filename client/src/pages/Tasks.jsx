import { useState } from "react"
import axios from "axios"

function Tasks() {
  const [title, setTitle] = useState("")

  const addTask = async () => {
    try {
      await axios.post(
        "http://localhost:5000/add-task",
        {
          title
        }
      )

      alert("Task Added Successfully")
      setTitle("")

    } catch (error) {
      alert("Error")
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-6">
        Tasks
      </h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="border p-3 rounded-lg mr-3"
      />

      <button
        onClick={addTask}
        className="bg-green-500 text-white px-6 py-3 rounded-lg"
      >
        Add Task
      </button>

    </div>
  )
}

export default Tasks