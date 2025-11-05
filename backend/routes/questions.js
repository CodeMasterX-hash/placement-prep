import express from "express";
import { listByCategory, getQuestion } from "../controllers/questionController.js";
const router = express.Router();

router.get("/", listByCategory); // all
router.get("/category/:category", listByCategory);
router.get("/:id", getQuestion);

export default router;
