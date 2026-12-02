import express from 'express';
import { createUser } from '../controllers/user.controller.js';
import { getAllUsers } from '../controllers/user.controller.js';
import { getUserwithOrders } from '../controllers/user.controller.js';
import { createProfile } from '../controllers/user.controller.js';
import { getUserswithProfile } from '../controllers/user.controller.js';
const userRouter = express.Router();

userRouter.post("/create",createUser);
userRouter.get("/all",getAllUsers);
userRouter.get("/with-orders",getUserwithOrders);
userRouter.post("/profile",createProfile);
userRouter.get("/with-profile",getUserswithProfile);
export default userRouter;