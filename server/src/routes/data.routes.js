import express from "express";
import { getLoadCsv, searchTerrorits } from "../controllers/complaints.controller.js";

const router = express.Router();

router.get("/loadcsv", getLoadCsv);
router.post("/search/terrorist", searchTerrorits);

export default router;
