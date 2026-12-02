import { prisma } from "../../configs/db.js";

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { price, userId } = req.body;
    if (!price || !userId) {
      return res.status(400).json({ message: "Price and UserId are required" });
    }
    const order = await prisma.order.create({
      data: {
        price,
        user: {
          connect: {
            id:userId,
          },
        },
      },
    });
   return res.status(201).json(order);
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ message: "Error creating order", error: error.message });
  }
};
