const express = require("express");
const router = express.Router();
const tokenService = require("../services/tokenservice");

router.get("/", async (req,res)=>{
    const verified = await tokenService.verifyToken(req,res);
    if(verified.isVerified){
        return res.status(200).json({
            message : "Token verified !",
            data : verified.data,
            isVerified : true
        })
    }else{
        res.status(401).json({
            message : "Unverified User !",
            isVerified : false
        })
    }
});

module.exports = router;