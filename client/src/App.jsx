import { useState } from "react";
import Game from "./components/Game";
import Leaderboard from "./components/Leaderboard";

export default function App() {
  const [disks, setDisks] = useState(3);
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="app">
      <h1>🗼 Tour de Hanoï</h1>
      <Game
        disks={disks}
        setDisks={setDisks}
        onScoreSaved={() => setRefreshKey((k) => k + 1)}
      />
      <Leaderboard disks={disks} refreshKey={refreshKey} />
    </div>
  );
}