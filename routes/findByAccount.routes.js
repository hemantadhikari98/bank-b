const express = require("express");
const router = express.Router();
const controller = require("../controller/controller");
const cutomersSchema = require("../model/customers.model");

router.post("/",(req,res)=>{
    controller.findByAccountNo(req,res,cutomersSchema)
});

module.exports = router;