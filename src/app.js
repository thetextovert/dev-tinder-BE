const express = require('express');
const app=express();
const port = 3000;
app.use("/test",(req,res)=>{
    console.log("Test route accessed");
    res.send("Test route working!");
});
app.use('/user',(req,res)=>{
    console.log("User route accessed");
    res.send("User route working!");
})
app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
})
