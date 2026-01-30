import express from "express";
import cors from "cors";
import path from "path";
import { vistas } from "./config.js";
import { ruta } from "./routes/PersonajesRutas.js";
import { rutaPlaneta } from "./routes/PlanetasRutas.js";

export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors())

app.use(function (peticion, respuesta, siguiente) {
    console.log(`MÉTODO: ${peticion.method} | RUTA: ${peticion.path}`);
    //respuesta.send("Hola xxd")
    siguiente()
})

app.get("/", function (peticion, respuesta) {
    respuesta.send("Hola")
})


app.use("/personajes", ruta);
app.use("/planetas", rutaPlaneta);
