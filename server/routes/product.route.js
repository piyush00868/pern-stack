import express from 'express';
import { createProduct } from '../controllers/product.controller.js';
import { getProducts } from '../controllers/product.controller.js';
import { updateProduct } from '../controllers/product.controller.js';
import { getProductById } from '../controllers/product.controller.js';
import { deleteProduct } from '../controllers/product.controller.js';
import { filterProduct } from '../controllers/product.controller.js';
import { orderProduct } from '../controllers/product.controller.js';
import { paginateProduct } from '../controllers/product.controller.js';
const productRouter = express.Router();

// Define your product routes here
productRouter.post('/create', createProduct);
productRouter.get('/all', getProducts);
productRouter.get('/get/:id', getProductById);
productRouter.put('/update/:id', updateProduct);
productRouter.delete('/delete/:id', deleteProduct);
productRouter.get('/orderby', orderProduct);
productRouter.get('/filter', filterProduct);
productRouter.get('/paginate', paginateProduct);
export default productRouter;