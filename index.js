const express=require('express');
const connectDB=require('./db');
const app=express();
app.use(express.json());
app.use("/api/students",require("./routes/StudentRoutes"))
connectDB();

const PORT=3000;

app.get('/',(req,res)=>{
    res.send('MongoDB connected successfully!');
});

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});