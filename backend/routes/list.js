const router= require("express").Router();
const User=require("../models/user");
const List=require("../models/list");

router.post("/addTask",async(req,res)=>{
try {
    const{title,body,email}=req.body;
const existingUser=await User.findOne({email});
if(existingUser){
    const list=new List({title,body,user:existingUser});
    await list.save();
    existingUser.list.push(list);
    existingUser.save();
    return res.status(200).json({list});
}
} catch (error) {
    
}
})

module.exports=router