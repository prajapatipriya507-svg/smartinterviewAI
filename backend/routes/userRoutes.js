import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get("/profile", authMiddleware, (req, res) => {
    // Access req.userId set by authMiddleware
    res.json({
        message: "Protected route accessed",
        userId: req.userId,
    });
});

export default router;