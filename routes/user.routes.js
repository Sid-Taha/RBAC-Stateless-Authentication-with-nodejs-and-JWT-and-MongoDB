const express = require("express")
const {signupFunction, loginFunction, homeFunction, logoutFunction, adminDashboardFunction} = require("../controllers/user.controller")
const {sessionCheckMiddleware} = require("../middlewares/sessioncheck.middleware")
const {checkRoleMiddleware} = require("../middlewares/roleCheck.middleware")


const router = express.Router()


// --------------------------------------- Signup
router.post("/signup", signupFunction)

// --------------------------------------- Login
router.post("/login", loginFunction)

// --------------------------------------- Home
router.get("/home", sessionCheckMiddleware ,homeFunction)

// --------------------------------------- Logout
router.get("/logout", logoutFunction)

// --------------------------------------- admin-dashboard
router.get("/admin-dashboard",sessionCheckMiddleware, checkRoleMiddleware(["admin"]) ,adminDashboardFunction)




module.exports = router