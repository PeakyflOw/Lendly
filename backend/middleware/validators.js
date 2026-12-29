import { body, param } from "express-validator";

export const registerValidator = [
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required"),

    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email"),

    body("password")
        .isLength({ min: 8 })
        .withMessage("Password must contain at least 8 characters"),

    body("preferredLanguage")
        .optional()
        .isIn(["en", "zh"])
        .withMessage("Language must be en or zh")
];

export const loginValidator = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("Enter a valid email"),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
];

export const itemValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Item name is required"),

    body("description")
        .trim()
        .notEmpty()
        .withMessage("Description is required"),

    body("category")
        .trim()
        .notEmpty()
        .withMessage("Category is required"),

    body("condition")
        .isIn(["New", "Good", "Fair", "Poor"])
        .withMessage("Invalid item condition")
];

export const requestValidator = [
    body("itemId")
        .isMongoId()
        .withMessage("Invalid item ID"),

    body("dueDate")
        .isISO8601()
        .withMessage("Enter a valid due date")
];

export const mongoIdValidator = [
    param("id")
        .isMongoId()
        .withMessage("Invalid MongoDB ID")
];