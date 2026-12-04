const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require("../models/blacklist")

async function authUser(req, res, next){
    const token = req.cookies.token

    if(!token) {
        return res.status(401).json({
            message: "token not provided."
        }) 
    }
    const isTokenBlacklisted = await tokenBlacklistModel.findOne({
        token
    })

    if(isTokenBlacklisted){
        return res.status(401).json({
            message: "token is invalid."
        })
    }


    
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)


        req.user = decoded

        next()

    }catch (err) {
        return res.status(401).json({
            message: "invalid token."
        })
    }

}


/**
 * Same as authUser but never sends 401: sets req.user = null when not logged in.
 * Used by /get-me so a logged-out visitor does not produce a browser console error.
 */
async function authUserOptional(req, res, next) {
    req.user = null
    const token = req.cookies.token
    if (!token) return next()

    const isTokenBlacklisted = await tokenBlacklistModel.findOne({ token })
    if (isTokenBlacklisted) return next()

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        req.user = null
    }
    next()
}


module.exports = { authUser, authUserOptional }
