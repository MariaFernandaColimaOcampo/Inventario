import { Router } from "express";

// Creamos la cajita donde van las rutas
const inventarioRouter = Router();

// Nuestra "base de datos" en memoria
let inventario = [
    { id: 1, nombre: "Poción de vida", tipo: "CONSUMIBLE", cantidad: 5, valor: 50 },
    { id: 2, nombre: "Espada de hierro", tipo: "ARMA", cantidad: 1, valor: 250 },
    { id: 3, nombre: "Escudo de madera", tipo: "ARMADURA", cantidad: 1, valor: 100 }
];

// Contador para generar el ID automático (empieza en 4 porque ya hay 3 objetos)
let siguienteId = 4;


// GET /inventario -> ver todos los objetos
inventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});


inventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (tipo !== "ARMA" && tipo !== "ARMADURA" && tipo !== "CONSUMIBLE") {
        res.status(400).json({ error: "El tipo no es valido" });
        return;
    }

    if (cantidad  < 1) {
        res.status(400).json({ error: "La cantidad debe ser mayor a cero" });
        return;
    }
    if (valor < 0) {
        res.status(400).json({ error: "El valor no puede ser negativo" });
        return;
    }

    const nuevoObjeto = {
        id: siguienteId,
        nombre: nombre,
        tipo: tipo,
        cantidad: cantidad,
        valor: valor
    };

    siguienteId++; 

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto); 
});


inventarioRouter.patch("/:id/usar", (req, res) => {
    const id = Number(req.params.id);
    const objeto = inventario.find(objeto => objeto.id === id);
    if (!objeto) {
        res.status(404).json({ error: "Objeto no encontrado" });
        return;
    }
    if (objeto.cantidad === 0) {
        res.status(400).json({ error: "No puedes usar un objeto con cantidad cero" });
        return;
    }

    objeto.cantidad = objeto.cantidad - 1;
    if (objeto.cantidad === 0) {
        inventario = inventario.filter(o => o.id !== id);
    }

    res.status(200).json(objeto);
});

export default inventarioRouter;