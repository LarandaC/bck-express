import { Router } from "express";
import {
  getPlanetas,
  getPlanetaById,
  createPlaneta,
  updatePlaneta,
  deletePlaneta,
} from "../controladores/PlanetaControlador.js";

import { body, validationResult } from "express-validator";

const planetaValidationRules = [
  body("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre del planeta es obligatorio"),
  body("tipo")
    .trim()
    .notEmpty()
    .withMessage("El tipo de planeta es obligatorio"),
  body("diametroKm").isNumeric().withMessage("El diámetro debe ser un número"),
  body("distanciaSOLmillKm")
    .isNumeric()
    .withMessage("La distancia al Sol debe ser un número"),
  body("lunas")
    .isInt({ min: 0 })
    .withMessage(
      "La cantidad de lunas debe ser un número entero mayor o igual a 0",
    ),
  body("tieneAnillos")
    .isBoolean()
    .withMessage("El campo tieneAnillos debe ser verdadero o falso"),
  body("descripcion")
    .trim()
    .notEmpty()
    .withMessage("La descripción es obligatoria"),
];

function checkValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errores: errors.array() });
  }
  next();
}

const router = Router();

// GET /planetas
router.get("/", getPlanetas);

// POST /planetas (con validaciones)
router.post("/", planetaValidationRules, checkValidation, createPlaneta);

// GET /planetas/:id
router.get("/:id", getPlanetaById);

// PUT /planetas/:id (con validaciones)
router.put("/:id", planetaValidationRules, checkValidation, updatePlaneta);

// DELETE /planetas/:id
router.delete("/:id", deletePlaneta);

export default router;
