import express from 'express';
import Product from "../../model/product.model.js"
export const routerMain = express.Router();

routerMain.get('/', async (req, res) => {
    const data = await Product.paginate({}, {
        limit: parseInt(req.query.limit, 10) || 10,
        page: parseInt(req.query.page, 10) || 1,
        lean: true
    })
    res.render('home', {
        titulo: "Lista de productos",
        protocolo: "HTTP",
        productos: data.docs,
        hayProductos: data.totalDocs > 0,
        page: data.page,
        limit: data.limit,
        totalPages: data.totalPages,
        hasPrevPage: data.hasPrevPage,
        hasNextPage: data.hasNextPage,
        prevPage: data.prevPage,
        nextPage: data.nextPage
    })
});