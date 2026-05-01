import React, { useMemo, useState } from "react";

function AnimatePresence({ children }) {
  return <>{children}</>;
}

const motion = {
  div: ({ initial, animate, exit, transition, children, ...props }) => <div {...props}>{children}</div>,
};

const ASSETS = {
  start: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417424/wahrsagerin_frowcv.png",
  portal: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417422/portal_gvgict.png",
  themes: {
    Abenteuer: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417405/abenteuer_v8hiao.png",
    Gefahr: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417407/gefahr_xvo36e.png",
    Magie: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417423/magie_qzpihv.png",
  },
  heroes: {
    Entdecker: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417406/entdecker_gm2c0c.png",
    Kämpfer: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417421/kaempfer_hv0ixi.png",
    Mystiker: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417422/mystiker_fzkvr5.png",
  },
  companions: {
    Wissenshüter: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417423/wissenshueter_cjhwvy.png",
    "Experiment X": "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417406/experiment-x_eag1vw.png",
    "Campus-Wolf": "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417405/campus-wolf_pcegcr.png",
  },
  antagonists: {
    Systemabsturz: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417423/systemabsturz_x3dvno.png",
    "Deadline-Geist": "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417405/deadline-geist_mkivc3.png",
    "Energie-Dieb": "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417406/energie-dieb_qvske0.png",
  },
  settings: {
    Bibliothek: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417405/bibliothek_oxakdd.png",
    Labor: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417421/labor_jmbqio.png",
    Campuswald: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417405/campuswald_srm8b2.png",
  },
  objects: {
    Schlüsselbund: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417422/schluesselbund_apeevp.png",
    Lehrbuch: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417421/lehrbuch_gisd8q.png",
    Zaubertafel: "https://res.cloudinary.com/dwfhrao4x/image/upload/v1777417424/zaubertafel_gem6fp.png",
  },
};

const categorySteps = [
  {
    key: "theme",
    title: "Wähle dein Thema",
    subtitle: "Welche Energie soll deine Reise prägen?",
    data: ASSETS.themes,
    descriptions: {
      Abenteuer: "Entdecke neue Orte, meistere Herausforderungen und schreibe deine Legende.",
      Gefahr: "Stelle dich dunklen Mächten, überwinde Hindernisse und beweise deinen Mut.",
      Magie: "Nutze die Kraft der Magie, löse Geheimnisse und forme das Unmögliche.",
    },
  },
  { key: "triple" },
  { key: "world" },
];

const miniDescriptions = {
  Entdecker: "Mutig und neugierig.",
  Kämpfer: "Stark und entschlossen.",
  Mystiker: "Geheimnisvoll und intuitiv.",
  Wissenshüter: "Kennt geheime Pfade.",
  "Experiment X": "Voller Ideen & Gadgets.",
  "Campus-Wolf": "Treuer tierischer Guide.",
  Systemabsturz: "Bringt Chaos.",
  "Deadline-Geist": "Verbreitet Zeitdruck.",
  "Energie-Dieb": "Raubt Kräfte.",
  Bibliothek: "Voller Bücher und Geheimnisse.",
  Labor: "Futuristisch und experimentell.",
  Campuswald: "Mystisch, wild und leuchtend.",
  Schlüsselbund: "Öffnet verborgene Wege.",
  Lehrbuch: "Enthüllt magisches Wissen.",
  Zaubertafel: "Zeigt geheime Hinweise.",
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "#13071b",
    padding: 16,
    fontFamily: "Inter, Arial, sans-serif",
    color: "white",
    boxSizing: "border-box",
  },
  phone: {
    width: "100%",
    maxWidth: 390,
    height: 844,
    margin: "0 auto",
  },
  screen: {
    position: "relative",
    height: "100%",
    width: "100%",
    overflow: "hidden",
    borderRadius: 32,
    background: "#080311",
    color: "white",
    boxShadow: "0 25px 70px rgba(0,0,0,0.55)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxSizing: "border-box",
  },
  bgImg: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  gradient: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, rgba(0,0,0,0.45), rgba(0,0,0,0.10), rgba(0,0,0,0.78))",
  },
  vignette: {
    position: "absolute",
    inset: 0,
    background: "radial-gradient(circle at center, transparent 35%, rgba(0,0,0,0.68))",
  },
  content: {
    position: "relative",
    zIndex: 2,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    padding: 24,
    boxSizing: "border-box",
  },
  button: {
    border: 0,
    borderRadius: 18,
    background: "#b01882",
    color: "white",
    padding: "13px 20px",
    fontSize: 14,
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 12px 30px rgba(176,24,130,0.38)",
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.16)",
    background: "transparent",
    color: "rgba(255,255,255,0.82)",
    padding: "13px 20px",
    fontSize: 14,
    fontWeight: 800,
    cursor: "pointer",
  },
};

