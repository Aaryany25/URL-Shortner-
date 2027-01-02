import {verifyToken} from "../utils/token.js"
export function authMiddleware(req,res,next){
    const authHeader = req.headers["authorization"]
if(!authHeader) return next()
if(!authHeader.startsWith("Bearer"))
    return res.status(401).json({message:"Invalid token"})

const[_,token] = authHeader.split(" ")
const payload = verifyToken(token)
req.user = payload 
next()
}

export function EnsureAuth(req,res,next){
    const userId = req.user?.id

if(!userId) return res.status(401).json({error:"Unauthorized"})

    return req.user?.id
next()
}