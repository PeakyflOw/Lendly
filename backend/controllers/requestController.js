// import BorrowRequest from "../models/BorrowRequest.js";
// import Item from "../models/Item.js";
// import User from "../models/User.js";

// // CREATE A BORROWING REQUEST
// export const createRequest = async (req, res) => {
//     try {
//         const borrowerId = req.header("x-user-id");
//         const { itemId, dueDate } = req.body;

//         if (!borrowerId || !itemId || !dueDate) {
//             return res.status(400).json({
//                 message: "Borrower ID, item ID and due date are required"
//             });
//         }

//         const borrower = await User.findById(borrowerId);

//         if (!borrower) {
//             return res.status(404).json({
//                 message: "Borrower not found"
//             });
//         }

//         const item = await Item.findById(itemId);

//         if (!item) {
//             return res.status(404).json({
//                 message: "Item not found"
//             });
//         }

//         if (item.owner.toString() === borrowerId) {
//             return res.status(400).json({
//                 message: "You cannot borrow your own item"
//             });
//         }

//         if (item.status !== "available") {
//             return res.status(400).json({
//                 message: "This item is not available"
//             });
//         }

//         if (Number.isNaN(Date.parse(dueDate)) ||
//             new Date(dueDate) <= new Date()) {
//             return res.status(400).json({
//                 message: "Due date must be a valid future date"
//             });
//         }

//         const existingRequest = await BorrowRequest.findOne({
//             item: itemId,
//             borrower: borrowerId,
//             status: { $in: ["pending", "approved", "borrowed"] }
//         });

//         if (existingRequest) {
//             return res.status(409).json({
//                 message: "You already have an active request for this item"
//             });
//         }

//         const request = await BorrowRequest.create({
//             item: itemId,
//             owner: item.owner,
//             borrower: borrowerId,
//             dueDate,
//             status: "pending"
//         });

//         res.status(201).json({
//             success: true,
//             message: "Borrowing request submitted",
//             request
//         });

//     } catch (error) {
//         res.status(400).json({
//             success: false,
//             message: error.message
//         });
//     }
// };


// // READ YOUR REQUESTS
// export const getRequests = async (req, res) => {
//     try {
//         const userId = req.header("x-user-id");

//         if (!userId) {
//             return res.status(400).json({
//                 message: "User ID is required"
//             });
//         }

//         const user = await User.findById(userId);

//         if (!user) {
//             return res.status(404).json({
//                 message: "User not found"
//             });
//         }

//         const requests = await BorrowRequest.find({
//             $or: [
//                 { borrower: userId },
//                 { owner: userId }
//             ]
//         })
//         .populate("item", "name category condition")
//         .populate("borrower", "username")
//         .populate("owner", "username")
//         .sort({ requestDate: -1 });

//         res.status(200).json({
//             success: true,
//             requests
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// };


// // READ ONE REQUEST
// export const getRequestById = async (req, res) => {
//     try {
//         const userId = req.header("x-user-id");

//         if (!userId) {
//             return res.status(400).json({
//                 message: "User ID is required"
//             });
//         }

//         const request = await BorrowRequest.findById(req.params.id)
//             .populate("item", "name category condition")
//             .populate("borrower", "username")
//             .populate("owner", "username");

//         if (!request) {
//             return res.status(404).json({
//                 message: "Request not found"
//             });
//         }

//         const isParticipant =
//             request.borrower._id.toString() === userId ||
//             request.owner._id.toString() === userId;

//         if (!isParticipant) {
//             return res.status(403).json({
//                 message: "You cannot view this request"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             request
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: "Invalid request ID or user ID"
//         });
//     }
// };


// // APPROVE OR REJECT A REQUEST
// export const decideRequest = async (req, res) => {
//     try {
//         const ownerId = req.header("x-user-id");
//         const { decision } = req.body;

//         if (!ownerId) {
//             return res.status(400).json({
//                 message: "Owner ID is required"
//             });
//         }

//         if (!["approved", "rejected"].includes(decision)) {
//             return res.status(400).json({
//                 message: "Decision must be approved or rejected"
//             });
//         }

//         const request = await BorrowRequest.findById(req.params.id);

//         if (!request) {
//             return res.status(404).json({
//                 message: "Request not found"
//             });
//         }

//         if (request.owner.toString() !== ownerId) {
//             return res.status(403).json({
//                 message: "Only the item owner can decide this request"
//             });
//         }

