import { Router } from "express";

export const rutaPlaneta = Router()

rutaPlaneta.get("/", (p, r) => {
    r.send("Hola desde el Planeta Tierra 🌐")
})