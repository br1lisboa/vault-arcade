// ===== lib/types.ts — runtime/shared types (SPA state, localStorage) =====

// Ruta de la SPA (estado + hash) — replica app.jsx
export type Route =
  | { name: "biblioteca" }
  | { name: "detalle"; id: string }
  | { name: "player"; id: string }
  | { name: "auth" }
  | { name: "salon" };

export type Navigate = (r: Route) => void;

// Sesión — localStorage "av_user"
export type StoredUser = { name: string } | null;

// Puntuación guardada — localStorage "av_scores" (array)
export interface SavedScore {
  game: string; // game.id
  score: number;
  name: string;
  at: number; // Date.now()
}
