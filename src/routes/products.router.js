import express, { raw } from 'express';
import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} from "../../controllers/products.controller.js"

export const routerProducts = express.Router();


routerProducts.post("/", createProduct);
routerProducts.get("/", getProducts);
routerProducts.get("/:id", getProductById);
routerProducts.put("/:id", updateProduct);
routerProducts.delete("/:id", deleteProduct);