import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { getDashboardOverview } from "../controllers/dashboardController.js";

const router = express.Router();

// Route to get dashboard overview
router.get("/overview", authMiddleware, getDashboardOverview);

export default router;