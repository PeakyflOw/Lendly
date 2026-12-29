import express from "express";

import {
    createRequest,
    getRequests,
    getRequestById,
    decideRequest,
    requestReturn,
    confirmReturn,
    getOverdueRequests
} from "../controllers/requestController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createRequest);
router.get("/", authMiddleware, getRequests);
router.get("/overdue", authMiddleware, getOverdueRequests);
router.get("/:id", authMiddleware, getRequestById);

router.patch("/:id/decision", authMiddleware, decideRequest);
router.patch("/:id/return-request", authMiddleware, requestReturn);
router.patch("/:id/confirm-return", authMiddleware, confirmReturn);
export default router;