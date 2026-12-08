export async function getScores(disks) {
  const res = await fetch(`/api/scores?disks=${disks}`);
  if (!res.ok) throw new Error("Impossible de charger le classement");
  return res.json();
}

export async function saveScore(score) {
  const res = await fetch("/api/scores", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(score),
  });
  if (!res.ok) throw new Error("Impossible d'enregistrer le score");
  return res.json();
}