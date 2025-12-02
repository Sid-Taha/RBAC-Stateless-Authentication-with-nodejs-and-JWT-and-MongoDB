require("dotenv/config")
const express = require("express")
const {connectMongoDb} = require("./db/connection")
const userRoute = require("./routes/user.routes")
const cookieParser = require('cookie-parser')

const app = express()
const PORT = 8000

// build a connection to database
connectMongoDb(process.env.MongoDB_URL).then(()=>{console.log("MongoDb Connected!")})

app.use(express.json())
app.use(cookieParser())
app.use("/user", userRoute)


app.listen(PORT, ()=>{console.log("server is up and running on port 8000")})