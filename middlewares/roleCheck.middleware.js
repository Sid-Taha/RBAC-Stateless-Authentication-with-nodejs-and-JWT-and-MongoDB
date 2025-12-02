const user_collection = require("../model/user.model")

exports.checkRoleMiddleware = (allowedRole) => {
    return async (req, res, next) => {
        const jwtPayload = req.jwtpayload

        // find the user by jwt user _id from database
        const userFound = await user_collection.findOne({_id: jwtPayload._id})
        if(!userFound){
            return res.status(400).json({error: "user does not exists, please signup"})
        }

        if(!allowedRole.includes(userFound.role)){
            return res.status(400).json({error: "Access Denied, you do not have permission (Admin Only)"})
        }

        next()
}}