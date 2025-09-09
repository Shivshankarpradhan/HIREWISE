import express from "express";
import { startInterview , submitAnswer } from "../Controller/InterviewController.js";

const router = express.Router();

router.post('/start' , startInterview);
router.post("/submit" ,submitAnswer);
export default router;