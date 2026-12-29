// import {
//     createUser,
//     getUser,
//     getUserById,
//     updateUser,
//     deleteUser
// } from "../controllers/userController.js";
// import express from "express";
// import {
//     registerValidator
// } from "../middleware/validators.js";

// import validateRequest from "../middleware/validationMiddleware.js";


// const router = express.Router();

// // CREATE
// router.post("/", registerValidator, validateRequest, createUser);

// // READ ALL
// router.get("/", getUser);

// // READ ONE
// router.get("/:id", getUserById);

// // UPDATE
// router.put("/:id", updateUser);

// // DELETE
// router.delete("/:id", deleteUser);

// export default router;


import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
    createUser,
    getUser,
    getUserById,
    updateUser,
    deleteUser
} from "../controllers/userController.js";

import { registerValidator } from "../middleware/validators.js";
import validateRequest from "../middleware/validationMiddleware.js";

const router = express.Router();

// REGISTER (public)
router.post("/", registerValidator, validateRequest, createUser);

// READ (authenticated)
router.get("/", authMiddleware, getUser);
router.get("/:id", authMiddleware, getUserById);

// UPDATE AND DELETE (authenticated)
router.put("/:id", authMiddleware, updateUser);
router.delete("/:id", authMiddleware, deleteUser);

export default router;

/*
$userBody = '{"username":"Assand","email":"assand@example.edu","password":"Password123!"}'
Invoke-RestMethod -Uri "http://localhost:5000/api/users" `
  -Method Post `
  -ContentType "application/json" `
  -Body $userBody

*/