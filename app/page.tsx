"use client";

import { useEffect, useState } from "react";
import type { Route, Navigate, StoredUser, SavedScore } from "@/lib/types";
import Nav from "@/components/Nav";
import Library from "@/components/Library";
import GameDetail from "@/components/GameDetail";
import GamePlayer from "@/components/GamePlayer";
import Auth from "@/components/Auth";
import HallOfFame from "@/components/HallOfFame";

const DEFAULT_ROUTE: Route = { name: "biblioteca" };

function parseHash(): Route | null {
  try {
    const h = location.hash.replace(/^#/, "");
    if (h) return JSON.parse(decodeURIComponent(h)) as Route;
  } catch {}
  return null;
}

export default function Home() {
  const [route, setRoute] = useState<Route>(DEFAULT_ROUTE);
  const [user, setUser] = useState<StoredUser>(null);
  const [hydrated, setHydrated] = useState(false);

  // Montaje: leer hash + localStorage en cliente (evita mismatch SSR).
  // El setState síncrono aquí es el patrón intencional para diferir la lectura
  // de APIs del navegador a post-hidratación (ver spec, tabla de riesgos).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const fromHash = parseHash();
    if (fromHash) setRoute(fromHash);
    try {
      const u = JSON.parse(
        localStorage.getItem("av_user") || "null",
      ) as StoredUser;
      if (u) setUser(u);
    } catch {}
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Atrás/adelante del navegador.
  useEffect(() => {
    const onHash = () => {
      const r = parseHash();
      if (r) setRoute(r);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Sincronizar route → hash (sólo tras hidratar, nunca en SSR/montaje inicial).
  useEffect(() => {
    if (!hydrated) return;
    const encoded = encodeURIComponent(JSON.stringify(route));
    if (location.hash.replace(/^#/, "") !== encoded) {
      location.hash = encoded;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route, hydrated]);

  const navigate: Navigate = (r) => setRoute(r);

  const handleLogin = (u: StoredUser) => {
    setUser(u);
    try {
      localStorage.setItem("av_user", JSON.stringify(u));
    } catch {}
  };

  const handleSignOut = () => {
    setUser(null);
    try {
      localStorage.removeItem("av_user");
    } catch {}
  };

  const handleSaveScore = (entry: Omit<SavedScore, "at">) => {
    try {
      const all = JSON.parse(
        localStorage.getItem("av_scores") || "[]",
      ) as SavedScore[];
      all.push({ ...entry, at: Date.now() });
      localStorage.setItem("av_scores", JSON.stringify(all));
    } catch {}
  };

  // --- Pantalla activa (placeholders; se reemplazan en pasos 5-9) ---
  let screen: React.ReactNode = null;
  if (route.name === "biblioteca") screen = <Library navigate={navigate} />;
  else if (route.name === "detalle")
    screen = <GameDetail id={route.id} navigate={navigate} />;
  else if (route.name === "player")
    screen = (
      <GamePlayer
        id={route.id}
        user={user}
        navigate={navigate}
        onSaveScore={handleSaveScore}
      />
    );
  else if (route.name === "auth")
    screen = <Auth navigate={navigate} onLogin={handleLogin} />;
  else if (route.name === "salon")
    screen = <HallOfFame user={user} navigate={navigate} />;

  return (
    <div id="root">
      <Nav
        route={route}
        navigate={navigate}
        user={user}
        onSignOut={handleSignOut}
      />

      <main className="av-main">{screen}</main>

      <footer
        style={{
          borderTop: "1px solid var(--line)",
          padding: "20px 32px",
          textAlign: "center",
          color: "var(--ink-faint)",
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: "0.16em",
        }}
      >
        © 2026 ARCADE VAULT · HECHO CON PIXELES Y NEÓN · v2.6.0
      </footer>
    </div>
  );
}
