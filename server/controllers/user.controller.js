import {prisma} from "../../configs/db.js";
// create a new user
export const createUser = async (req,res) => {
    try{
        const {name,email,age} = req.body;
        if (!name || !email) {
            return res.status(400).json({message: "Name and email are required"});
        }
        const user = await prisma.user.create({
            data: {
                name,
                email,
                age: age === undefined ? undefined : Number(age),
            },
        });
        res.status(201).json({message: "User created successfully", user});
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({message: "Error creating user", error: error.message});
    }
}

// get all users
export const getAllUsers = async (req,res) => {
    try{
        const users = await prisma.user.findMany();
        res.status(200).json({message: "Users retrieved successfully", users});
    } catch (error) {
        console.error("Error retrieving users:", error);
        res.status(500).json({message: "Error retrieving users", error: error.message});
    }
}
// get users with orders
export const getUserwithOrders = async (req,res)=>{
    try{
        const users = await prisma.user.findMany({
            include: {
                order: true,
            },
        });
        res.status(200).json({message: "Users with orders retrieved successfully", users});
    } catch (error) {
        console.error("Error retrieving users with orders:", error);
        res.status(500).json({message: "Error retrieving users with orders", error: error.message});
    }
}
// create a new profile
export const createProfile = async (req,res) =>{
    try{
        const {bio,userId} = req.body;
        if(!bio || !userId){
            return res.status(400).json({message: "Bio and UserId are required"});
        }
        const profile = await prisma.profile.create({
            data: {
                bio,
                user: {
                    connect: {
                        id:userId,
                    },
                },
            },
        });
        res.status(201).json({message: "Profile created successfully", profile});
    } catch (error) {
        console.error("Error creating profile:", error);
        res.status(500).json({message: "Error creating profile"});
    }
}
// get users with profile
export const getUserswithProfile = async (req,res)=>{
    try{
        const users = await prisma.user.findMany({
            include: {
                profile: true,
            },
        });
        res.status(200).json({message: "Users with profile retrieved successfully", users});
    } catch (error) {
        console.error("Error retrieving users with profiles:", error);
        res.status(500).json({message: "Error retrieving users with profile", error: error.message});
    }
}
