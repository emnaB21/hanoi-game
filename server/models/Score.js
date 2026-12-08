import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
  {
    playerName: { type: String, required: true, trim: true, maxlength: 20 },
    disks: { type: Number, required: true, min: 3, max: 8 },
    moves: { type: Number, required: true, min: 1 },
    seconds: { type: Number, required: true, min: 0 },
  },
  { timestamps: true } // ajoute createdAt et updatedAt automatiquement
);

export default mongoose.model("Score", scoreSchema);