//         if (request.status !== "pending") {
//             return res.status(400).json({
//                 message: "This request has already been processed"
//             });
//         }

//         if (decision === "approved") {
//             // Only one pending request can reserve an available item.
//             const updatedItem = await Item.findOneAndUpdate(
//                 {
//                     _id: request.item,
//                     status: "available"
//                 },
//                 {
//                     $set: { status: "borrowed" }
//                 },
//                 {
//                     new: true
//                 }
//             );

//             if (!updatedItem) {
//                 return res.status(409).json({
//                     message: "This item is no longer available"
//                 });
//             }
//         }

//         request.status = decision;
//         await request.save();

//         res.status(200).json({
//             success: true,
//             message: `Request ${decision} successfully`,
//             request
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// };

// // BORROWER REQUESTS A RETURN
// export const requestReturn = async (req, res) => {
//     try {
//         const borrowerId = req.header("x-user-id");

//         if (!borrowerId) {
//             return res.status(400).json({
//                 message: "Borrower ID is required"
//             });
//         }

//         const request = await BorrowRequest.findById(req.params.id);

//         if (!request) {
//             return res.status(404).json({
//                 message: "Request not found"
//             });
//         }

//         if (request.borrower.toString() !== borrowerId) {
//             return res.status(403).json({
//                 message: "Only the borrower can request a return"
//             });
//         }

//         if (!["approved", "borrowed"].includes(request.status)) {
//             return res.status(400).json({
//                 message: "This item cannot be returned in its current state"
//             });
//         }

//         request.status = "return_requested";
//         await request.save();

//         res.status(200).json({
//             success: true,
//             message: "Return request submitted",
//             request
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// };

// // OWNER CONFIRMS THE RETURN
// export const confirmReturn = async (req, res) => {
//     try {
//         const ownerId = req.header("x-user-id");

//         if (!ownerId) {
//             return res.status(400).json({
//                 message: "Owner ID is required"
//             });
//         }

//         const request = await BorrowRequest.findById(req.params.id);

//         if (!request) {
//             return res.status(404).json({
//                 message: "Request not found"
//             });
//         }

//         if (request.owner.toString() !== ownerId) {
//             return res.status(403).json({
//                 message: "Only the owner can confirm the return"
//             });
//         }

//         if (request.status !== "return_requested") {
//             return res.status(400).json({
//                 message: "No return request is awaiting confirmation"
//             });
//         }

//         const item = await Item.findOneAndUpdate(
//             {
//                 _id: request.item,
//                 status: "borrowed"
//             },
//             {
//                 $set: { status: "available" }
//             },
//             {
//                 new: true
//             }
//         );

//         if (!item) {
//             return res.status(409).json({
//                 message: "Item is not currently marked as borrowed"
//             });
//         }

//         request.status = "returned";
//         request.returnedAt = new Date();

//         await request.save();

//         res.status(200).json({
//             success: true,
//             message: "Return confirmed successfully",
//             request
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// };

// // GET OVERDUE REQUESTS
// export const getOverdueRequests = async (req, res) => {
//     try {
//         const userId = req.header("x-user-id");

//         if (!userId) {
//             return res.status(400).json({
//                 message: "User ID is required"
//             });
//         }

//         const user = await User.findById(userId);

//         if (!user) {
//             return res.status(404).json({
//                 message: "User not found"
//             });
//         }

//         const requests = await BorrowRequest.find({
//             $or: [
//                 { borrower: userId },
//                 { owner: userId }
//             ],
//             dueDate: { $lt: new Date() },
//             status: {
//                 $in: ["approved", "borrowed", "return_requested"]
//             }
//         })
//         .populate("item", "name category")
//         .populate("borrower", "username")
//         .populate("owner", "username")
//         .sort({ dueDate: 1 });

//         res.status(200).json({
//             success: true,
//             count: requests.length,
//             requests
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         });
//     }
// };



import query from "../utils/db.js";
import { pool } from "../config/database.js";

