import { useState, useEffect } from "react";

const INITIAL_PARTICIPANTS = [
  { id: 1, name: "Алия М.", avatar: "👩‍💻", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "Pomodoro" },
  { id: 2, name: "Данияр К.", avatar: "👨‍💻", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "1-3-5" },
  { id: 3, name: "Айгерим С.", avatar: "👩‍🎓", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "Time Blocking" },
  { id: 4, name: "Нурлан Б.", avatar: "👨‍🎓", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "Pomodoro" },
  { id: 5, name: "Зарина Т.", avatar: "👩‍💻", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "Eat the Frog" },
  { id: 6, name: "Бекзат О.", avatar: "👨‍💻", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "2-Minute Rule" },
  { id: 7, name: "Мадина Р.", avatar: "👩‍🎓", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "Time Blocking" },
  { id: 8, name: "Арман Ж.", avatar: "👨‍🎓", xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: "1-3-5" },
];

const LEVELS = [
  { level: 1, name: "INIT", minXP: 0, color: "#6b7280" },
  { level: 2, name: "DEPLOY", minXP: 100, color: "#3b82f6" },
  { level: 3, name: "DEBUG", minXP: 250, color: "#8b5cf6" },
  { level: 4, name: "PRODUCTION", minXP: 500, color: "#f59e0b" },
  { level: 5, name: "LEGEND", minXP: 800, color: "#ef4444" },
];

const getLevel = (xp) => {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXP) return LEVELS[i];
  }
  return LEVELS[0];
};

const getNextLevel = (xp) => {
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp < LEVELS[i].minXP) return LEVELS[i];
  }
  return null;
};

