import { useState, useEffect } from "react";
import { saveScore } from "../api";

const createTowers = (n) => [Array.from({ length: n }, (_, i) => n - i), [], []];

export default function Game({ disks, setDisks, onScoreSaved }) {
  const [towers, setTowers] = useState(createTowers(disks));
  const [dragFrom, setDragFrom] = useState(null); // tour d'où vient le disque glissé
  const [overTower, setOverTower] = useState(null); // tour survolée
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [saved, setSaved] = useState(false);

  const minMoves = 2 ** disks - 1;
  const won = towers[2].length === disks;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (won) setRunning(false);
  }, [won]);

  useEffect(() => {
    reset();
  }, [disks]);

  function reset() {
    setTowers(createTowers(disks));
    setDragFrom(null);
    setOverTower(null);
    setMoves(0);
    setSeconds(0);
    setRunning(false);
    setMessage("");
    setSaved(false);
  }

  // Déplace le disque du dessus de la tour "from" vers la tour "to"
  function moveDisk(from, to) {
    if (from === null || from === to) return;

    const source = towers[from];
    const target = towers[to];
    if (source.length === 0) return;

    const disk = source[source.length - 1];
    const topTarget = target[target.length - 1];

    if (topTarget !== undefined && topTarget < disk) {
      setMessage("❌ Interdit : on ne pose pas un grand disque sur un petit !");
      return;
    }

    const next = towers.map((t) => [...t]);
    next[from].pop();
    next[to].push(disk);

    setTowers(next);
    setMoves((m) => m + 1);
    setMessage("");
    setRunning(true);
  }

  // --- Événements drag & drop ---
  function handleDragStart(e, towerIndex) {
    e.dataTransfer.setData("text/plain", String(towerIndex)); // requis par Firefox
    e.dataTransfer.effectAllowed = "move";
    setDragFrom(towerIndex);
  }

  function handleDragEnd() {
    setDragFrom(null);
    setOverTower(null);
  }

  function handleDragOver(e, towerIndex) {
    e.preventDefault(); // obligatoire, sinon le drop est refusé
    setOverTower(towerIndex);
  }

  function handleDrop(e, towerIndex) {
    e.preventDefault();
    moveDisk(dragFrom, towerIndex);
    setDragFrom(null);
    setOverTower(null);
  }

  async function handleSave() {
    try {
      await saveScore({ playerName, disks, moves, seconds });
      setSaved(true);
      onScoreSaved();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div>
      <div className="controls">
        <label>
          Disques :{" "}
          <select value={disks} onChange={(e) => setDisks(Number(e.target.value))}>
            {[3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>
        <button onClick={reset}>🔄 Recommencer</button>
      </div>

      <div className="stats">
        <span>Coups : {moves}</span>
        <span>Minimum : {minMoves}</span>
        <span>⏱ {seconds}s</span>
      </div>

      {message && <p className="message">{message}</p>}

      <div className="board">
        {towers.map((tower, i) => (
          <div
            key={i}
            className={`tower ${overTower === i && dragFrom !== null ? "over" : ""}`}
            onDragOver={(e) => handleDragOver(e, i)}
            onDragLeave={() => setOverTower(null)}
            onDrop={(e) => handleDrop(e, i)}
          >
            <div className="pole" />
            <div className="disks">
              {tower.map((disk, index) => {
                const isTop = index === tower.length - 1;
                return (
                  <div
                    key={disk}
                    className={`disk ${isTop && !won ? "draggable" : ""}`}
                    draggable={isTop && !won}
                    onDragStart={(e) => handleDragStart(e, i)}
                    onDragEnd={handleDragEnd}
                    style={{
                      width: `${30 + disk * 20}px`,
                      background: `hsl(${disk * 40}, 70%, 55%)`,
                    }}
                  />
                );
              })}
            </div>
            <div className="base" />
          </div>
        ))}
      </div>

      {won && (
        <div className="win">
          <h2>🎉 Bravo ! Résolu en {moves} coups et {seconds}s</h2>
          {moves === minMoves && <p>Score parfait ! 🏆</p>}
          {!saved ? (
            <div>
              <input
                placeholder="Ton pseudo"
                maxLength={20}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
              />
              <button onClick={handleSave} disabled={!playerName.trim()}>
                Enregistrer mon score
              </button>
            </div>
          ) : (
            <p>✅ Score enregistré !</p>
          )}
        </div>
      )}
    </div>
  );
}