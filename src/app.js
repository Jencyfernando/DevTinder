const express= require("express");
const app= express();

app.get("/", (req, res) => {
    res.send("hello from express server");
});

app.get("/hi",(req,res)=>{
    res.send("Hii Hii");
});

app.get("/hello",(req,res)=>{
    res.send("Hello Helo");
});


app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})