function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...styles.button, opacity: disabled ? 0.4 : 1, cursor: disabled ? "not-allowed" : "pointer" }}
    >
      {children}
    </button>
  );
}

function BgImage({ src, children }) {
  return (
    <div style={styles.screen}>
      <img src={src} style={styles.bgImg} alt="" />
      <div style={styles.gradient} />
      <div style={styles.vignette} />
      <div style={styles.content}>{children}</div>
    </div>
  );
}

function ThemeCard({ label, src, active, onClick, description }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 18,
        border: active ? "1px solid #f472d0" : "1px solid rgba(255,255,255,0.1)",
        background: "#0b0612",
        minHeight: 140,
        cursor: "pointer",
        padding: 0,
        textAlign: "left",
        boxShadow: active ? "0 12px 30px rgba(176,24,130,0.30)" : "none",
      }}
    >
      <img src={src} alt="" style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0.08) 100%)" }} />
      <div style={{ position: "absolute", left: 12, bottom: 12, width: "40%" }}>
        <div style={{ fontSize: 14, fontWeight: 900, color: "white" }}>{label}</div>
        <div style={{ marginTop: 5, fontSize: 11, lineHeight: 1.25, color: "rgba(255,255,255,0.82)" }}>{description}</div>
      </div>
    </button>
  );
}

function MiniCard({ label, src, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 18,
        border: active ? "1px solid #f472d0" : "1px solid rgba(255,255,255,0.1)",
        background: "#0b0612",
        minHeight: 145,
        cursor: "pointer",
        padding: 0,
        boxShadow: active ? "0 10px 25px rgba(176,24,130,0.28)" : "none",
      }}
    >
      <img src={src} alt="" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 96, objectFit: "cover", objectPosition: "top" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92), rgba(0,0,0,0.10), transparent)" }} />
      <div style={{ position: "absolute", left: 8, right: 8, bottom: 29, textAlign: "center", fontSize: 11, fontWeight: 900, color: "white" }}>{label}</div>
      <p style={{ position: "absolute", left: 8, right: 8, bottom: 4, margin: 0, textAlign: "center", fontSize: 9, lineHeight: 1.15, color: "rgba(255,255,255,0.75)" }}>
        {miniDescriptions[label]}
      </p>
    </button>
  );
}

