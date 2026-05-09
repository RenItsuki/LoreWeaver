import { useState, useEffect, useRef } from "react";

const TABS = ["Kingdoms", "Politics", "Characters", "Magic", "Map", "Timeline"];

const TAB_ICONS = {
  Kingdoms: "🏰",
  Politics: "⚔️",
  Characters: "🧙",
  Magic: "✨",
  Map: "🗺️",
  Timeline: "📜",
};

const EXAMPLES = [
  "A frozen world where gods forgot humanity.",
  "An ocean planet ruled by memory-eating serpents.",
  "A dying empire where time flows backwards near the capital.",
  "A desert realm where music is the only form of magic.",
  "Twin moons control the minds of all living creatures.",
];

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 2,
  dur: 4 + Math.random() * 8,
  delay: Math.random() * 6,
}));

function StarField() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "#c9a84c",
            opacity: 0,
            animation: `twinkle ${p.dur}s ${p.delay}s infinite ease-in-out`,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0.8); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:.4} 50%{opacity:1} }
        @keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
      `}</style>
    </div>
  );
}

function LoadingRunes() {
  return (
    <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
      <div style={{
        width: 56, height: 56, margin: "0 auto 1.5rem",
        border: "2px solid #c9a84c33",
        borderTop: "2px solid #c9a84c",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }} />
      <p style={{ color: "#c9a84c", fontFamily: "'Cinzel', serif", fontSize: "0.85rem", letterSpacing: "0.15em", animation: "pulse 2s ease infinite" }}>
        WEAVING THE LORE…
      </p>
    </div>
  );
}

function Section({ title, icon, children }) {
  return (
    <div style={{ marginBottom: "2rem", animation: "fadeIn 0.5s ease both" }}>
      <h3 style={{
        fontFamily: "'Cinzel Decorative', cursive",
        fontSize: "0.8rem",
        letterSpacing: "0.18em",
        color: "#c9a84c",
        textTransform: "uppercase",
        marginBottom: "1rem",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}>
        <span>{icon}</span> {title}
      </h3>
      {children}
    </div>
  );
}

function Card({ children, accent }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: `1px solid ${accent || "rgba(201,168,76,0.2)"}`,
      borderRadius: 10,
      padding: "1.1rem 1.25rem",
      marginBottom: "0.75rem",
      borderLeft: accent ? `3px solid ${accent}` : undefined,
      transition: "background 0.2s",
    }}>
      {children}
    </div>
  );
}

function Pill({ label, color }) {
  const cols = {
    gold: { bg: "rgba(201,168,76,0.15)", text: "#c9a84c", border: "rgba(201,168,76,0.35)" },
    red: { bg: "rgba(180,60,60,0.15)", text: "#e07070", border: "rgba(180,60,60,0.35)" },
    blue: { bg: "rgba(80,130,200,0.15)", text: "#90bcf0", border: "rgba(80,130,200,0.35)" },
    gray: { bg: "rgba(160,155,140,0.15)", text: "#b0a898", border: "rgba(160,155,140,0.3)" },
    green: { bg: "rgba(80,160,100,0.15)", text: "#80c090", border: "rgba(80,160,100,0.35)" },
  };
  const c = cols[color] || cols.gray;
  return (
    <span style={{
      display: "inline-block",
      fontSize: "0.72rem",
      letterSpacing: "0.06em",
      padding: "0.25rem 0.65rem",
      borderRadius: 50,
      background: c.bg,
      color: c.text,
      border: `1px solid ${c.border}`,
      marginRight: "0.4rem",
      marginBottom: "0.4rem",
      fontFamily: "'Crimson Text', serif",
    }}>
      {label}
    </span>
  );
}

/* ── RENDER TABS ─────────────────────────────────────── */
function KingdomsTab({ data }) {
  if (!data?.kingdoms) return null;
  return (
    <Section title="Kingdoms & Realms" icon="🏰">
      {data.kingdoms.map((k, i) => (
        <Card key={i} accent="#c9a84c">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
            <h4 style={{ fontFamily: "'Cinzel', serif", color: "#e8d9b0", fontSize: "1rem", margin: 0 }}>{k.name}</h4>
            <Pill label={k.type} color="gold" />
          </div>
          <p style={{ color: "#a09888", fontSize: "0.85rem", lineHeight: 1.7, margin: "0 0 0.6rem" }}>{k.description}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginTop: "0.5rem" }}>
            {(k.traits || []).map((t, j) => <Pill key={j} label={t} color="gray" />)}
          </div>
          {k.capital && (
            <p style={{ color: "#70907080", fontSize: "0.78rem", marginTop: "0.5rem" }}>
              🏛️ Capital: <span style={{ color: "#80c090" }}>{k.capital}</span>
            </p>
          )}
        </Card>
      ))}
    </Section>
  );
}

function PoliticsTab({ data }) {
  if (!data?.politics) return null;
  const p = data.politics;
  return (
    <>
      <Section title="Power Structures" icon="⚔️">
        {(p.factions || []).map((f, i) => (
          <Card key={i} accent="#e07070">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <h4 style={{ fontFamily: "'Cinzel', serif", color: "#e8d9b0", fontSize: "0.95rem", margin: "0 0 0.4rem" }}>{f.name}</h4>
              <Pill label={f.alignment} color={f.alignment?.toLowerCase().includes("dark") ? "red" : "blue"} />
            </div>
            <p style={{ color: "#a09888", fontSize: "0.84rem", lineHeight: 1.65, margin: 0 }}>{f.description}</p>
            {f.goal && <p style={{ color: "#c9a84c", fontSize: "0.78rem", marginTop: "0.5rem" }}>Goal: {f.goal}</p>}
          </Card>
        ))}
      </Section>
      {p.tensions?.length > 0 && (
        <Section title="Active Tensions" icon="🔥">
          {p.tensions.map((t, i) => (
            <Card key={i}>
              <p style={{ color: "#c0b098", fontSize: "0.84rem", lineHeight: 1.65, margin: 0 }}>⚡ {t}</p>
            </Card>
          ))}
        </Section>
      )}
    </>
  );
}

function CharactersTab({ data }) {
  if (!data?.characters) return null;
  const roleColor = (r) => {
    if (!r) return "gray";
    const rl = r.toLowerCase();
    if (rl.includes("hero") || rl.includes("protag")) return "blue";
    if (rl.includes("villain") || rl.includes("antag")) return "red";
    if (rl.includes("mentor") || rl.includes("guide")) return "gold";
    return "gray";
  };
  return (
    <Section title="Key Characters" icon="🧙">
      {data.characters.map((c, i) => (
        <Card key={i} accent="#90bcf0">
          <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
              background: "rgba(201,168,76,0.1)",
              border: "1px solid rgba(201,168,76,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Cinzel', serif", color: "#c9a84c", fontSize: "1rem",
            }}>
              {c.name?.[0] || "?"}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.3rem" }}>
                <h4 style={{ fontFamily: "'Cinzel', serif", color: "#e8d9b0", fontSize: "0.95rem", margin: 0 }}>{c.name}</h4>
                <Pill label={c.role} color={roleColor(c.role)} />
              </div>
              <p style={{ color: "#7a9070", fontSize: "0.78rem", margin: "0.2rem 0 0.4rem", fontStyle: "italic" }}>{c.title}</p>
              <p style={{ color: "#a09888", fontSize: "0.83rem", lineHeight: 1.65, margin: 0 }}>{c.description}</p>
              {c.motivation && (
                <p style={{ color: "#c9a84c", fontSize: "0.78rem", marginTop: "0.5rem" }}>
                  ✦ Motivation: {c.motivation}
                </p>
              )}
            </div>
          </div>
        </Card>
      ))}
    </Section>
  );
}

function MagicTab({ data }) {
  if (!data?.magic) return null;
  const m = data.magic;
  return (
    <>
      <Section title="Magic System" icon="✨">
        <Card accent="#c9a84c">
          <h4 style={{ fontFamily: "'Cinzel', serif", color: "#c9a84c", fontSize: "1rem", margin: "0 0 0.5rem" }}>{m.name}</h4>
          <p style={{ color: "#a09888", fontSize: "0.85rem", lineHeight: 1.7, margin: 0 }}>{m.description}</p>
        </Card>
      </Section>
      {m.rules?.length > 0 && (
        <Section title="Laws & Rules" icon="📖">
          {m.rules.map((r, i) => (
            <div key={i} style={{ display: "flex", gap: "0.75rem", marginBottom: "0.65rem", alignItems: "flex-start" }}>
              <span style={{ color: "#c9a84c", fontSize: "0.8rem", marginTop: "0.15rem", flexShrink: 0 }}>◆</span>
              <p style={{ color: "#b0a888", fontSize: "0.84rem", lineHeight: 1.65, margin: 0 }}>{r}</p>
            </div>
          ))}
        </Section>
      )}
      {m.abilities?.length > 0 && (
        <Section title="Notable Abilities" icon="⚡">
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {m.abilities.map((a, i) => <Pill key={i} label={a} color="blue" />)}
          </div>
        </Section>
      )}
      {m.weaknesses?.length > 0 && (
        <Section title="Weaknesses & Costs" icon="🩸">
          {m.weaknesses.map((w, i) => (
            <Card key={i}>
              <p style={{ color: "#e07070", fontSize: "0.84rem", lineHeight: 1.65, margin: 0 }}>⚠ {w}</p>
            </Card>
          ))}
        </Section>
      )}
    </>
  );
}

function MapTab({ data }) {
  if (!data?.map) return null;
  const m = data.map;
  const regions = m.regions || [];
  const colors = ["#c9a84c", "#90bcf0", "#e07070", "#80c090", "#c090d0", "#e0a070"];

  return (
    <>
      <Section title="World Geography" icon="🗺️">
        <div style={{
          background: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: 12,
          padding: "1.5rem",
          position: "relative",
          overflow: "hidden",
          minHeight: 260,
          marginBottom: "1rem",
        }}>
          {/* SVG Map */}
          <svg viewBox="0 0 600 260" style={{ width: "100%", height: "auto", display: "block" }}>
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(201,168,76,0.07)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="600" height="260" fill="url(#grid)" />
            {regions.map((r, i) => {
              const cx = 60 + (i % 4) * 130 + (Math.sin(i * 2.3) * 25);
              const cy = 60 + Math.floor(i / 4) * 110 + (Math.cos(i * 1.7) * 20);
              const rx = 42 + Math.sin(i * 1.1) * 12;
              const ry = 32 + Math.cos(i * 0.9) * 10;
              const col = colors[i % colors.length];
              return (
                <g key={i}>
                  <ellipse cx={cx} cy={cy} rx={rx} ry={ry}
                    fill={`${col}22`} stroke={`${col}66`} strokeWidth="1" />
                  <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle"
                    fill={col} fontSize="9" fontFamily="'Cinzel', serif" letterSpacing="0.5">
                    {r.name?.substring(0, 12)}
                  </text>
                  {r.icon && (
                    <text x={cx} y={cy - 16} textAnchor="middle" fontSize="12" opacity="0.8">{r.icon}</text>
                  )}
                </g>
              );
            })}
            {m.worldName && (
              <text x="300" y="248" textAnchor="middle" fill="rgba(201,168,76,0.4)"
                fontSize="9" fontFamily="'Cinzel Decorative', cursive" letterSpacing="2">
                {m.worldName}
              </text>
            )}
          </svg>
        </div>
        <p style={{ color: "#706860", fontSize: "0.76rem", textAlign: "center", fontStyle: "italic", marginBottom: "1.25rem" }}>
          Illustrative map — region layout is generative
        </p>
      </Section>
      <Section title="Regions" icon="📍">
        {regions.map((r, i) => (
          <Card key={i} accent={colors[i % colors.length]}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
              <h4 style={{ fontFamily: "'Cinzel', serif", color: "#e8d9b0", fontSize: "0.9rem", margin: "0 0 0.35rem" }}>
                {r.icon} {r.name}
              </h4>
              <Pill label={r.climate || r.type} color="gray" />
            </div>
            <p style={{ color: "#a09888", fontSize: "0.83rem", lineHeight: 1.65, margin: 0 }}>{r.description}</p>
          </Card>
        ))}
      </Section>
    </>
  );
}

function TimelineTab({ data }) {
  if (!data?.timeline) return null;
  const events = data.timeline.events || [];
  const eraColor = (era) => {
    if (!era) return "#b0a888";
    const e = era.toLowerCase();
    if (e.includes("ancient") || e.includes("first") || e.includes("dawn")) return "#c9a84c";
    if (e.includes("war") || e.includes("fall") || e.includes("dark")) return "#e07070";
    if (e.includes("current") || e.includes("present") || e.includes("now")) return "#80c090";
    return "#90bcf0";
  };

  return (
    <Section title="World Timeline" icon="📜">
      <div style={{ position: "relative", paddingLeft: "2rem" }}>
        <div style={{
          position: "absolute", left: "0.65rem", top: 0, bottom: 0,
          width: 1, background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.5) 10%, rgba(201,168,76,0.5) 90%, transparent)",
        }} />
        {events.map((e, i) => (
          <div key={i} style={{ position: "relative", marginBottom: "1.5rem", animation: `fadeIn 0.4s ${i * 0.07}s ease both` }}>
            <div style={{
              position: "absolute", left: "-1.55rem", top: "0.4rem",
              width: 10, height: 10, borderRadius: "50%",
              background: eraColor(e.era),
              border: "2px solid rgba(10,8,6,0.9)",
            }} />
            <div style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 8,
              padding: "0.9rem 1rem",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.3rem" }}>
                <h4 style={{ fontFamily: "'Cinzel', serif", color: "#e8d9b0", fontSize: "0.88rem", margin: 0 }}>{e.name}</h4>
                <Pill label={e.era} color="gold" />
              </div>
              {e.year && <p style={{ color: "#706860", fontSize: "0.75rem", margin: "0.2rem 0 0.4rem", letterSpacing: "0.05em" }}>{e.year}</p>}
              <p style={{ color: "#a09888", fontSize: "0.83rem", lineHeight: 1.65, margin: 0 }}>{e.description}</p>
              {e.impact && <p style={{ color: eraColor(e.era), fontSize: "0.78rem", marginTop: "0.5rem" }}>Impact: {e.impact}</p>}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── MAIN APP ────────────────────────────────────────── */
export default function LoreWeaver() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [world, setWorld] = useState(null);
  const [activeTab, setActiveTab] = useState("Kingdoms");
  const [error, setError] = useState(null);
  const textareaRef = useRef(null);

  const handleExample = (ex) => {
    setPrompt(ex);
    if (textareaRef.current) textareaRef.current.focus();
  };

  const buildPrompt = (userPrompt) => `
