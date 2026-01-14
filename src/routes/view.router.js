import express, { raw } from 'express';
import Product from "../../model/product.model.js"
export const routerView = express.Router();

// USANDO WEBSOCKETS


routerView.get('/', async (req, res) => {
    const data = await Product.paginate({}, {
        limit: parseInt(req.query.limit, 10) || 10,
        page: parseInt(req.query.page, 10) || 1,
        lean: true
    })
    res.render('realTimeProducts', {
        titulo: "Editor de Lista de productos LIVE",
        protocolo: "Websocket",
        productos: data.docs,
        hayProductos: data.totalDocs > 0,
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
        hasPrevPage: data.hasPrevPage,
        hasNextPage: data.hasNextPage,
        prevPage: data.prevPage,
        nextPage: data.nextPage
    });
});