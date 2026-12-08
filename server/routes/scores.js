import express from "express";
import Score from "../models/Score.js";

const router = express.Router();

// GET /api/scores?disks=3  -> top 10 des meilleurs scores
router.get("/", async (req, res) => {
  try {
    const filter = req.query.disks ? { disks: Number(req.query.disks) } : {};
    const scores = await Score.find(filter)
      .sort({ moves: 1, seconds: 1 }) // moins de coups d'abord, puis plus rapide
      .limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// POST /api/scores -> enregistrer un score
router.post("/", async (req, res) => {
  try {
    const { playerName, disks, moves, seconds } = req.body;

    // Vérification anti-triche basique : on ne peut pas gagner en moins de 2^n - 1 coups
    if (moves < 2 ** disks - 1) {
      return res.status(400).json({ message: "Score invalide" });
    }

    const score = await Score.create({ playerName, disks, moves, seconds });
    res.status(201).json(score);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;