You are LoreWeaver, a master worldbuilding AI for writers and game masters.

The user has given this world concept: "${userPrompt}"

Generate a rich, detailed fantasy/sci-fi world. Return ONLY a single valid JSON object — no markdown fences, no commentary outside the JSON.

Schema:
{
  "worldName": "string",
  "tagline": "string (evocative one-liner)",
  "kingdoms": [
    { "name": "string", "type": "Kingdom|Empire|City-State|Tribe|Theocracy", "description": "string (2-3 sentences)", "capital": "string", "traits": ["string","string","string"] }
  ],
  "politics": {
    "factions": [
      { "name": "string", "alignment": "string", "description": "string", "goal": "string" }
    ],
    "tensions": ["string","string","string"]
  },
  "characters": [
    { "name": "string", "title": "string", "role": "Protagonist|Antagonist|Mentor|Wildcard|Mystery", "description": "string (2 sentences)", "motivation": "string" }
  ],
  "magic": {
    "name": "string",
    "description": "string (2-3 sentences)",
    "rules": ["string","string","string"],
    "abilities": ["string","string","string","string"],
    "weaknesses": ["string","string"]
  },
  "map": {
    "worldName": "string",
    "regions": [
      { "name": "string", "icon": "emoji", "climate": "string", "description": "string" }
    ]
  },
  "timeline": {
    "events": [
      { "name": "string", "era": "Ancient|First Age|The Sundering|The Dark|Present", "year": "string (e.g. Year 0, 1200 BF)", "description": "string", "impact": "string" }
    ]
  }
}