// CREATE A BORROWING REQUEST
export const createRequest = async (req, res) => {
    try {
        // JWT middleware provides the authenticated user's ID
        const borrowerId = req.user.id;
        const { itemId, dueDate } = req.body;

        if (!itemId || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Item ID and due date are required"
            });
        }

        if (
            Number.isNaN(Date.parse(dueDate)) ||
            new Date(dueDate) <= new Date()
        ) {
            return res.status(400).json({
                success: false,
                message: "Due date must be a valid future date"
            });
        }

        const itemResult = await query(
            "SELECT * FROM items WHERE id = $1",
            [itemId]
        );

        const item = itemResult.rows[0];

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        if (item.owner_id === borrowerId) {
            return res.status(400).json({
                success: false,
                message: "You cannot borrow your own item"
            });
        }

        if (item.status !== "available") {
            return res.status(400).json({
                success: false,
                message: "This item is not available"
            });
        }

        const existingRequest = await query(
            `SELECT id FROM borrow_requests
             WHERE item_id = $1
             AND borrower_id = $2
             AND status IN ('pending', 'approved', 'borrowed')`,
            [itemId, borrowerId]
        );

        if (existingRequest.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "You already have an active request for this item"
            });
        }

        const result = await query(
            `INSERT INTO borrow_requests
             (item_id, owner_id, borrower_id, due_date, status)
             VALUES ($1, $2, $3, $4, 'pending')
             RETURNING *`,
            [itemId, item.owner_id, borrowerId, dueDate]
        );

        return res.status(201).json({
            success: true,
            message: "Borrowing request submitted",
            request: result.rows[0]
        });

    } catch (error) {
        console.error("Create request error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not create borrowing request"
        });
    }
};


// READ YOUR REQUESTS
export const getRequests = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await query(
            `SELECT
                br.*,
                i.name AS "itemName",
                i.category AS "itemCategory",
                i.condition AS "itemCondition",
                borrower.username AS "borrowerUsername",
                owner.username AS "ownerUsername"
             FROM borrow_requests br
             JOIN items i ON br.item_id = i.id
             JOIN users borrower ON br.borrower_id = borrower.id
             JOIN users owner ON br.owner_id = owner.id
             WHERE br.borrower_id = $1 OR br.owner_id = $1
             ORDER BY br.request_date DESC`,
            [userId]
        );

        return res.status(200).json({
            success: true,
            requests: result.rows
        });

    } catch (error) {
        console.error("Get requests error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not retrieve borrowing requests"
        });
    }
};


// READ ONE REQUEST
export const getRequestById = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await query(
            `SELECT
                br.*,
                i.name AS "itemName",
                i.category AS "itemCategory",
                i.condition AS "itemCondition",
                borrower.username AS "borrowerUsername",
                owner.username AS "ownerUsername"
             FROM borrow_requests br
             JOIN items i ON br.item_id = i.id
             JOIN users borrower ON br.borrower_id = borrower.id
             JOIN users owner ON br.owner_id = owner.id
             WHERE br.id = $1`,
            [req.params.id]
        );

        const request = result.rows[0];

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (
            request.borrower_id !== userId &&
            request.owner_id !== userId
        ) {
            return res.status(403).json({
                success: false,
                message: "You cannot view this request"
            });
        }

        return res.status(200).json({
            success: true,
            request
        });

    } catch (error) {
        console.error("Get request error:", error.message);

        return res.status(400).json({
            success: false,
            message: "Invalid request ID"
        });
    }
};


// APPROVE OR REJECT A REQUEST
export const decideRequest = async (req, res) => {
    let client;
    let transactionStarted = false;

    try {
        const ownerId = req.user.id;
        const { decision } = req.body;
        const requestId = req.params.id;

        if (!["approved", "rejected"].includes(decision)) {
            return res.status(400).json({
                success: false,
                message: "Decision must be approved or rejected"
            });
        }

        client = await pool.connect();

        await client.query("BEGIN");
        transactionStarted = true;

        const requestResult = await client.query(
            `SELECT * FROM borrow_requests
             WHERE id = $1 FOR UPDATE`,
            [requestId]
        );

        const request = requestResult.rows[0];

        if (!request) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (request.owner_id !== ownerId) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(403).json({
                success: false,
                message: "Only the item owner can decide this request"
            });
        }

        if (request.status !== "pending") {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(400).json({
                success: false,
                message: "This request has already been processed"
            });
        }

        if (decision === "approved") {
            const itemResult = await client.query(
                `UPDATE items
                 SET status = 'borrowed'
                 WHERE id = $1 AND status = 'available'
                 RETURNING id`,
                [request.item_id]
            );

            if (itemResult.rows.length === 0) {
                await client.query("ROLLBACK");
                transactionStarted = false;

                return res.status(409).json({
                    success: false,
                    message: "This item is no longer available"
                });
            }
        }

        const updatedRequest = await client.query(
            `UPDATE borrow_requests
             SET status = $1
             WHERE id = $2
             RETURNING *`,
            [decision, requestId]
        );

        await client.query("COMMIT");
        transactionStarted = false;

        return res.status(200).json({
            success: true,
            message: `Request ${decision} successfully`,
            request: updatedRequest.rows[0]
        });

    } catch (error) {
        if (client && transactionStarted) {
            try {
                await client.query("ROLLBACK");
            } catch (rollbackError) {
                console.error("Rollback error:", rollbackError.message);
            }
        }

        console.error("Decide request error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not process borrowing request"
        });

    } finally {
        if (client) {
            client.release();
        }
    }
};


