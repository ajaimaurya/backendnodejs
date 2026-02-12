const express=require('express')
const Student=require('../models/Student')

const router=express.Router();

router.post("/add",async(req,res)=>{
    const student=new Student(req.body);
    const result=await student.save();
    res.json(result)
});

router.get("/",(req,res)=>{
    res.send("server show")
})
module.exports=router;

