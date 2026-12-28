const jwt = require('jsonwebtoken')

const authMiddleware = async (req, res, next) => {
    try{
        const token = req.cookies.token

        if(!token){
            return res.status(401).json({ success: false, message: "Access Denied! No token provided!" })
        }

        const decodedPayload = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decodedPayload

        next()
    }catch(err){
        return res.status(500).json({ success: false, message: "Internal server error!", error: err.message })
    }
}

module.exports = authMiddleware