Rules:
- kingdoms: 3-4 entries
- factions: 3-4 entries, tensions: 3 entries
- characters: 4-5 entries
- magic.rules: 3 entries, abilities: 4, weaknesses: 2
- map.regions: 5-6 entries, each with a relevant emoji icon
- timeline.events: 5-7 in chronological order
- Be dark, poetic, and specific. Name things with gravitas. Make it feel lived-in.
- Return ONLY valid JSON. No extra text.
`;

  const weave = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setWorld(null);
    setError(null);
    setActiveTab("Kingdoms");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: buildPrompt(prompt) }],
        }),
      });
      const data = await res.json();
      const raw = data.content.map((b) => b.text || "").join("");
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setWorld(parsed);
    } catch (e) {
      setError("The lore could not be woven. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const activeContent = () => {
    if (!world) return null;
    if (activeTab === "Kingdoms") return <KingdomsTab data={world} />;
    if (activeTab === "Politics") return <PoliticsTab data={world} />;
    if (activeTab === "Characters") return <CharactersTab data={world} />;
    if (activeTab === "Magic") return <MagicTab data={world} />;
    if (activeTab === "Map") return <MapTab data={world} />;
    if (activeTab === "Timeline") return <TimelineTab data={world} />;
    return null;
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0806",
      color: "#d4c9b4",
      fontFamily: "'Crimson Text', Georgia, serif",
      position: "relative",
    }}>
      <StarField />

      {/* Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />

      {/* Header */}
      <header style={{
        textAlign: "center",
        padding: "3.5rem 2rem 2rem",
        position: "relative", zIndex: 1,
        borderBottom: "1px solid rgba(201,168,76,0.12)",
      }}>
        <div style={{
          display: "inline-block",
          fontSize: "0.7rem", letterSpacing: "0.2em",
          color: "#c9a84c", fontFamily: "'Cinzel', serif",
          background: "rgba(201,168,76,0.08)",
          border: "1px solid rgba(201,168,76,0.2)",
          borderRadius: 50, padding: "0.3rem 1rem",
          marginBottom: "1.2rem",
        }}>
          AI WORLDBUILDING TOOL
        </div>
        <h1 style={{
          fontFamily: "'Cinzel Decorative', cursive",
          fontSize: "clamp(2rem, 6vw, 3.6rem)",
          fontWeight: 700,
          color: "#e8d9b0",
          letterSpacing: "0.04em",
          margin: "0 0 0.5rem",
          textShadow: "0 0 60px rgba(201,168,76,0.2)",
        }}>
          LoreWeaver
        </h1>
        <p style={{ color: "#706860", fontSize: "1rem", fontStyle: "italic", letterSpacing: "0.04em" }}>
          Speak a world into existence.
        </p>
      </header>

      {/* Input Area */}
      <div style={{
        maxWidth: 780, margin: "0 auto",
        padding: "2.5rem 1.5rem 1.5rem",
        position: "relative", zIndex: 1,
      }}>
        <div style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(201,168,76,0.25)",
          borderRadius: 14,
          overflow: "hidden",
        }}>
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); weave(); } }}
            placeholder="Describe your world concept… e.g. 'A frozen world where gods forgot humanity.'"
            rows={3}
            style={{
              width: "100%", border: "none", outline: "none",
              background: "transparent", color: "#e8d9b0",
              fontFamily: "'Crimson Text', serif", fontSize: "1.05rem",
              lineHeight: 1.7, padding: "1.2rem 1.4rem",
              resize: "none", boxSizing: "border-box",
            }}
          />
          <div style={{
            display: "flex", justifyContent: "flex-end",
            padding: "0.6rem 1rem",
            borderTop: "1px solid rgba(201,168,76,0.1)",
          }}>
            <button
              onClick={weave}
              disabled={loading || !prompt.trim()}
              style={{
                background: loading || !prompt.trim() ? "rgba(201,168,76,0.2)" : "rgba(201,168,76,0.9)",
                color: loading || !prompt.trim() ? "#706860" : "#1a1408",
                border: "none", borderRadius: 50,
                fontFamily: "'Cinzel', serif", fontWeight: 600,
                fontSize: "0.82rem", letterSpacing: "0.1em",
                padding: "0.6rem 1.6rem",
                cursor: loading || !prompt.trim() ? "not-allowed" : "pointer",
                transition: "all 0.25s",
              }}
            >
              {loading ? "WEAVING…" : "WEAVE THE WORLD ✦"}
            </button>
          </div>
        </div>

        {/* Examples */}
        <div style={{ marginTop: "1rem" }}>
          <p style={{ color: "#504840", fontSize: "0.75rem", letterSpacing: "0.1em", fontFamily: "'Cinzel', serif", marginBottom: "0.6rem" }}>
            EXAMPLES
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {EXAMPLES.map((ex, i) => (
              <button key={i} onClick={() => handleExample(ex)} style={{
                background: "transparent",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: 50, color: "#907860",
                fontSize: "0.78rem", padding: "0.3rem 0.85rem",
                cursor: "pointer", fontFamily: "'Crimson Text', serif",
                fontStyle: "italic", transition: "all 0.2s",
              }}
                onMouseEnter={(e) => { e.target.style.background = "rgba(201,168,76,0.08)"; e.target.style.color = "#c9a84c"; }}
                onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = "#907860"; }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* World Output */}
      {(loading || world || error) && (
        <div style={{
          maxWidth: 780, margin: "0 auto",
          padding: "0 1.5rem 4rem",
          position: "relative", zIndex: 1,
          animation: "fadeIn 0.5s ease",
        }}>
          {/* World Title Banner */}
          {world && (
            <div style={{
              background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.04))",
              border: "1px solid rgba(201,168,76,0.3)",
              borderRadius: 12, padding: "1.25rem 1.5rem",
              marginBottom: "1.5rem", textAlign: "center",
            }}>
              <h2 style={{
                fontFamily: "'Cinzel Decorative', cursive",
                color: "#e8d9b0", fontSize: "1.5rem",
                margin: "0 0 0.3rem", letterSpacing: "0.06em",
              }}>
                {world.worldName}
              </h2>
              <p style={{ color: "#c9a84c", fontStyle: "italic", fontSize: "0.95rem", margin: 0 }}>{world.tagline}</p>
            </div>
          )}

          {/* Tab Bar */}
          {world && (
            <div style={{
              display: "flex", gap: "0.3rem", flexWrap: "wrap",
              marginBottom: "1.5rem",
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(201,168,76,0.15)",
              borderRadius: 10, padding: "0.4rem",
            }}>
              {TABS.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{
                  flex: 1, minWidth: 80,
                  padding: "0.55rem 0.5rem",
                  borderRadius: 8, border: "none",
                  background: activeTab === tab ? "rgba(201,168,76,0.15)" : "transparent",
                  color: activeTab === tab ? "#c9a84c" : "#605850",
                  fontFamily: "'Cinzel', serif", fontSize: "0.72rem",
                  letterSpacing: "0.07em", cursor: "pointer",
                  transition: "all 0.2s",
                  borderBottom: activeTab === tab ? "1px solid rgba(201,168,76,0.5)" : "1px solid transparent",
                }}>
                  {TAB_ICONS[tab]} {tab}
                </button>
              ))}
            </div>
          )}

          {/* Content */}
          {loading && <LoadingRunes />}
          {error && (
            <div style={{
              textAlign: "center", padding: "3rem",
              color: "#e07070", fontStyle: "italic",
              border: "1px solid rgba(224,112,112,0.2)",
              borderRadius: 10, background: "rgba(224,112,112,0.05)",
            }}>
              ⚠ {error}
            </div>
          )}
          {world && activeContent()}
        </div>
      )}

      {/* Empty state */}
      {!loading && !world && !error && (
        <div style={{
          textAlign: "center", padding: "3rem 2rem",
          color: "#403830", fontStyle: "italic", fontSize: "0.9rem",
          position: "relative", zIndex: 1,
        }}>
          Your world awaits its first breath…
        </div>
      )}
    </div>
  );
}
