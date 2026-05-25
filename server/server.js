const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
require("dotenv").config()

const Task = require("./models/Task")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err))

app.get("/", (req, res) => {
  res.send("Server Running")
})

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (
      email === "srijakaredha@gmail.com" &&
      password === "Srija123"
    ) {
      res.json({
        message: "Login Success"
      })
    } else {
      res.status(400).json({
        message: "Invalid credentials"
      })
    }

  } catch (error) {
    res.status(500).json(error)
  }
})

// ADD TASK
app.post("/add-task", async (req, res) => {
  try {
    const newTask = new Task(req.body)

    await newTask.save()

    res.status(201).json({
      message: "Task Added Successfully"
    })

  } catch (error) {
    res.status(500).json(error)
  }
})

// GET TASKS
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find()

    res.status(200).json(tasks)

  } catch (error) {
    res.status(500).json(error)
  }
})

app.listen(5000, () => {
  console.log("Server started on port 5000")
})