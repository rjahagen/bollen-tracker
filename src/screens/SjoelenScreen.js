import { useState, useEffect, useRef } from 'react';
import ZenPaper, { ZEN_STYLE } from '../components/ZenPaper';
import Avatar from '../components/Avatar';

// Gates as seen from the thrower, left to right on a standard sjoelbak.
const GATES = [2, 3, 4, 1];
const DISCS_PER_TURN = 30;
const MAX_ROUNDS = 5;
const SET_BONUS = 20; // one disc in each of the four gates = 20 points (instead of 2+3+4+1 = 10)

export function sjoelScore(counts) {
  const sets = Math.min(...counts);
  return sets * SET_BONUS + counts.reduce((sum, c, i) => sum + (c - sets) * GATES[i], 0);
}

// Brass dots as on a real sjoelbak: 2 = two side by side, 3 = triangle, 4 = square, 1 = single dot.
const DOT_LAYOUT = {
  1: [[20, 14]],
  2: [[11, 14], [29, 14]],
  3: [[20, 8], [11, 21], [29, 21]],
  4: [[11, 8], [29, 8], [11, 21], [29, 21]],
};
function GateDots({ value }) {
  return (
    <svg viewBox="0 0 40 29" role="img" aria-label={`Poort ${value}`}
      style={{ width: "88%", maxWidth: 84, display: "block", background: "linear-gradient(180deg,#e3c28a,#c99a57)", borderRadius: 6, border: "1px solid #8a6630" }}>
      <defs>
        <radialGradient id="sjBrass" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff1b8" />
          <stop offset="45%" stopColor="#c89a32" />
          <stop offset="100%" stopColor="#7a5514" />
        </radialGradient>
      </defs>
      {DOT_LAYOUT[value].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill="url(#sjBrass)" stroke="#5b3f0e" strokeWidth={0.4} />)}
    </svg>
  );
}

const emptyTurn = () => [0, 0, 0, 0];
const sumDiscs = c => c.reduce((a, b) => a + b, 0);