function ChoiceScreen({ step, value, setValue, next, back, index, selections, setSelections }) {
  const isTriple = step.key === "triple";
  const isWorld = step.key === "world";
  const groups = isTriple
    ? [
        ["hero", "Wähle deine Rolle", "Wer bist du im OST-Comic-Universum?", ASSETS.heroes],
        ["companion", "Wähle deinen Begleiter", "Wer begleitet dich auf deiner Mission?", ASSETS.companions],
        ["antagonist", "Wähle deinen Gegner", "Welche Herausforderung wartet auf dich?", ASSETS.antagonists],
      ]
    : [
        ["setting", "Wähle dein Setting", "Wo beginnt dein Abenteuer?", ASSETS.settings],
        ["object", "Wähle dein Objekt", "Welches Artefakt hilft dir weiter?", ASSETS.objects],
      ];

  const canContinue = isTriple
    ? selections.hero && selections.companion && selections.antagonist
    : isWorld
    ? selections.setting && selections.object
    : value;

  return (
    <div style={{ ...styles.screen, padding: 20, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 20 }}>
        <div>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 900, letterSpacing: "0.26em", color: "#f0a6df", textTransform: "uppercase" }}>Screen {index}</p>
          <h1 style={{ margin: "8px 0 0", fontSize: 26, lineHeight: 1.05, fontWeight: 950 }}>{step.title || (isTriple ? "Wähle dein Team" : "Wähle deine Welt")}</h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "rgba(255,255,255,0.65)" }}>{step.subtitle || "Stelle deine persönliche Comic-Reise zusammen."}</p>
        </div>
        <div style={{ height: 28, padding: "6px 10px", borderRadius: 999, background: "rgba(255,255,255,0.1)", fontSize: 12, boxSizing: "border-box" }}>{index}/6</div>
      </div>

      {isTriple || isWorld ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 28, overflowY: "auto" }}>
          {groups.map(([key, title, subtitle, data]) => (
            <div key={key}>
              <h2 style={{ margin: 0, fontSize: 16, fontWeight: 950 }}>{title}</h2>
              <p style={{ margin: "4px 0 9px", fontSize: 12, color: "rgba(255,255,255,0.62)" }}>{subtitle}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                {Object.entries(data).map(([label, src]) => (
                  <MiniCard key={label} label={label} src={src} active={selections[key] === label} onClick={() => setSelections({ ...selections, [key]: label })} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ flex: 1, display: "grid", alignContent: "start", gap: 16 }}>
          {Object.entries(step.data).map(([label, src]) => (
            <ThemeCard key={label} label={label} src={src} active={value === label} onClick={() => setValue(label)} description={step.descriptions?.[label]} />
          ))}
        </div>
      )}

      <p style={{ margin: "14px 0 16px", textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.58)" }}>Deine Wahl beeinflusst die Welt, die sich vor dir entfaltet.</p>
      <div style={{ display: "flex", gap: 12 }}>
        <button onClick={back} style={styles.secondaryButton}>Zurück</button>
        <PrimaryButton onClick={next} disabled={!canContinue}>Weiter</PrimaryButton>
      </div>
    </div>
  );
}

function ResultComic({ selections, restart }) {
  const title = useMemo(() => {
    const name = selections.name || "Deine";
    return `${name} und das Geheimnis des ${selections.object || "Artefakts"}`;
  }, [selections]);

  const panels = [
    ["Die Vision", `Die Wahrsagerin erkennt ${selections.name || "deine"} Reise im Licht der Glaskugel.`],
    ["Der Ruf", `${selections.theme || "Magie"} erwacht am OST-Campus und öffnet den ersten Hinweis.`],
    ["Der Begleiter", `${selections.companion || "Ein Begleiter"} tritt hervor und zeigt den verborgenen Weg.`],
    ["Das Artefakt", `${selections.object || "Das Objekt"} beginnt zu leuchten und verändert die Mission.`],
    ["Der Showdown", `${selections.antagonist || "Der Gegner"} wird sichtbar, doch die Lösung liegt schon bereit.`],
    ["Neue Zukunft", `Im ${selections.setting || "Setting"} endet die Reise mit Mut, Wissen und einem Lächeln.`],
  ];

  return (
    <div style={{ ...styles.screen, padding: 18, display: "flex", flexDirection: "column" }}>
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <p style={{ margin: 0, fontSize: 11, fontWeight: 900, letterSpacing: "0.24em", color: "#f0a6df", textTransform: "uppercase" }}>Deine OST-Comic-Reise</p>
        <h1 style={{ margin: "8px 0 0", fontSize: 24, lineHeight: 1.1, fontWeight: 950 }}>{title}</h1>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {panels.map(([headline, body], i) => (
          <div key={headline} style={{ position: "relative", overflow: "hidden", borderRadius: 18, border: "1px solid rgba(255,255,255,0.10)", background: "rgba(255,255,255,0.05)", padding: 12 }}>
            <div style={{ position: "absolute", right: 8, top: 8, borderRadius: 999, background: "rgba(236,72,153,0.8)", padding: "2px 7px", fontSize: 10, fontWeight: 900 }}>{i + 1}</div>
            <div style={{ marginTop: 18, fontSize: 14, fontWeight: 950, color: "#ffd6f3" }}>{headline}</div>
            <p style={{ margin: "8px 0 0", fontSize: 11, lineHeight: 1.35, color: "rgba(255,255,255,0.70)" }}>{body}</p>
          </div>
        ))}
      </div>
      <PrimaryButton onClick={restart}>Neue Reise starten</PrimaryButton>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState(0);
  const [selections, setSelections] = useState({ name: "", gender: "weiblich" });

  const next = () => setScreen((s) => Math.min(s + 1, 5));
  const back = () => setScreen((s) => Math.max(s - 1, 0));
  const reset = () => {
    setSelections({ name: "", gender: "weiblich" });
    setScreen(0);
  };

  const currentStep = categorySteps[screen - 1];

  return (
    <div style={styles.page}>
      <div style={styles.phone}>
        <AnimatePresence mode="wait">
          {screen === 0 && (
            <motion.div key="start" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} style={{ height: "100%" }}>
              <BgImage src={ASSETS.start}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ width: 64, height: 28, margin: "0 auto 12px", borderRadius: 999, border: "1px solid rgba(244,114,208,0.65)", fontSize: 12, fontWeight: 900, lineHeight: "28px", color: "#ffd6f3" }}>OST</div>
                  <h1 style={{ margin: 0, fontSize: 40, lineHeight: 0.98, fontWeight: 950 }}>Deine Geschichte.<br />Deine Reise.</h1>
                  <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.35, color: "rgba(255,255,255,0.76)" }}>Personalisiere deinen OST-Comic und folge der Vision der Wahrsagerin.</p>
                </div>
                <div style={{ marginTop: "auto", display: "grid", gap: 12 }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    <input
                      value={selections.name}
                      onChange={(e) => setSelections({ ...selections, name: e.target.value })}
                      placeholder="Dein Name"
                      style={{ flex: 1, minWidth: 0, borderRadius: 18, border: "1px solid rgba(255,255,255,0.15)", background: "rgba(0,0,0,0.45)", color: "white", padding: "13px 16px", outline: "none", fontSize: 14 }}
                    />
                    <button
                      type="button"
                      onClick={() => setSelections({ ...selections, gender: selections.gender === "weiblich" ? "männlich" : "weiblich" })}
                      style={{ position: "relative", width: 96, height: 48, flexShrink: 0, borderRadius: 18, border: "1px solid rgba(255,255,255,0.15)", background: "rgba(0,0,0,0.45)", cursor: "pointer" }}
                      aria-label="Geschlecht wählen"
                    >
                      <motion.div
                        style={{ position: "absolute", top: 4, width: 40, height: 40, borderRadius: 14, background: "#b01882", boxShadow: "0 10px 25px rgba(176,24,130,0.35)" }}
                        animate={{ left: selections.gender === "weiblich" ? 4 : 52 }}
                        transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      />
                      <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", fontSize: 20, color: "white" }}>
                        <span style={{ opacity: selections.gender === "weiblich" ? 1 : 0.42 }}>♀</span>
                        <span style={{ opacity: selections.gender === "männlich" ? 1 : 0.42 }}>♂</span>
                      </div>
                    </button>
                  </div>
                  <PrimaryButton onClick={next} disabled={!selections.name.trim()}>Ich bin bereit für die Reise</PrimaryButton>
                </div>
              </BgImage>
            </motion.div>
          )}

          {screen >= 1 && screen <= 3 && (
            <motion.div key={screen} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} style={{ height: "100%" }}>
              <ChoiceScreen
                index={screen + 1}
                step={currentStep}
                value={selections[currentStep.key]}
                setValue={(v) => setSelections({ ...selections, [currentStep.key]: v })}
                selections={selections}
                setSelections={setSelections}
                next={next}
                back={back}
              />
            </motion.div>
          )}

          {screen === 4 && (
            <motion.div key="portal" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} style={{ height: "100%" }}>
              <BgImage src={ASSETS.portal}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ margin: 0, fontSize: 11, fontWeight: 900, letterSpacing: "0.28em", color: "#f0a6df", textTransform: "uppercase" }}>Aufbruch</p>
                  <h1 style={{ margin: "8px 0 0", fontSize: 40, lineHeight: 1, fontWeight: 950 }}>Dein Abenteuer<br />ist bereit.</h1>
                </div>
                <div style={{ marginTop: "auto", display: "grid", gap: 12, textAlign: "center" }}>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.35, color: "rgba(255,255,255,0.72)" }}>Die Wahrsagerin öffnet das Portal. Deine Geschichte wird nun gewoben.</p>
                  <PrimaryButton onClick={next}>Comic anzeigen</PrimaryButton>
                </div>
              </BgImage>
            </motion.div>
          )}

          {screen === 5 && (
            <motion.div key="comic" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ height: "100%" }}>
              <ResultComic selections={selections} restart={reset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
