const Lead = require("./models/Lead");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/crmDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const Lead = require("./models/Lead");

app.post("/add", async (req,res)=>{
    const lead = new Lead(req.body);
    await lead.save();
    res.send("Lead Added");
});

app.get("/leads", async (req,res)=>{
    const leads = await Lead.find();
    res.json(leads);
});

app.listen(5000, ()=>console.log("Server running on port 5000"));
