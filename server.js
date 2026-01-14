import express from 'express';
import { routerMain } from './src/routes/main.router.js';
import { routerProducts } from './src/routes/products.router.js';
import { routerView } from './src/routes/view.router.js';
import { Server } from 'socket.io';
import http from 'http';
import handlebars from 'express-handlebars';
import mongoose from 'mongoose';
import dotenv from "dotenv";

dotenv.config()


const app = express();
const PORT = 8080;

const server = http.createServer(app);
const io = new Server(server);
/* const liveIo = io.of('/realtimeproducts'); */


app.engine('handlebars', handlebars.engine());
app.set('views', './views');
app.set('view engine', 'handlebars')
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Mongoose Conectado"))
    .catch(err => console.log(`Error en la conexión de Mongoose:

    ${err}`))

app.use(routerMain);
app.use("/api/products", routerProducts);
app.use('/realtimeproducts', routerView);
app.use(express.static('public'));

app.set('io', io);







io.on('connection', socket => {
    console.log('Cliente conectado');

    socket.on('disconnect', () => {
        console.log('Cliente desconectado');
    });

    socket.on('update', async data => {
        console.log(`Cambio en la base de datos:\n${data}`);
    })
});

server.listen(PORT, () => {
    console.clear();
    console.log(`SERVER ON: http://localhost:${PORT} \n\nhttp://localhost:${PORT}/api/products/ \nhttp://localhost:${PORT}/realtimeproducts/`);
});






