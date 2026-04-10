import mongoose from "mongoose";
import Task from "../models/task.js";


export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
};


export const createTask = async (req, res) => {
  try {
    console.log("BODY:", req.body); 

    const { title } = req.body || {}; 

    if (!title || title.trim() === "") {
      return res.status(400).json({ error: "Title is required" });
    }

    const newTask = new Task({ title: title.trim() });

    const savedTask = await newTask.save();

    res.status(201).json(savedTask);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to create task" });
  }
};



export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("ID:", id);
    console.log("BODY:", req.body);

    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    
    const existingTask = await Task.findById(id);
    if (!existingTask) {
      return res.status(404).json({ error: "Task not found" });
    }

   
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      req.body,  
      { new: true }
    );
    console.log("Updated Task:", updatedTask);

    res.status(200).json(updatedTask);

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};



export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to delete task" });
  }
};