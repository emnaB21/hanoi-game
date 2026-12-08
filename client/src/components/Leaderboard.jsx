import { useState, useEffect } from "react";
import { getScores } from "../api";

export default function Leaderboard({ disks, refreshKey }) {
  const [scores, setScores] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getScores(disks)
      .then((data) => {
        setScores(data);
        setError("");
      })
      .catch((err) => setError(err.message));
  }, [disks, refreshKey]); // se relance si le nb de disques ou refreshKey change

  return (
    <div className="leaderboard">
      <h2>🏆 Top 10 : {disks} disques</h2>
      {error && <p className="message">{error}</p>}
      {scores.length === 0 && !error && <p>Aucun score pour l'instant.</p>}
      <ol>
        {scores.map((s) => (
          <li key={s._id}>
            <strong>{s.playerName}</strong> : {s.moves} coups, {s.seconds}s
          </li>
        ))}
      </ol>
    </div>
  );
}