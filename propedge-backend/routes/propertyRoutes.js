import express from "express";
import { addProperty, getProperties } from "../controllers/propertyController.js";

const router = express.Router();

router.post("/add", addProperty);
router.get("/all", getProperties);

export default router;