export default function SjoelenScreen({ th, go, S, themeName, groupFriends = [], saveSjoelenGame, replaceSjoelenGame }) {
  const [players, setPlayers]   = useState([]);
  const [newName, setNewName]   = useState("");
  const [rounds, setRounds]     = useState(3);
  const [started, setStarted]   = useState(false);
  const [finished, setFinished] = useState(false);
  const [entries, setEntries]   = useState([]); // entries[turnIdx] = [count gate2, gate3, gate4, gate1]
  const [turn, setTurn]         = useState(0);
  const savedRef = useRef(null); // promise of the saved game's id (so an extra round updates the same game)

  const P = players.length;
  const totalTurns = rounds * P;

  function addPlayer() {
    const name = newName.trim();
    if (!name || players.length >= 8) return;
    setPlayers(p => [...p, { id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, name }]);
    setNewName("");
  }
  function addFriendPlayer(f) {
    if (players.length >= 8 || players.find(p => p.id === f.id)) return;
    setPlayers(p => [...p, { id: f.id, name: f.name, photo: f.photo }]);
  }
  function removePlayer(id) { setPlayers(p => p.filter(pl => pl.id !== id)); }

  function startGame() {
    if (P < 1) return;
    setEntries(Array.from({ length: rounds * P }, emptyTurn));
    setTurn(0);
    setFinished(false);
    savedRef.current = null;
    setStarted(true);
  }

  function adjust(gateIdx, delta) {
    setEntries(prev => prev.map((c, i) => {
      if (i !== turn) return c;
      const next = [...c];
      const v = next[gateIdx] + delta;
      if (v < 0) return c;
      if (delta > 0 && sumDiscs(c) >= DISCS_PER_TURN) return c;
      next[gateIdx] = v;
      return next;
    }));
  }

  function nextTurn() {
    if (turn >= totalTurns - 1) setFinished(true);
    else setTurn(t => t + 1);
  }
  function prevTurn() {
    if (finished) { setFinished(false); return; }
    if (turn > 0) setTurn(t => t - 1);
  }
  function newGame() { setStarted(false); setFinished(false); setEntries([]); setTurn(0); savedRef.current = null; }

  function addExtraRound() {
    if (rounds >= MAX_ROUNDS) return;
    const oldTotal = rounds * P;
    setEntries(e => [...e, ...Array.from({ length: P }, emptyTurn)]);
    setRounds(r => r + 1);
    setTurn(oldTotal);
    setFinished(false);
  }

  // Per-player totals. While playing, only turns up to and including the current one count.
  function turnsFor(pIdx) {
    const out = [];
    for (let r = 0; r < rounds; r++) {
      const t = r * P + pIdx;
      if (t < entries.length && (finished || t <= turn)) out.push(sjoelScore(entries[t]));
    }
    return out;
  }
  const totals = players.map((_, i) => turnsFor(i).reduce((a, b) => a + b, 0));
  const ranking = players.map((p, i) => ({ p, i, total: totals[i] })).sort((a, b) => b.total - a.total);
  const topScore = ranking.length ? ranking[0].total : 0;

  const avgOf = i => { const s = turnsFor(i); return s.length ? Math.round(s.reduce((a, b) => a + b, 0) / s.length) : "-"; };

  useEffect(() => {
    if (!finished || !saveSjoelenGame) return;
    const payload = players.map((p, i) => {
      const scores = turnsFor(i);
      return {
        player_id: p.id,
        player_name: p.name,
        is_winner: totals[i] === topScore,
        total_score: totals[i],
        rounds_played: scores.length,
        best_round: scores.length ? Math.max(...scores) : 0,
      };
    });
    if (savedRef.current) {
      // an extra round was added after the game was already saved: update that game instead of adding a second one
      savedRef.current = savedRef.current.then(async id => { if (id) await replaceSjoelenGame(id, rounds, payload); return id; });
    } else {
      savedRef.current = saveSjoelenGame(rounds, payload);
    }
  }, [finished]); // eslint-disable-line react-hooks/exhaustive-deps

  const pickableFriends = groupFriends.filter(f => !players.find(p => p.id === f.id));
  const curPlayerIdx = P ? turn % P : 0;
  const curRound = P ? Math.floor(turn / P) + 1 : 1;
  const curPlayer = players[curPlayerIdx];
  const cur = entries[turn] || emptyTurn();
  const curDiscs = sumDiscs(cur);
  const curScore = sjoelScore(cur);
  const curSets = Math.min(...cur);
  const isLastTurn = turn >= totalTurns - 1;

  const roundBtn = (n) => (
    <button key={n} onClick={() => setRounds(n)} style={{
      flex: 1, padding: "12px 0", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700,
      fontFamily: th.font, background: rounds === n ? th.gold : "transparent",
      color: rounds === n ? th.bg : th.textDim, border: `1px solid ${rounds === n ? th.gold : th.border}`,
    }}>{n}</button>
  );

  const stepBtn = {
    width: 52, height: 52, borderRadius: 10, cursor: "pointer", fontSize: 26, fontWeight: 700,
    background: "transparent", color: th.gold, border: `1px solid ${th.border}`, fontFamily: th.font, lineHeight: 1,
  };

  return (
    <div style={{ ...S.app, minHeight: "100dvh" }}>
      {themeName === "zen" && <><style>{ZEN_STYLE}</style><ZenPaper /></>}
      {S.overlay && <div style={S.overlay} />}
      <div style={S.wrap}>
        <div style={S.header}>
          <button style={S.backBtn} onClick={() => go("home")}>‹</button>
          <h2 style={S.title}>Sjoelen</h2>
        </div>

        {!started ? (
          <div style={{ padding: "16px 16px 96px" }}>
            <p style={{ ...S.label, margin: "8px 0 8px" }}>Aantal rondes</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>{[1, 2, 3, 4, 5].map(roundBtn)}</div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "8px 0 14px" }}>
              <p style={{ ...S.label, margin: 0 }}>Spelers (max 8)</p>
              <button onClick={() => go("spelregels")} style={{ background: "none", border: "none", color: th.gold, fontSize: 12, cursor: "pointer", padding: 0, letterSpacing: 1 }}>Spelregels ›</button>
            </div>
            {players.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
                {players.map(p => (
                  <span key={p.id} style={{ display: "flex", alignItems: "center", gap: 6, background: th.surface, border: `1px solid ${th.border}`, borderRadius: 20, padding: "4px 8px 4px 6px", fontSize: 13, color: th.text }}>
                    <Avatar player={p} th={th} size={22} />
                    {p.name}
                    <button onClick={() => removePlayer(p.id)} style={{ background: "none", border: "none", color: th.textDim, cursor: "pointer", fontSize: 14, padding: "2px 4px", lineHeight: 1 }}>✕</button>
                  </span>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
              <input style={{ ...S.input, flex: 1 }} placeholder="Naam gast…" value={newName} autoComplete="off"
                onChange={e => setNewName(e.target.value)} onKeyDown={e => e.key === "Enter" && addPlayer()} />
              <button style={{ ...S.primary, width: "auto", padding: "11px 18px" }} onClick={addPlayer}>+</button>
            </div>
            {pickableFriends.length > 0 && (
              <>
                <p style={{ ...S.label, margin: "0 0 8px" }}>Vrienden</p>
                <div style={{ marginBottom: 20 }}>
                  {pickableFriends.map(f => (
                    <div key={f.id} onClick={() => addFriendPlayer(f)} style={{ ...S.card, display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", margin: "6px 0", cursor: "pointer" }}>
                      <Avatar player={f} size={36} th={th} />
                      <div style={{ fontWeight: 700, fontSize: 15, color: th.text, letterSpacing: 1 }}>{f.name}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
            <button style={S.primary} disabled={P < 1} onClick={startGame}>Start spel</button>
          </div>
        ) : finished ? (
          <div style={{ padding: "16px 16px 96px", textAlign: "center" }}>
            <div style={{ fontSize: 11, color: th.textDim, letterSpacing: 4, textTransform: "uppercase", margin: "24px 0 16px" }}>
              {ranking.filter(r => r.total === topScore).length > 1 ? "Winnaars" : "Winnaar"}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 8 }}>
              {ranking.filter(r => r.total === topScore).map(r => <Avatar key={r.p.id} player={r.p} th={th} size={72} style={{ border: `1px solid ${th.gold}` }} />)}
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: th.gold, letterSpacing: 2, textTransform: "uppercase", fontFamily: th.titleFont }}>
              🏆 {ranking.filter(r => r.total === topScore).map(r => r.p.name).join(" & ")}
            </div>
            <div style={{ fontSize: 13, color: th.textMid, marginTop: 4, marginBottom: 20 }}>met {topScore} punten</div>

            <div style={{ textAlign: "left" }}>
              {ranking.map((r, pos) => (
                <div key={r.p.id} style={{ ...S.card, display: "flex", alignItems: "center", gap: 12, margin: "6px 0", border: `1px solid ${r.total === topScore ? th.gold : th.border}` }}>
                  <div style={{ width: 20, fontSize: 14, fontWeight: 700, color: th.textDim }}>{pos + 1}</div>
                  <Avatar player={r.p} th={th} size={32} />
                  <div style={{ flex: 1, fontWeight: 700, fontSize: 14, color: r.total === topScore ? th.gold : th.text, letterSpacing: 1 }}>{r.p.name}
                    <div style={{ fontSize: 11, fontWeight: 400, color: th.textDim, letterSpacing: 0 }}>Gemiddeld {avgOf(r.i)} per ronde</div>
                  </div>
                  <div style={{ fontSize: 12, color: th.textDim }}>{turnsFor(r.i).join(" · ")}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: th.text, minWidth: 36, textAlign: "right" }}>{r.total}</div>
                </div>
              ))}
            </div>
            {rounds < MAX_ROUNDS && (
              <button style={{ ...S.secondary, margin: "16px 0 0" }} onClick={addExtraRound}>+ Extra ronde ({rounds + 1} van {MAX_ROUNDS})</button>
            )}
            <button style={{ ...S.secondary, margin: "10px 0 10px" }} onClick={prevTurn}>↺ Laatste ronde aanpassen</button>
            <button style={S.primary} onClick={newGame}>Nieuw spel</button>
          </div>
        ) : (
          <div style={{ padding: "8px 16px 96px", textAlign: "center" }}>
            <p style={{ color: th.textDim, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", margin: "12px 0 8px" }}>
              Ronde {curRound} van {rounds}
            </p>
            <Avatar player={curPlayer} th={th} size={56} style={{ margin: "0 auto 8px", border: `1px solid ${th.gold}` }} />
            <p style={{ color: th.gold, fontSize: 22, fontWeight: 700, letterSpacing: 1, margin: "0 0 14px", fontFamily: th.titleFont }}>{curPlayer?.name}</p>

            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 10 }}>
              {GATES.map((g, i) => (
                <div key={g} style={{ ...S.card, flex: 1, padding: "10px 4px", margin: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <GateDots value={g} />
                  <button style={stepBtn} onClick={() => adjust(i, 1)} disabled={curDiscs >= DISCS_PER_TURN}>+</button>
                  <div style={{ fontSize: 26, fontWeight: 700, color: th.text, minHeight: 32 }}>{cur[i]}</div>
                  <button style={stepBtn} onClick={() => adjust(i, -1)} disabled={cur[i] <= 0}>−</button>
                </div>
              ))}
            </div>
            <p style={{ color: th.textDim, fontSize: 12, margin: "0 0 4px" }}>
              Schijven geteld: {curDiscs}/{DISCS_PER_TURN}{curSets > 0 ? ` · ${curSets}× complete set (+20)` : ""}
            </p>
            <p style={{ color: th.textMid, fontSize: 14, margin: "0 0 16px" }}>Score deze ronde: <b style={{ color: th.gold, fontSize: 18 }}>{curScore}</b></p>

            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
              <button style={{ ...S.secondary, width: "auto", padding: "11px 18px" }} disabled={turn === 0} onClick={prevTurn}>‹ Vorige</button>
              <button style={{ ...S.primary, width: "auto", padding: "11px 22px" }} onClick={nextTurn}>{isLastTurn ? "Afronden" : "Volgende ›"}</button>
            </div>

            <div style={{ textAlign: "left" }}>
              <p style={{ ...S.label, margin: "8px 0" }}>Stand</p>
              {players.map((p, i) => (
                <div key={p.id} style={{ ...S.card, display: "flex", alignItems: "center", gap: 12, margin: "6px 0", border: `1px solid ${i === curPlayerIdx ? th.gold : th.border}` }}>
                  <Avatar player={p} th={th} size={32} />
                  <div style={{ flex: 1, fontWeight: 700, fontSize: 14, color: i === curPlayerIdx ? th.gold : th.text, letterSpacing: 1 }}>{p.name}
                    <div style={{ fontSize: 11, fontWeight: 400, color: th.textDim, letterSpacing: 0 }}>Gemiddeld {avgOf(i)} per ronde</div>
                  </div>
                  <div style={{ fontSize: 12, color: th.textDim }}>{turnsFor(i).join(" · ")}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: th.text, minWidth: 36, textAlign: "right" }}>{totals[i]}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
