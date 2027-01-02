import express from "express";
import {EnsureAuth} from "../middleware/auth.middleware.js"
import {GetShortURL,GetAllShortURL,RedirectToLongURL,DeleteShortURL} from "../controller/url.controller.js"
const router = express.Router();


router.post("/shorten",EnsureAuth,GetShortURL)
router.get("/urls",EnsureAuth,GetAllShortURL)
router.delete("/:id",EnsureAuth,DeleteShortURL)


router.get("/:code",RedirectToLongURL)
export default router;