export default function App() {
  const [participants, setParticipants] = useState(INITIAL_PARTICIPANTS);
  const [view, setView] = useState("leaderboard");
  const [selectedP, setSelectedP] = useState(null);
  const [checkinModal, setCheckinModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [checkinData, setCheckinData] = useState({ days: 7, note: "", proof: false });
  const [newName, setNewName] = useState("");
  const [newTechnique, setNewTechnique] = useState("Pomodoro");
  const [toast, setToast] = useState(null);
  const [day, setDay] = useState(1);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const submitCheckin = () => {
    if (!selectedP) return;
    const xpGained =
      checkinData.days * 5 +
      (checkinData.days === 7 ? 25 : 0) +
      (checkinData.proof ? 15 : 0) +
      20;

    setParticipants(prev => prev.map(p => {
      if (p.id !== selectedP.id) return p;
      const newXP = p.xp + xpGained;
      const newStreak = checkinData.days >= 5 ? p.streak + 1 : 0;
      return {
        ...p,
        xp: newXP,
        streak: newStreak,
        level: getLevel(newXP).level,
        checkins: [...p.checkins, { day, xp: xpGained, note: checkinData.note }]
      };
    }));
    setCheckinModal(false);
    setCheckinData({ days: 7, note: "", proof: false });
    showToast(`+${xpGained} XP для ${selectedP.name}! 🔥`);
  };

  const eliminate = (id) => {
    setParticipants(prev => prev.map(p => p.id === id ? { ...p, eliminated: true } : p));
    showToast("Участник выбыл из игры 💀", "error");
  };

  const restore = (id) => {
    setParticipants(prev => prev.map(p => p.id === id ? { ...p, eliminated: false } : p));
    showToast("Участник восстановлен ✅");
  };

  const addParticipant = () => {
    if (!newName.trim()) return;
    const avatars = ["👩‍💻","👨‍💻","👩‍🎓","👨‍🎓","🧑‍💻","👩‍🔬","👨‍🔬"];
    setParticipants(prev => [...prev, {
      id: Date.now(), name: newName, avatar: avatars[Math.floor(Math.random() * avatars.length)],
      xp: 0, streak: 0, level: 1, checkins: [], eliminated: false, technique: newTechnique
    }]);
    setNewName("");
    setAddModal(false);
    showToast(`${newName} добавлен в игру! 🎮`);
  };
  const active = participants.filter(p => !p.eliminated).sort((a, b) => b.xp - a.xp);
  const eliminated = participants.filter(p => p.eliminated);
  const totalXP = participants.reduce((s, p) => s + p.xp, 0);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f1a", color: "#fff", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1a2e, #16213e)", padding: "16px 20px", borderBottom: "1px solid #ffffff15", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 2, color: "#a78bfa" }}>⚡️ LEVEL UP</div>
          <div style={{ fontSize: 11, color: "#6b7280", letterSpacing: 3 }}>SURVIVAL OF THE PRODUCTIVE</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ background: "#1e1e3a", border: "1px solid #ffffff20", borderRadius: 8, padding: "4px 12px", fontSize: 13 }}>
            📅 День <span style={{ color: "#a78bfa", fontWeight: 700 }}>{day}</span>
            <button onClick={() => setDay(d => d + 1)} style={{ marginLeft: 8, background: "#a78bfa30", border: "none", color: "#a78bfa", borderRadius: 4, padding: "2px 6px", cursor: "pointer", fontSize: 11 }}>+</button>
          </div>
          <div style={{ background: "#1e1e3a", border: "1px solid #ffffff20", borderRadius: 8, padding: "4px 12px", fontSize: 13 }}>
            👥 <span style={{ color: "#34d399" }}>{active.length}</span> в игре
            {eliminated.length > 0 && <span style={{ color: "#ef4444", marginLeft: 4 }}>/ {eliminated.length} выбыл</span>}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", gap: 4, padding: "12px 16px", background: "#0f0f1a", borderBottom: "1px solid #ffffff10" }}>
        {[["leaderboard","🏆 Лидерборд"],["board","🧵 Доска"],["admin","⚙️ Управление"]].map(([v, label]) => (
          <button key={v} onClick={() => setView(v)} style={{
            padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
            background: view === v ? "#a78bfa" : "#1e1e3a", color: view === v ? "#fff" : "#9ca3af",
            transition: "all 0.2s"
          }}>{label}</button>
        ))}
      </div>

      <div style={{ padding: "16px", maxWidth: 900, margin: "0 auto" }}>

        {/* LEADERBOARD VIEW */}
        {view === "leaderboard" && (
          <div>
            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 16 }}>
              {[
                ["🔥 Топ streak", active[0] ? `${active.sort((a,b)=>b.streak-a.streak)[0]?.streak || 0} нед.` : "—"],
                ["⚡️ Всего XP", totalXP],
                ["💀 Выбыло", eliminated.length],
              ].map(([label, val]) => (
                <div key={label} style={{ background: "#1e1e3a", borderRadius: 12, padding: "12px 16px", textAlign: "center", border: "1px solid #ffffff10" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#a78bfa" }}>{val}</div>
                  <div style={{ fontSize: 11, color: "#6b7280" }}>{label}</div>
                </div>
              ))}
            </div>
            {/* Leaderboard */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {active.sort((a,b)=>b.xp-a.xp).map((p, i) => {
                const lvl = getLevel(p.xp);
                const nextLvl = getNextLevel(p.xp);
                const progress = nextLvl ? ((p.xp - lvl.minXP) / (nextLvl.minXP - lvl.minXP)) * 100 : 100;
                const medals = ["🥇","🥈","🥉"];
                return (
                  <div key={p.id} style={{
                    background: i === 0 ? "linear-gradient(135deg, #1e1e3a, #2d1f5e)" : "#1e1e3a",
                    border: `1px solid ${i === 0 ? "#a78bfa40" : "#ffffff10"}`,
                    borderRadius: 12, padding: "12px 16px",
                    display: "flex", alignItems: "center", gap: 12,
                    transition: "all 0.2s"
                  }}>
                    <div style={{ fontSize: 22, minWidth: 32, textAlign: "center" }}>{medals[i] || `#${i+1}`}</div>
                    <div style={{ fontSize: 28 }}>{p.avatar}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 700, fontSize: 15 }}>{p.name}</span>
                        <span style={{ background: lvl.color + "30", color: lvl.color, fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: 700, letterSpacing: 1 }}>
                          LVL {lvl.level} {lvl.name}
                        </span>
                        {p.streak > 0 && <span style={{ fontSize: 12, color: "#f59e0b" }}>🔥 {p.streak} нед.</span>}
                      </div>
                      <div style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>{p.technique}</div>
                      <div style={{ marginTop: 6, background: "#ffffff10", borderRadius: 4, height: 4, overflow: "hidden" }}>
                        <div style={{ width: `${progress}%`, height: "100%", background: lvl.color, borderRadius: 4, transition: "width 0.5s" }} />
                      </div>
                      {nextLvl && <div style={{ fontSize: 10, color: "#6b7280", marginTop: 2 }}>{p.xp} / {nextLvl.minXP} XP → {nextLvl.name}</div>}
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 22, fontWeight: 800, color: "#a78bfa" }}>{p.xp}</div>
                      <div style={{ fontSize: 10, color: "#6b7280" }}>XP</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {eliminated.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 13, color: "#ef4444", fontWeight: 700, marginBottom: 8, letterSpacing: 2 }}>💀 ВЫБЫВШИЕ</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {eliminated.map(p => (
                    <div key={p.id} style={{ background: "#1a0f0f", border: "1px solid #ef444430", borderRadius: 10, padding: "8px 12px", opacity: 0.6, fontSize: 13 }}>
                      {p.avatar} <span style={{ textDecoration: "line-through", color: "#9ca3af" }}>{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {/* BOARD VIEW — визуальная доска с уровнями */}
        {view === "board" && (
          <div>
            <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 16, textAlign: "center" }}>
              Визуализация для смарт-экрана и живой доски 🧵
            </div>
            {LEVELS.slice().reverse().map(lvl => {
              const inLevel = active.filter(p => getLevel(p.xp).level === lvl.level);
              return (
                <div key={lvl.level} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 3, height: 28, background: lvl.color, borderRadius: 2 }} />
                    <span style={{ color: lvl.color, fontWeight: 800, fontSize: 14, letterSpacing: 2 }}>LEVEL {lvl.level} — {lvl.name}</span>
                    <span style={{ fontSize: 11, color: "#6b7280" }}>{lvl.minXP}+ XP</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingLeft: 13, borderLeft: `2px solid ${lvl.color}30` }}>
                    {inLevel.length === 0 && <div style={{ fontSize: 12, color: "#4b5563", fontStyle: "italic" }}>Пока никого</div>}
                    {inLevel.map(p => (
                      <div key={p.id} style={{
                        background: lvl.color + "15", border: `1px solid ${lvl.color}40`,
                        borderRadius: 10, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8
                      }}>
                        <span style={{ fontSize: 22 }}>{p.avatar}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: lvl.color }}>{p.xp} XP {p.streak > 0 ? `🔥${p.streak}` : ""}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ADMIN VIEW */}
        {view === "admin" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
              <button onClick={() => setAddModal(true)} style={{ background: "#34d39920", border: "1px solid #34d39940", color: "#34d399", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                ➕ Добавить участника
              </button>
            </div>
            {participants.map(p => {
              const lvl = getLevel(p.xp);
              return (
                <div key={p.id} style={{
                  background: p.eliminated ? "#1a0f0f" : "#1e1e3a",
                  border: `1px solid ${p.eliminated ? "#ef444430" : "#ffffff10"}`,
                  borderRadius: 12, padding: "12px 16px",
                  display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap"
                }}>
                  <span style={{ fontSize: 24 }}>{p.avatar}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: p.eliminated ? "#6b7280" : "#fff" }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>{p.technique} · {p.xp} XP · {p.checkins.length} чекинов</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {!p.eliminated && (
                      <button onClick={() => { setSelectedP(p); setCheckinModal(true); }} style={{
                        background: "#a78bfa20", border: "1px solid #a78bfa40", color: "#a78bfa",
                        borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12, fontWeight: 600
                      }}>⚡️ Чекин</button>
                    )}
                    {!p.eliminated ? (
                      <button onClick={() => eliminate(p.id)} style={{
                        background: "#ef444420", border: "1px solid #ef444440", color: "#ef4444",
                        borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12
                      }}>💀 Выбить</button>
                    ) : (
                      <button onClick={() => restore(p.id)} style={{
                        background: "#34d39920", border: "1px solid #34d39940", color: "#34d399",
                        borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 12
                      }}>♻️ Вернуть</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Checkin Modal */}
      {checkinModal && selectedP && (
        <div style={{ position: "fixed", inset: 0, background: "#000000aa", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
          <div style={{ background: "#1e1e3a", borderRadius: 16, padding: 24, width: "100%", maxWidth: 400, border: "1px solid #a78bfa40" }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>⚡️ Чекин — {selectedP.name}</div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: "#9ca3af", display: "block", marginBottom: 6 }}>Дней активности на этой неделе</label>
              <div style={{ display: "flex", gap: 6 }}>
                {[1,2,3,4,5,6,7].map(d => (
                  <button key={d} onClick={() => setCheckinData(c => ({...c, days: d}))} style={{
                    flex: 1, padding: "8px 0", borderRadius: 8, border: "none", cursor: "pointer",
                    background: checkinData.days >= d ? "#a78bfa" : "#0f0f1a",
                    color: checkinData.days >= d ? "#fff" : "#6b7280", fontWeight: 700, fontSize: 13
                  }}>{d}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: "#9ca3af", display: "block", marginBottom: 6 }}>Главный результат недели</label>
              <input value={checkinData.note} onChange={e => setCheckinData(c => ({...c, note: e.target.value}))}
                placeholder="Что изменилось в жизни?" style={{
                  width: "100%", background: "#0f0f1a", border: "1px solid #ffffff20", borderRadius: 8,
                  color: "#fff", padding: "10px 12px", fontSize: 13, boxSizing: "border-box"
                }} />
            </div>

            <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
              <input type="checkbox" id="proof" checked={checkinData.proof} onChange={e => setCheckinData(c => ({...c, proof: e.target.checked}))} />
              <label htmlFor="proof" style={{ fontSize: 13, color: "#9ca3af", cursor: "pointer" }}>📸 Прикреплено доказательство (+15 XP)</label>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setCheckinModal(false)} style={{ flex: 1, background: "#0f0f1a", border: "1px solid #ffffff20", color: "#9ca3af", borderRadius: 8, padding: 12, cursor: "pointer" }}>Отмена</button>
              <button onClick={submitCheckin} style={{ flex: 2, background: "#a78bfa", border: "none", color: "#fff", borderRadius: 8, padding: 12, cursor: "pointer", fontWeight: 700, fontSize: 14 }}>
                Начислить XP 🚀
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Add Participant Modal */}
      {addModal && (
        <div style={{ position: "fixed", inset: 0, background: "#000000aa", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
          <div style={{ background: "#1e1e3a", borderRadius: 16, padding: 24, width: "100%", maxWidth: 360, border: "1px solid #34d39940" }}>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>➕ Новый участник</div>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Имя и фамилия" style={{
              width: "100%", background: "#0f0f1a", border: "1px solid #ffffff20", borderRadius: 8,
              color: "#fff", padding: "10px 12px", fontSize: 13, boxSizing: "border-box", marginBottom: 12
            }} />
            <select value={newTechnique} onChange={e => setNewTechnique(e.target.value)} style={{
              width: "100%", background: "#0f0f1a", border: "1px solid #ffffff20", borderRadius: 8,
              color: "#fff", padding: "10px 12px", fontSize: 13, marginBottom: 20
            }}>
              {["Pomodoro","1-3-5","Time Blocking","Eat the Frog","2-Minute Rule","GTD","Deep Work"].map(t => <option key={t}>{t}</option>)}
            </select>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setAddModal(false)} style={{ flex: 1, background: "#0f0f1a", border: "1px solid #ffffff20", color: "#9ca3af", borderRadius: 8, padding: 12, cursor: "pointer" }}>Отмена</button>
              <button onClick={addParticipant} style={{ flex: 2, background: "#34d399", border: "none", color: "#000", borderRadius: 8, padding: 12, cursor: "pointer", fontWeight: 700 }}>Добавить 🎮</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
          background: toast.type === "error" ? "#ef4444" : "#34d399",
          color: "#000", borderRadius: 12, padding: "12px 24px", fontWeight: 700, fontSize: 14,
          zIndex: 200, boxShadow: "0 8px 32px #00000060"
        }}>{toast.msg}</div>
      )}
    </div>
  );
}