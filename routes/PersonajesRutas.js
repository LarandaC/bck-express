import { Router } from "express";
import { primerPersonaje, segundoPersonaje, todosPersonajes, guardarPersonaje }
 from "../controladores/PersonajeControlador.js";

export const ruta = Router()

ruta.get("/", todosPersonajes)
ruta.post("/", guardarPersonaje)

ruta.get("/1", primerPersonaje)
ruta.get("/2", segundoPersonaje)