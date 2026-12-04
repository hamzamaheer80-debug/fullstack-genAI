const express = require("express")
const authController = require("../controllers/auth.controllers")
const authMiddleware = require('../middlewares/auth')

const authRouter = express.Router()

/**
 * @route POST /api/auth/register
 * @description register a new user
 * @access  Pubilc 
 */

authRouter.post("/register", authController.registerUserController )

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access  Pubilc 
 */

authRouter.post("/login", authController.loginUserController)

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access  pubilc 
 */

authRouter.get("/logout", authController.logoutUserController)


/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access  private
 */

authRouter.get("/get-me", authMiddleware.authUserOptional, authController.getMeController )


module.exports = authRouter