const express = require("express");
const app = express();

app.use(express.json());

app.listen(3000, () => {
    console.log("Servidor iniciado en el puerto 3000");
});

app.get("/api/v1/usuarios", (req, res) => {

    const usuarios = [
        { id: 1, nombre: "Juan" },
        { id: 2, nombre: "Ana" }
    ];

    res.json(usuarios);

});