// import express from "express";
// import { loginUser } from "../controllers/authController.js";
// import { loginValidator } from "../middleware/validators.js";
// import validateRequest from "../middleware/validationMiddleware.js";

// const router = express.Router();

// router.post("/login", loginUser);
// router.post("/login", loginValidator, validateRequest, loginUser);

// export default router;

import express from "express";
import { loginUser } from "../controllers/authController.js";
import { loginValidator } from "../middleware/validators.js";
import validateRequest from "../middleware/validationMiddleware.js";

const router = express.Router();

router.post("/login", loginValidator, validateRequest, loginUser);

export default router;