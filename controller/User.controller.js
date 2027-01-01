
import {db} from "../db/db.js"
import { UserTable } from "../models/user.model.js"
import 'dotenv/config';
import { SignUpPostRequest ,LoginPostRequest } from "../validations/user.validation.js"
import { hashPassword } from "../utils/Hash.js"
import {getUserByEmail} from"../services/user.services.js"
import { generateToken } from "../utils/token.js"
// import  jwt  from "jsonwebtoken"

export async function createUser(req,res){

 const validationResult =await SignUpPostRequest.safeParseAsync(req.body)

    if(validationResult.error){
        return res.status(400).json({error:validationResult.error.format})
    }
    const {firstName,lastName , email,password}= validationResult.data
const [existingUser] = await getUserByEmail(email)

if(existingUser){
  return  res.status(400).json({
        error:"User Already  Exist"
    })
}
const {salt,password:HashPassword} = hashPassword(password)
// console.log(createUser(validationResult.data))                  
const [user] = await db.insert(UserTable).values({
email,
firstName,
lastName,
password:HashPassword,
salt 
}).returning({id:UserTable.id})
return res.status(201).json({
data:{userId : user.id,salt:user.salt}
})
}

export async function LoginUser(req,res){
 const validationResult = await LoginPostRequest.safeParse(req.body)
   if(validationResult.error){
        return res.status(400).json({error:validationResult.error.format})
    }
const {email,password} = validationResult.data 

const [user] = await getUserByEmail(email)

if(!user){
    return res.status(400).json({"error":"User Does not Exist"})
}
const {password:HashedPassword} = hashPassword(password,user.salt)

if(user.password !== HashedPassword){
    return res.status(400).json({
        error:"Invalid PAssword"
    })

}
const token =await  generateToken({id:user.id})
return res.json({token})
}