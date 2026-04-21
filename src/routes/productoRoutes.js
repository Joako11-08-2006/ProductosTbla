import { Router } from "express";
import {
  crearProducto,
  obtenerProductos,
  obtenerProducto,
  actualizarProducto,
  eliminarProducto,
  generarProductos
} from "../controllers/productoController.js";

const router = Router();

router.get("/generar", generarProductos); // 🔥 primero
router.post("/", crearProducto);
router.get("/", obtenerProductos);
router.get("/:id", obtenerProducto);
router.put("/:id", actualizarProducto);
router.delete("/:id", eliminarProducto);

export default router;