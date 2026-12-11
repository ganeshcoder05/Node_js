import express from "express";
const app =express();

const PORT = 5000;

app.use(express.json());


app.get("/",(req,res)=>{
    res.send("Hello Ganesh,😎tum kaise ho");
});
app.get("/about",(req,res)=>{
    res.send("About Us");
});
app.get("/contect",(req,res)=>{
    res.send("Contect Us");
});
app.get("/user/:id",(req,res)=>{
    res.send(`ÙserId: ${req.params.id}`);
});
app.listen(PORT,()=>{
    console.log(`Server is runing and Up! on: ${PORT}`);
    
});