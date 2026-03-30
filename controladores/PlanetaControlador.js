// Archivo: controladores/planetaControlador.js

import { planetas, generarId } from "../modelos/PlanetaModelo.js";

// GET /planetas
export function getPlanetas(req, res) {
  res.json(planetas);
}

// GET /planetas/:id
export function getPlanetaById(req, res) {
  const { id } = req.params;
  const planeta = planetas.find((p) => p.id === parseInt(id));

  if (!planeta) {
    return res.status(404).json({ error: "Planeta no encontrado" });
  }

  res.json(planeta);
}

// POST /planetas
export function createPlaneta(req, res) {
  const {
    nombre,
    tipo,
    diametroKm,
    distanciaSOLmillKm,
    lunas,
    tieneAnillos,
    descripcion,
  } = req.body;

  const nuevoPlaneta = {
    id: generarId(),
    nombre,
    tipo,
    diametroKm,
    distanciaSOLmillKm,
    lunas,
    tieneAnillos,
    descripcion,
  };

  planetas.push(nuevoPlaneta);

  res.status(201).json({
    mensaje: "Planeta creado correctamente",
    planeta: nuevoPlaneta,
  });
}

// PUT /planetas/:id
export function updatePlaneta(req, res) {
  const { id } = req.params;
  const {
    nombre,
    tipo,
    diametroKm,
    distanciaSOLmillKm,
    lunas,
    tieneAnillos,
    descripcion,
  } = req.body;

  const planetaIndex = planetas.findIndex((p) => p.id === parseInt(id));

  if (planetaIndex === -1) {
    return res.status(404).json({ error: "Planeta no encontrado" });
  }

  // Actualizar el planeta
  planetas[planetaIndex].nombre = nombre;
  planetas[planetaIndex].tipo = tipo;
  planetas[planetaIndex].diametroKm = diametroKm;
  planetas[planetaIndex].distanciaSOLmillKm = distanciaSOLmillKm;
  planetas[planetaIndex].lunas = lunas;
  planetas[planetaIndex].tieneAnillos = tieneAnillos;
  planetas[planetaIndex].descripcion = descripcion;

  res.json({
    mensaje: "Planeta actualizado correctamente",
    planeta: planetas[planetaIndex],
  });
}

// DELETE /planetas/:id
export function deletePlaneta(req, res) {
  const { id } = req.params;
  const planetaIndex = planetas.findIndex((p) => p.id === parseInt(id));

  if (planetaIndex === -1) {
    return res.status(404).json({ error: "Planeta no encontrado" });
  }

  const eliminado = planetas.splice(planetaIndex, 1);

  res.json({
    mensaje: "Planeta eliminado correctamente",
    planeta: eliminado[0],
  });
}
