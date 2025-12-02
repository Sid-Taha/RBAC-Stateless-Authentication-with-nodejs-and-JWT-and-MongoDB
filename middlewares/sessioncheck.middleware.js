const jwt = require("jsonwebtoken")


exports.sessionCheckMiddleware = (req, res, next)=>{
    // get token cookie from client cookies table
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({error: "no token there, Please login again"})
    } 

    // verify token from JWT to get payload
    const decodedPayload = jwt.verify(token, process.env.JWT_SECRET)
    if(!decodedPayload){
        return res.status(401).json({error: "something went wrong with session, Please login again"})
    }

    req.jwtpayload = decodedPayload
    
    next()
}