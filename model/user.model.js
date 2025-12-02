const {Schema, model} = require("mongoose")


const userSchema = new Schema({
    // _id = khud bna dega
    
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        default: "user"
    }
}, 
{timestamps: true} // jab data create hoga us waqt ka time
)

// collection == Table
const user_collection = model("user_collection", userSchema)

module.exports = user_collection