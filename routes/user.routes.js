import express from "express"

import {createUser,LoginUser} from"../controller/User.controller.js"
const router = express.Router()

router.post('/signup',createUser)
router.post('/login',LoginUser)
export default router