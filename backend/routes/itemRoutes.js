import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { itemValidator } from "../middleware/validators.js";
import validateRequest from "../middleware/validationMiddleware.js";


import {
    createItem,
    getItems,
    getItemById,
    updateItem,
    deleteItem
} from "../controllers/itemController.js";

const router = express.Router();

router.post("/", authMiddleware, itemValidator, validateRequest, createItem);
router.get("/", getItems);
router.get("/:id", getItemById);
router.put("/:id", authMiddleware, updateItem);
router.delete("/:id", authMiddleware, deleteItem);

export default router;