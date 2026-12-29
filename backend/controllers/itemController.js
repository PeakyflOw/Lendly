// import Item from "../models/Item.js";
// import User from "../models/User.js";

// // CREATE ITEM
// export const createItem = async (req, res) => {
//     try {
//         const { name, description, category, condition, image } = req.body;
//         const ownerId = req.user.id;

//         if (!ownerId) {
//             return res.status(400).json({
//                 message: "Owner ID is required"
//             });
//         }

//         const owner = await User.findById(ownerId);

//         if (!owner) {
//             return res.status(404).json({
//                 message: "Owner not found"
//             });
//         }

//         const item = await Item.create({
//             owner: ownerId,
//             name,
//             description,
//             category,
//             condition,
//             image
//         });

//         res.status(201).json({
//             success: true,
//             message: "Item created successfully",
//             item
//         });

//     } catch (error) {
//         res.status(400).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// // READ ALL ITEMS
// export const getItems = async (req, res) => {
//     try {
//         const items = await Item.find()
//             .populate("owner", "username");

//         res.status(200).json({
//             success: true,
//             items
//         });

//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// // READ ONE ITEM
// export const getItemById = async (req, res) => {
//     try {
//         const item = await Item.findById(req.params.id)
//             .populate("owner", "username");

//         if (!item) {
//             return res.status(404).json({
//                 message: "Item not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             item
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: "Invalid item ID"
//         });
//     }
// };

// // UPDATE ITEM
// export const updateItem = async (req, res) => {
//     try {
//         const ownerId = req.user.id;

//         if (!ownerId) {
//             return res.status(400).json({
//                 message: "Owner ID is required"
//             });
//         }

//         const item = await Item.findById(req.params.id);

//         if (!item) {
//             return res.status(404).json({
//                 message: "Item not found"
//             });
//         }

//         if (item.owner.toString() !== ownerId) {
//             return res.status(403).json({
//                 message: "You cannot update someone else's item"
//             });
//         }

//         const allowedUpdates = [
//             "name",
//             "description",
//             "category",
//             "condition",
//             "image"
//         ];

//         for (const field of allowedUpdates) {
//             if (req.body[field] !== undefined) {
//                 item[field] = req.body[field];
//             }
//         }

//         await item.save();

//         res.status(200).json({
//             success: true,
//             message: "Item updated successfully",
//             item
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// };

// // DELETE ITEM
// export const deleteItem = async (req, res) => {
//     try {
//         const ownerId = req.user.id;

//         if (!ownerId) {
//             return res.status(400).json({
//                 message: "Owner ID is required"
//             });
//         }

//         const item = await Item.findById(req.params.id);

//         if (!item) {
//             return res.status(404).json({
//                 message: "Item not found"
//             });
//         }

//         if (item.owner.toString() !== ownerId) {
//             return res.status(403).json({
//                 message: "You cannot delete someone else's item"
//             });
//         }

//         await item.deleteOne();

//         res.status(200).json({
//             success: true,
//             message: "Item deleted successfully"
//         });

//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// };


import query from "../utils/db.js";

// CREATE ITEM
export const createItem = async (req, res) => {
    try {
        const { name, description, category, condition } = req.body;
        const ownerId = req.user.id;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Item name is required"
            });
        }

        const result = await query(
            `INSERT INTO items
            (owner_id, name, description, category, condition)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, owner_id AS "ownerId", name,
            description, category, condition, status,
            created_at AS "createdAt"`,
            [
                ownerId,
                name,
                description || null,
                category || null,
                condition || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Item created successfully",
            item: result.rows[0]
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// READ ALL ITEMS
export const getItems = async (req, res) => {
    try {
        const result = await query(
            `SELECT
                i.id,
                i.owner_id AS "ownerId",
                i.name,
                i.description,
                i.category,
                i.condition,
                i.status,
                i.created_at AS "createdAt",
                u.username AS "ownerUsername"
            FROM items i
            JOIN users u ON i.owner_id = u.id
            ORDER BY i.created_at DESC`
        );

        res.status(200).json({
            success: true,
            items: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// READ ONE ITEM
export const getItemById = async (req, res) => {
    try {
        const result = await query(
            `SELECT
                i.id,
                i.owner_id AS "ownerId",
                i.name,
                i.description,
                i.category,
                i.condition,
                i.status,
                i.created_at AS "createdAt",
                u.username AS "ownerUsername"
            FROM items i
            JOIN users u ON i.owner_id = u.id
            WHERE i.id = $1`,
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.status(200).json({
            success: true,
            item: result.rows[0]
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid item ID"
        });
    }
};


// UPDATE ITEM
export const updateItem = async (req, res) => {
    try {
        const ownerId = req.user.id;
        const itemId = req.params.id;

        const allowedUpdates = [
            "name",
            "description",
            "category",
            "condition"
        ];

        const updates = [];
        const values = [];

        for (const field of allowedUpdates) {
            if (req.body[field] !== undefined) {
                values.push(req.body[field]);
                updates.push(`${field} = $${values.length}`);
            }
        }

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        values.push(itemId, ownerId);

        const result = await query(
            `UPDATE items
            SET ${updates.join(", ")}
            WHERE id = $${values.length - 1}
            AND owner_id = $${values.length}
            RETURNING id, owner_id AS "ownerId", name,
            description, category, condition, status,
            created_at AS "createdAt"`,
            values
        );

        if (result.rows.length === 0) {
            const check = await query(
                "SELECT id FROM items WHERE id = $1",
                [itemId]
            );

            if (check.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Item not found"
                });
            }

            return res.status(403).json({
                success: false,
                message: "You cannot update someone else's item"
            });
        }

        res.status(200).json({
            success: true,
            message: "Item updated successfully",
            item: result.rows[0]
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE ITEM
export const deleteItem = async (req, res) => {
    try {
        const ownerId = req.user.id;
        const itemId = req.params.id;

        const result = await query(
            `DELETE FROM items
            WHERE id = $1 AND owner_id = $2
            RETURNING id`,
            [itemId, ownerId]
        );

        if (result.rows.length === 0) {
            const check = await query(
                "SELECT id FROM items WHERE id = $1",
                [itemId]
            );

            if (check.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Item not found"
                });
            }

            return res.status(403).json({
                success: false,
                message: "You cannot delete someone else's item"
            });
        }

        res.status(200).json({
            success: true,
            message: "Item deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
