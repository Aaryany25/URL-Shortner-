import {db} from "../db/db.js"
import  createUrlSchema from "../validations/request.validation.js"
import {urlTable} from "../models/index.js"
import {nanoid} from "nanoid"
import {eq,and} from "drizzle-orm"
const GetShortURL =async(req,res)=>{


    const validationResult = await createUrlSchema.safeParseAsync(req.body)

if(validationResult.error) return res.status(400).json({error:validationResult.error.issues[0].message})

    const {url,code} = validationResult.data

    const shortCode = code ?? nanoid(6)
   const [result]= await db.insert(urlTable).values({
        shortCode,
        TargetUrl:url,
        UserId:userId

    }).returning({
        id:urlTable.id,
        shortCode:urlTable.shortCode,
        TargetUrl:urlTable.TargetUrl,
    })

    return res.status(201).json({
        message:"URL shortened successfully",
        id:result.id,
        shortCode:result.shortCode,
        TargetUrl:result.TargetUrl,
    })
}
const RedirectToLongURL =async(req,res)=>{
   const code = req.params.code
    const [result]=await db.select(
        {targetURL:urlTable.TargetUrl})
        .from(urlTable)
        .where(eq(urlTable.shortCode,code))

    if(!result) return res.status(404).json({error:"URL not found"})
    // return res.json({targetURL:result.targetURL})
return res.redirect(result.targetURL)
}

const GetAllShortURL =async()=>{


    const codes = await db.select().from(urlTable).where(eq(urlTable.UserId,userId))

    return res.json({codes})
}
const DeleteShortURL =async(req,res)=>{
   
const id = req.params.id
const result = await db.delete(urlTable).where(and(eq(urlTable.id,id),eq(urlTable.UserId,userId)))

return res.status(200).json({message:"URL deleted successfully"})
}

// const UpdateShortURL= async(req,res)=>{

// } 
export {GetShortURL,RedirectToLongURL,GetAllShortURL,DeleteShortURL}