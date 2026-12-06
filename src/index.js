import "dotenv/config"; //carga las variables del .env (va primero)
import app from "./app.js";

//es para encender el servidor
app.listen(process.env.PORT, () => {
    console.log("Servidor corriendo en el puerto " + process.env.PORT);
});
