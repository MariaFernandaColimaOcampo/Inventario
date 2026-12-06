import express from "express";
import inventarioRouter from "./service/InventarioService.js";


const app = express();
app.use(express.json());
app.use("/inventario", inventarioRouter); //se conecta con la cajita de rutas de inventario
export default app;