// BORROWER REQUESTS A RETURN
export const requestReturn = async (req, res) => {
    try {
        const borrowerId = req.user.id;
        const requestId = req.params.id;

        const result = await query(
            `UPDATE borrow_requests
             SET status = 'return_requested'
             WHERE id = $1
             AND borrower_id = $2
             AND status IN ('approved', 'borrowed')
             RETURNING *`,
            [requestId, borrowerId]
        );

        if (result.rows.length === 0) {
            const check = await query(
                "SELECT * FROM borrow_requests WHERE id = $1",
                [requestId]
            );

            if (check.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Request not found"
                });
            }

            if (check.rows[0].borrower_id !== borrowerId) {
                return res.status(403).json({
                    success: false,
                    message: "Only the borrower can request a return"
                });
            }

            return res.status(400).json({
                success: false,
                message: "This item cannot be returned in its current state"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Return request submitted",
            request: result.rows[0]
        });

    } catch (error) {
        console.error("Request return error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not submit return request"
        });
    }
};


// OWNER CONFIRMS THE RETURN
export const confirmReturn = async (req, res) => {
    let client;
    let transactionStarted = false;

    try {
        const ownerId = req.user.id;
        const requestId = req.params.id;

        client = await pool.connect();

        await client.query("BEGIN");
        transactionStarted = true;

        const requestResult = await client.query(
            `SELECT * FROM borrow_requests
             WHERE id = $1 FOR UPDATE`,
            [requestId]
        );

        const request = requestResult.rows[0];

        if (!request) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (request.owner_id !== ownerId) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(403).json({
                success: false,
                message: "Only the owner can confirm the return"
            });
        }

        if (request.status !== "return_requested") {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(400).json({
                success: false,
                message: "No return request is awaiting confirmation"
            });
        }

        const itemResult = await client.query(
            `UPDATE items
             SET status = 'available'
             WHERE id = $1 AND status = 'borrowed'
             RETURNING id`,
            [request.item_id]
        );

        if (itemResult.rows.length === 0) {
            await client.query("ROLLBACK");
            transactionStarted = false;

            return res.status(409).json({
                success: false,
                message: "Item is not currently marked as borrowed"
            });
        }

        const updatedRequest = await client.query(
            `UPDATE borrow_requests
             SET status = 'returned',
                 returned_at = NOW()
             WHERE id = $1
             RETURNING *`,
            [requestId]
        );

        await client.query("COMMIT");
        transactionStarted = false;

        return res.status(200).json({
            success: true,
            message: "Return confirmed successfully",
            request: updatedRequest.rows[0]
        });

    } catch (error) {
        if (client && transactionStarted) {
            try {
                await client.query("ROLLBACK");
            } catch (rollbackError) {
                console.error("Rollback error:", rollbackError.message);
            }
        }

        console.error("Confirm return error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not confirm item return"
        });

    } finally {
        if (client) {
            client.release();
        }
    }
};


// GET OVERDUE REQUESTS
export const getOverdueRequests = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await query(
            `SELECT
                br.*,
                i.name AS "itemName",
                i.category AS "itemCategory",
                borrower.username AS "borrowerUsername",
                owner.username AS "ownerUsername"
             FROM borrow_requests br
             JOIN items i ON br.item_id = i.id
             JOIN users borrower ON br.borrower_id = borrower.id
             JOIN users owner ON br.owner_id = owner.id
             WHERE (br.borrower_id = $1 OR br.owner_id = $1)
             AND br.due_date < NOW()
             AND br.status IN ('approved', 'borrowed', 'return_requested')
             ORDER BY br.due_date ASC`,
            [userId]
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            requests: result.rows
        });

    } catch (error) {
        console.error("Get overdue requests error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Could not retrieve overdue requests"
        });
    }
};

