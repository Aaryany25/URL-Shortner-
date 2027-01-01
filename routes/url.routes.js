import express from "express";
import  createUrlSchema from "../validations/request.validation.js"
import {db} from "../db/db.js"
import {urlTable} from "../models/index.js"
import {nanoid} from "nanoid"
import {eq} from "drizzle-orm"
const router = express.Router();


router.post("/shorten",async(req,res)=>{
const userId = req.user?.id

if(!userId) return res.status(401).json({error:"Unauthorized"})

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
})
router.get("/urls",async(req,res)=>{
    const userId = req.user?.id

if(!userId) return res.status(401).json({error:"Unauthorized"})

    const codes = await db.select().from(urlTable).where(eq(urlTable.UserId,userId))

    return res.json({codes})
})
router.delete(":id",async(req,res)=>{
     const userId = req.user?.id

if(!userId) return res.status(401).json({error:"Unauthorized"})
const id = req.params.id
const result = await db.delete(urlTable).where(and(eq(urlTable.id,id),eq(urlTable.UserId,userId)))

return res.status(200).json({message:"URL deleted successfully"})
})


router.get("/:code",async(req,res)=>{
    const code = req.params.code
    const [result]=await db.select(
        {targetURL:urlTable.TargetUrl})
        .from(urlTable)
        .where(eq(urlTable.shortCode,code))

    if(!result) return res.status(404).json({error:"URL not found"})
    // return res.json({targetURL:result.targetURL})
return res.redirect(result.targetURL)
})
export default router;