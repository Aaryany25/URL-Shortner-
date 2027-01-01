import express from "express"
// import {ConnectDB} from "./db/db.js"
import UserRouter from "./routes/user.routes.js"
import {authMiddleware} from "./middleware/auth.middleware.js"
const app = express()

    app.listen(3000,()=>{
    console.log("server is Running")
})

app.use(express.json())
app.use(authMiddleware)
app.use("/user",UserRouter)
app.get("/",(req,res)=>{
    return res.json({
        status:"server is Running "
    })
})
