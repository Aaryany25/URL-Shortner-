import jwt from "jsonwebtoken"
import 'dotenv/config'
import {TokenSchema} from "../validations/token.validation.js"
const JWT_SECRET = process.env.JWT_Secret
export function generateToken(payload){
    const ValidatedPayload = TokenSchema.safeParse(payload)
    if(ValidatedPayload.error){
        throw new Error("Invalid Payload")
    }
    const Payload = ValidatedPayload.data
    const token = jwt.sign(Payload,JWT_SECRET)
    return token
}

export function verifyToken(token){
try{
const decoded = jwt.verify(token,JWT_SECRET)
return decoded
}catch(err){
    throw new Error("Invalid Token")
}
}