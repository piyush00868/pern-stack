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

// create category and product with relation

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Category name is required" });
    }
    const category = await prisma.category.create({
      data: {
        name,
      },
    });
    res
      .status(201)
      .json({ message: "Category created successfully", category });
  } catch (error) {
    console.error("Error creating category:", error);
    return res
      .status(500)
      .json({ message: "Error creating category", error: error.message });
  }
};

// get category with products

export const getCategoryWithProducts = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      select: {
        // Select specific fields to return
        id: true,
        name: true,
        products: {
          select: {
            id: true,
            name: true,
            price: true,
          },
        },
      },
      // include: {
      //   products: true,
      // },
    });
    res.status(200).json({
      message: "Categories with products retrieved successfully",
      categories,
    });
  } catch (error) {
    console.error("Error getting category with products:", error);
    res.status(500).json({
      message: "Error getting category with products",
      error: error.message,
    });
  }
};

// update product categories

export const updateProductCategories = async (req, res) => {
  try {
    const { productId, categoryIds } = req.body;
    const product = await prisma.product.update({
      where: {
        id: Number(productId),
      },
      data: {
        categories: {
          connect: categoryIds.map((id) => ({ id: Number(id) })),
        },
      },
      include: {
        categories: true,
      },
    });
    res
      .status(200)
      .json({ message: "Product categories updated successfully", product });
  } catch (error) {
    console.error("Error updating product categories:", error);
    res.status(500).json({
      message: "Error updating product categories",
      error: error.message,
    });
  }
};

//Aggregate functions in prisma like count, sum, avg, min, max can be used to perform calculations on the data in the database. These functions can be used to get insights into the data and make informed decisions.
export const getProductStats = async (req, res) => {
  try {
    const stats = await prisma.product.aggregate({
      _count: {
        id: true,
      },
      _avg: {
        price: true,
      },
      _min: {
        price: true,
      },
      _max: {
        price: true,
      },
      _sum: {
        price: true,
      },
    });
    res
      .status(200)
      .json({ message: "Product stats retrieved successfully", stats });
  } catch (error) {
    console.error("Error getting product stats:", error);
    res.status(500).json({
      message: "Error getting product stats",
      error: error.message,
    });
  }
};

// aggregate group by

export const groupProductByPrice = async (req,res) =>{
  try{
    const result = await prisma.product.groupBy({
      by: ['price'],
      _count: {
        id:true,
      },
      orderBy:{
        price:'asc'
      },
    })
    res.status(200).json({
      message: "Products grouped by price successfully",
      result
    });
  }catch(error){
    console.error("Error grouping products by price:", error);
    res.status(500).json({
      message: "Error grouping products by price",
      error: error.message,
    });
  }
}

