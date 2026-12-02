import { prisma } from "../../configs/db.js";

// Create a new product
export const createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ message: "Name and price are required" });
    }
    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
      },
    });
    res.status(201).json({ message: "Product created successfully", product });
  } catch (error) {
    console.error("Error creating product:", error);
    res
      .status(500)
      .json({ message: "Error creating product", error: error.message });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json({ products });
  } catch (error) {
    console.error("Error fetching products:", error);
    res
      .status(500)
      .json({ message: "Error fetching products", error: error.message });
  }
};

// get product by id

export const getProductById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ product });
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    res
      .status(500)
      .json({ message: "Error fetching product by ID", error: error.message });
  }
};

//update product
export const updateProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, price } = req.body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        price: price === undefined ? undefined : Number(price),
      },
    });
    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Product not found" });
    }
    console.error("Error updating product:", error);
    res
      .status(500)
      .json({ message: "Error updating product", error: error.message });
  }
};

// delete product

export const deleteProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await prisma.product.delete({
      where: { id },
    });
    res.status(200).json({ message: "Product deleted successfully", product });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Product not found" });
    }
    console.error("Error deleting product:", error);
    res
      .status(500)
      .json({ message: "Error deleting product", error: error.message });
  }
};

// filteration by name and price where clause

export const filterProduct = async (req, res) => {
  try {
    const minPrice = Number(req.query.price) || 0;
    const name = req.query.name || "";
    const products = await prisma.product.findMany({
      where: {
        price: {
          gte: minPrice,
        },
        name: {
          contains: name,
          mode: "insensitive", // Case-insensitive search
        },
      },
    });
    res.status(200).json({ products });
  } catch (error) {
    console.error("Error filtering products:", error);
    res
      .status(500)
      .json({ message: "Error filtering products", error: error.message });
  }
};

// fileter using order by clause (sorting ascending or descending order)

export const orderProduct = async (req, res) => {
  try {
    const minPrice = Number(req.query.price) || 0;
    const products = await prisma.product.findMany({
      where: {
        price: {
          gte: minPrice,
        },
      },
      orderBy: {
        price: "asc", // Change to "desc" for descending order
      },
    });
    res.status(200).json({ products });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Product not found" });
    }
    console.error("Error filtering products:", error);
    res
      .status(500)
      .json({ message: "Error filtering products", error: error.message });
  }
};

// pagination using skip and take clause

export const paginateProduct = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const name = req.query.name || "";
    const Price = Number(req.query.price) || 0;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const products = await prisma.product.findMany({
      where: {
        price: {
          gte: Price,
        },
        name: {
          contains: name,
          mode: "insensitive", // Case-insensitive search
        },
      },
      orderBy: {
        price: "asc", // Change to "desc" for descending order
      },
      skip,
      take: limit,
    });
    res.status(200).json({ products });
  } catch (error) {
    console.error("Error paginating products:", error);
    res
      .status(500)
      .json({ message: "Error paginating products", error: error.message });
  }
};
