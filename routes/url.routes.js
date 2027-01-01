import express from "express";
import {GetShortURL,GetAllShortURL,RedirectToLongURL,DeleteShortURL} from "../controller/url.controller.js"
const router = express.Router();


router.post("/shorten",GetShortURL)
router.get("/urls",GetAllShortURL)
router.delete("/:id",DeleteShortURL)


router.get("/:code",RedirectToLongURL)
export default router;