import express from "express";
import dotenv from "dotenv";
import conectarDB from "./config/db.js";
import productoRoutes from "./routes/productoRoutes.js";
import cors from "cors";
import morgan from "morgan";

dotenv.config();

const app = express();

// DB
conectarDB();

// middlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// test
app.get("/", (req, res) => {
  res.send("API funcionando 🚀");
});

// rutas
app.use("/api/productos", productoRoutes);

// server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});