import mongoose from "mongoose";
import paginate from "mongoose-paginate-v2";

// title: String

// description: String

// code: String

// price: Number

// status: Boolean

// stock: Number

// category: String

// thumbnails: Array de Strings (rutas donde están almacenadas las imágenes del producto).
const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    code: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    stock: {
        type: Number,
        default: 0
    },
    category: {
        type: String,
        required: false
    },
    thumbnails: {
        type: [String],
        required: true
    },
})

productSchema.plugin(paginate);
export default mongoose.model("Product", productSchema);