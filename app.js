const express=require('express');
const path=require('path');
const fs=require('fs');

const app=express();

const planetsData=JSON.parse(fs.readFileSync('data.json',"utf-8"));

app.use(express.static(path.join(__dirname,'public')));

app.set('view engine','ejs');
app.set('views',path.join(__dirname,'public','views'));

app.get("/",(req,res)=>{
    let planet = planetsData.find(e=>e.name==="Mercury");
    res.render("home",{planet,planetsData});
});

app.get("/:name",(req,res)=>{
    let planetName=req.params.name;
    let planet = planetsData.find(e=>e.name==planetName);
    res.render("home",{planet,planetsData});
});

const PORT=3337;

app.listen(PORT,(err)=>{
    if(err){
        console.log("Port Not Working");
    }else{
        console.log("Port running on "+PORT);
    }
})