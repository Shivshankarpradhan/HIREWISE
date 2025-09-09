import express from "express";
import multer from "multer";
import PdfParse from "pdf-parse";
import { Resumeanalyze } from "../Controller/Resumecontroller.js";


const router = express.Router();
const upload = multer({dest : "uploads/"});

router.post("/analyze" , upload.single("resume") , Resumeanalyze);

export default router;