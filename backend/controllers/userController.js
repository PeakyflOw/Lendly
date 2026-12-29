// import User from "../models/User.js";
// import bcrypt from "bcryptjs";

// //CREATE USER
// export const createUser = async (req, res) => {
//     try{
//         const {username, email, password, preferredLanguage } = req.body;

//         if (!email || !password) {
//             return res.status(400).json({
//                 sucess: false,
//                 message: "Email and password are required"
//             });
//         }

//         //check whether email already exists
//         const existingUser = await User.findOne({email});

//         if (existingUser) {
//             return res.status(409).json({
//                 success: false,
//                 message: "Email already registered"
//             });
//         }

//         // Hash pasword before saving
//         const hashedPassword = await bcrypt.hash(password, 10);

//         const newUser = await User.create({
//             username,
//             email,
//             password: hashedPassword,
//             preferredLanguage
//         });

//         res.status(201).json({
//             success: true,
//             message: "User created successfully",
//             user: {
//                 id: newUser._id,
//                 username: newUser.username,
//                 email: newUser.email,
//                 preferredLanguage: newUser.preferredLanguage
//             }
//         });

//     } catch (error) {
        
//         if (error.code === 11000) {
//             return res.status(409).json({
//                 success: false,
//                 message: "Email already registered"
//             });
//         }

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// //READ ALL USERS
// export const getUser = async (req, res) => {
//     try {
//         const users = await User.find().select("-password");

//         res.status(200).json({
//             success: true,
//             users
//         });

//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// //READ ONE USER
// export const getUserById = async (req, res) => {
//     try {
//         const user = await User.findById(req.params.id)
//         .select("-password");

//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found"
//             });
//         }

//         res.status(200).json({
//             success: true,
//             user
//         });
//     } catch (error) {
//         res.status(400).json({
//             success: false,
//             message: "invalid user ID"
//         });
//     }
// };

// //UPDATE USER
// export const updateUser = async (req, res) => {
//     try {
//         const updatedUser = await User.findByIdAndUpdate(
//             req.params.id,{
//                 username: req.body.username,
//                 preferredLanguage: req.body.preferredLanguage
//             }, 
//             {
//                 new: true,
//                 runValidators: true
//             }
//         ).select("-password");

//         if (!updatedUser) {
//             return res.status(404).json({
//                 success: false, 
//                 message: "User not found"
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "User updated successfully",
//             user: updatedUser
//         });
//     } catch (error) {
//         res.status(400).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// //DELETE USER
// export const deleteUser = async (req, res) => {
//     const deletedUser = await User.findByIdAndDelete(req.params.id);
//     try {
//         if (!deletedUser) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found"
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "User deleted successfully"
//         });
//     } catch (error) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid user ID"
//         });
//     }
// };


import User from "../models/User.js";
import bcrypt from "bcryptjs";

//CREATE USER
export const createUser = async (req, res) => {
    try{
        const {username, email, password, preferredLanguage } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                sucess: false,
                message: "Email and password are required"
            });
        }

        //check whether email already exists
        const existingUser = await User.findOne({email});

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash pasword before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
            preferredLanguage
        });

        res.status(201).json({
            success: true,
            message: "User created successfully",
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                preferredLanguage: newUser.preferredLanguage
            }
        });

    } catch (error) {
        
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

//READ ALL USERS
export const getUser = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

//READ ONE USER
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "invalid user ID"
        });
    }
};

//UPDATE USER
export const updateUser = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,{
                username: req.body.username,
                preferredLanguage: req.body.preferredLanguage
            }, 
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false, 
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User updated successfully",
            user: updatedUser
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

//DELETE USER
export const deleteUser = async (req, res) => {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    try {
        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID"
        });
    }
};
