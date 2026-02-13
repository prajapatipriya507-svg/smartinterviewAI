import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';

// Create a router
const router = express.Router();

// Define routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

export default router; 