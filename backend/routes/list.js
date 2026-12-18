const router = require("express").Router();
const User = require("../models/user");
const List = require("../models/list");

// CREATE
router.post("/addTask", async (req, res) => {
  try {
    const { title, body, description, priority, status, email, userId } = req.body;
    const taskBody = body ?? description ?? "No extra notes added.";

    const existingUser = email
      ? await User.findOne({ email })
      : userId
      ? await User.findById(userId)
      : null;

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const list = new List({
      title,
      body: taskBody,
      priority: priority || "Medium",
      status: status || "Active",
      user: existingUser._id,
    });

    await list.save();
    existingUser.list.push(list._id);
    await existingUser.save();

    return res.status(201).json({ list });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to create task" });
  }
});

// UPDATE
router.put("/updateTask/:id", async (req, res) => {
  try {
    const { title, body, description, priority, status, email, userId } = req.body;

    if (email || userId) {
      const existingUser = email
        ? await User.findOne({ email })
        : await User.findById(userId);
      if (!existingUser) {
        return res.status(404).json({ message: "User not found" });
      }
    }

    const updateFields = {};
    if (title !== undefined) updateFields.title = title;
    if (body !== undefined || description !== undefined) {
      updateFields.body = body ?? description;
    }
    if (priority !== undefined) updateFields.priority = priority;
    if (status !== undefined) updateFields.status = status;

    const list = await List.findByIdAndUpdate(req.params.id, updateFields, {
      new: true,
    });

    if (!list) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task Updated", list });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to update task" });
  }
});

// DELETE
router.delete("/deleteTask/:id", async (req, res) => {
  try {
    const { email, userId } = req.body || {};

    const deletedTask = await List.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (email) {
      await User.findOneAndUpdate(
        { email },
        { $pull: { list: req.params.id } }
      );
    } else if (userId) {
      await User.findByIdAndUpdate(userId, { $pull: { list: req.params.id } });
    } else if (deletedTask.user) {
      await User.findByIdAndUpdate(deletedTask.user, {
        $pull: { list: req.params.id },
      });
    }

    return res.status(200).json({ message: "Task Deleted" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to delete task" });
  }
});

// GET TASKS (বাইরে বের করা হয়েছে!)
router.get("/getTask/:id", async (req, res) => {
  try {
    const list = await List.find({ user: req.params.id }).sort({ createdAt: -1 });
    return res.status(200).json({ list });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

module.exports = router;