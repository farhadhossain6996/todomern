const router = require("express").Router();
const User = require("../models/user");
const List = require("../models/list");

//Create
router.post("/addTask", async (req, res) => {
  try {
    const { title, body, email } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const list = new List({ title, body, user: existingUser });
      await list.save();
      existingUser.list.push(list);
      await existingUser.save();
      return res.status(200).json({ list });
    }
  } catch (error) {
    console.log(error);
  }
});

//UpDate
router.put("/updateTask/:id", async (req, res) => {
  try {
    const { title, body, email } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const list = await List.findByIdAndUpdate(
        req.params.id,
        { title, body },
        { new: true }
      );
      return res.status(200).json({ message: "Task Updated", list });
    }
  } catch (error) {
    console.log(error);
  }
});

//delete
router.delete("/deleteTask/:id", async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await User.findByIdAndUpdate({ email },
      {$pull:{list:req.params.id}}
    );
    if (existingUser) {
      existingUser.list.pull(req.params.id);
      await existingUser.save();
      await List.findByIdAndDelete(req.params.id);
      return res.status(200).json({ message: "Task Deleted" });
    }
  } catch (error) {
    console.log(error);
  }

  //getTask
  router.get("/getTask/:id",async(req,res)=>{
    const list= await List.find({user:req.params.id}).sort({createdAt:-1});
   if(list.length!==0){
     res.status(200).json({list});
   }else{
     res.status(200).json({"message":"No task is Created"});
   }
  })
});


module.exports = router;