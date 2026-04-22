require("dotenv").config();
const dbService = require("../services/db.service");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Customers = require("../model/customers.model");

const loginFunc = async (req,res,schema) =>{
    try{
        const {email,password} = req.body;
        const query = {email}
        const dbRes = await dbService.findOneRecord(query,schema);
        if(dbRes){
            const isMatch = await bcrypt.compare(password,dbRes.password);
            if(isMatch){
                if(dbRes.isActive){
                    delete dbRes._doc.password;
                    const db = await Customers.findOne(
                        {email},
                        {_id: 0, accountNo:1}
                    );
                    let payload = null;
                    db ?
                    payload = {
                        ...dbRes._doc,
                        _id : dbRes._id.toString(),
                        accountNo : db.accountNo
                    } : 
                    payload = {
                        ...dbRes._doc,
                        _id : dbRes._id.toString()
                    }
                    const token = await jwt.sign(
                        payload,
                        process.env.JWT_SECRET,
                        {expiresIn : "3h"}
                    )
                    return res.status(200).json({
                        message : "Login success !",
                        isLoged : true,
                        token,
                        userType : dbRes._doc.userType
                     
                    })
                }
                else{
                    return res.status(401).json({
                        message : "You are not active !",
                        isLoged : false 
                    })  
                }
            }
            else{
                return res.status(401).json({
                    message : "Invalid Credencials !",
                    isLoged : false 
                })  
            }
        }
        else{
            return res.status(401).json({
                message : "Invalid Credencials !",
                isLogged : false 
            })
        }
    }catch(error){
        return res.status(500).json({
            message : "Internal Server Error !",
            isLogged : false,
            error 
        })
    }
}
/* const dbRes = await dbService.findOneRecord(query, schema);
console.log("Database Response:", dbRes); // १. डेटा आयो कि आएन हेर्नुहोस्

if(dbRes){
    const isMatch = await bcrypt.compare(password, dbRes.password);
    console.log("Password Match Status:", isMatch); // २. पासवर्ड मिल्यो कि मिलेन?

    if(isMatch){
        console.log("Is User Active?:", dbRes.isActive); // ३. एकाउन्ट एक्टिभ छ?
        if(dbRes.isActive){
            // ... (बाँकी कोड)
        } else {
            return res.status(401).json({ message: "You are not active !" });
        }
    } else {
        return res.status(401).json({ message: "Invalid Credentials (Password mismatch) !" });
    }
} else {
    return res.status(401).json({ message: "Invalid Credentials (User not found) !" });
} */

module.exports = {loginFunc}