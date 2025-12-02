const user_collection = require("../model/user.model")
const session_collection = require("../model/session.model")
const jwt = require("jsonwebtoken")


// ------------------------------------------ Signup
exports.signupFunction = async (req, res)=>{
    const {userName, email, password} = req.body

    // find email in database
    const existingUser = await user_collection.findOne({email})
    if(existingUser){
        return res.status(400).json({error: "Email already exists, you can't signup with this email, please login"})
    }

    // create user data into database
    const userCreate = await user_collection.insertOne({
        name: userName,
        email: email,
        password: password
    })

    return res.status(201).json({status: "Account created Successful", data: userCreate })

}




// ------------------------------------------ Login
exports.loginFunction = async (req, res)=>{
    const {email, password} = req.body

    // find user by email from database
    const userDataFound = await user_collection.findOne({email})
    if(!userDataFound){
        return res.status(400).json({error: "Email dose not exists, Please signup"})
    }
    // later we will use bcrypt for password
    if(password !== userDataFound.password){
        return res.status(400).json({error: "password is invalid"})
    }

    // JWT payload
    const payload = {
        _id: userDataFound._id, // userId in user table == JWT _id
        name: userDataFound.name,
        email: userDataFound.email,
    }
    // create JWT token
    const jwt_token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "7d"})

    // insert jwt_token into session_collection
    await session_collection.insertOne({
        userEmail: userDataFound.email,
        userPassword: userDataFound.password,
        jwtToken: jwt_token
    })
    

    // setting cookie for client with 7 days expiry
    res.cookie("token", jwt_token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 *24 *60 *60 *1000 // 7days
    })

    return res.status(200).json({status: "login successful" })
}




// ------------------------------------------ Home
exports.homeFunction = async (req, res)=>{
    const jwtPayload = req.jwtpayload

    // find the user by jwt user _id from database
    const userFound = await user_collection.findOne({_id: jwtPayload._id})
    if(!userFound){
        return res.status(400).json({error: "user does not exists, please signup"})
    }

    return res.status(200).json({status: "welcome to Home", data: userFound })
}





// ------------------------------------------ Logout
exports.logoutFunction = async (req, res)=>{
    res.clearCookie("token")
    return res.status(200).json({status: "you are logout"})
}




// ------------------------------------------ admin-dashboard
exports.adminDashboardFunction = async (req, res)=>{
    res.end("hello admin")
}