const express = require("express");
const router=express.Router();
const Faculty=require("../Models/Faculty");


//create
router.post("/faculties",async(req,res)=>{
    const faculty = new Factlty(req.body);
    await faculty.save();
    res.send(faculty);
});

//Read
router.get("/faculties", async (req, res) => {
        const faculties = await Faculty.find();
        res.send(faculties);
    
});


module.exports = router;