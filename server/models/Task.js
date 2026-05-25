const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  },

  priority: {
    type: String,
    default: "Medium"
  }
})

module.exports = mongoose.model("Task", taskSchema)