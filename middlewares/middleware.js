const jwt = require("jsonwebtoken");

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175"
];

const verifyToken = (req,res,next) =>{
    try{
        //Check Origin
        const origin = req.headers.origin;
        if(origin && !allowedOrigins.includes(origin)){
            return res.status(403).json({message: "Access denied"});
        }
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer")){
            return res.status(401).json({message: "Unauthorized token missing."})
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        return res.status(401).json({message: "Invalid or epired token !"});
    }
};

//Allow Admin
const isAdmin = (req,res,next) =>{
    if(req.user?.userType === "admin"){
        return next();
    }
    return res.status(403).json({message: "Access denied:"})
}

//Allow Admin or Employee
const isAdminEmployee = (req,res,next) =>{
    if(["admin", "employee"].includes(req.user?.userType)) {
        return next();
    }
    return res.status(403).json({message: "Access denied"});
}

//Allow Admin, Employee or Customer
const isAdminEmployeeCustomer = (req,res,next) =>{
    if(["admin", "employee","customer"].includes(req.user?.userType)) {
        return next();
    }
    return res.status(403).json({message: "Access denied"});
}

module.exports = {verifyToken,isAdmin,isAdminEmployee,isAdminEmployeeCustomer}
