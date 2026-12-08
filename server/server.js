import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import scoreRoutes from "./routes/scores.js";

dotenv.config();

const app = express();

app.use(cors());          // autorise les requêtes du front
app.use(express.json());  // permet de lire le JSON du body

app.use("/api/scores", scoreRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connecté");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Serveur sur http://localhost:${process.env.PORT}`)
    );
  })
  .catch((err) => console.error("Erreur MongoDB :", err));