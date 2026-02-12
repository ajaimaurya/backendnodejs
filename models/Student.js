const mongoose=require('mongoose')

const StudentSchema=new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    course:{
        type:String,
        require:true
    },
    age:{
        type:Number
    },
    createAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model("Student",StudentSchema)
