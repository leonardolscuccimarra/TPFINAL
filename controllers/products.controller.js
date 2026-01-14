import Product from "../model/product.model.js"


export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body)
        const socketio = req.app.get('io')
        const socketData = await Product.paginate()
        socketio.emit("update", socketData.docs)
        res.status(201).json(product)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


export const getProducts = async (req, res) => {
    try {
        const products = await Product.paginate({}, {
            limit: parseInt(req.query.limit, 10) || 10,
            page: parseInt(req.query.page, 10) || 1
        })
        res.json(products)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}


export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) return res.status(404).json({ message: "No encontrado" })
        res.json(product)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        if (!product) return res.status(404).json({ message: "No encontrado" })
        const socketio = req.app.get('io')
        const socketData = await Product.paginate()
        console.log(socketData)
        socketio.emit("update", socketData.docs)
        res.json(product)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id)
        if (!product) return res.status(404).json({ message: "No encontrado" })
        const socketio = req.app.get('io')
        const socketData = await Product.paginate()
        socketio.emit("update", socketData.docs)
        res.json({ message: "Producto eliminado" })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}