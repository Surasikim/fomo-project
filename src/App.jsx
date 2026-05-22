import { useState } from "react";

// ─── DATA ARCHIVES ───────────────────────────────────────────────────────────

const ORIGINS = [
  { region: "East Africa", countries: ["Ethiopia – Yirgacheffe", "Ethiopia – Sidama", "Ethiopia – Guji", "Ethiopia – Harrar", "Kenya – Nyeri", "Kenya – Kirinyaga", "Kenya – Murang'a", "Rwanda – Huye", "Rwanda – Rulindo", "Burundi – Kayanza", "Uganda – Sipi Falls", "Tanzania – Kilimanjaro", "Tanzania – Mbeya"] },
  { region: "West Africa", countries: ["Cameroon – Mount Oku", "DRC – Kivu"] },
  { region: "Central America", countries: ["Guatemala – Huehuetenango", "Guatemala – Antigua", "Guatemala – Atitlán", "Honduras – Copán", "Honduras – Marcala", "El Salvador – Santa Ana", "Costa Rica – Tarrazú", "Costa Rica – Brunca", "Panama – Boquete", "Nicaragua – Jinotega", "Mexico – Chiapas", "Mexico – Oaxaca"] },
  { region: "South America", countries: ["Colombia – Huila", "Colombia – Nariño", "Colombia – Cauca", "Colombia – Antioquia", "Brazil – Cerrado", "Brazil – Sul de Minas", "Brazil – Mogiana", "Peru – Cajamarca", "Bolivia – Caranavi", "Ecuador – Loja"] },
  { region: "Asia / Pacific", countries: ["Yemen – Haraaz", "Yemen – Bani Matar", "Indonesia – Sumatra Mandheling", "Indonesia – Flores", "Indonesia – Sulawesi", "Papua New Guinea – Wahgi Valley", "India – Araku Valley", "India – Coorg", "Myanmar – Shan State", "Timor-Leste – Maubisse"] },
  { region: "Caribbean", countries: ["Jamaica – Blue Mountain", "Haiti – Thiotte", "Puerto Rico – Yauco"] },
];

const VARIETALS = [
  "Heirloom (JARC 74110, 74112 etc.)", "Bourbon", "Typica", "Caturra", "Catuaí", "Gesha / Geisha",
  "SL28", "SL34", "Ruiru 11", "Batian", "Pacamara", "Pacas", "Maragogipe", "Mundo Novo",
  "Yellow Bourbon", "Red Bourbon", "Pink Bourbon", "Wush Wush", "Tabi", "Castillo",
  "Mokka", "Sudan Rume", "Laurina", "Timor Hybrid", "Hibrido de Timor", "Catimor",
  "Java", "Villa Sarchi", "Ethiopian Landrace", "Yirgacheffe Indigenous", "Other / Unknown"
];

const PROCESSING = [
  { method: "Washed (Wet)", detail: "Clean, bright, terroir-forward" },
  { method: "Natural (Dry)", detail: "Fruit-forward, complex, heavy body" },
  { method: "Honey – White", detail: "~90% mucilage removed" },
  { method: "Honey – Yellow", detail: "~75% mucilage removed" },
  { method: "Honey – Red", detail: "~50% mucilage removed" },
  { method: "Honey – Black", detail: "~25% mucilage removed" },
  { method: "Anaerobic Natural", detail: "Fermented sealed tank, natural dried" },
  { method: "Anaerobic Washed", detail: "Fermented sealed tank, washed" },
  { method: "Carbonic Maceration", detail: "CO₂-filled sealed environment" },
  { method: "Wet-Hulled (Giling Basah)", detail: "Indonesian style, earthy, low-acid" },
  { method: "Pulped Natural", detail: "Brazilian style, balanced" },
  { method: "Double Fermentation", detail: "Extended two-stage fermentation" },
  { method: "Lactic Fermentation", detail: "Milk-like sweetness profile" },
  { method: "Co-Fermentation", detail: "Fruit/ingredient added during ferment" },
  { method: "Thermal Shock", detail: "Hot/cold processing method" },
];

const DRIPPERS = [
  { name: "Hario V60 01", material: "Ceramic / Plastic / Glass / Metal", angle: "60°", flow: "Fast", notes: "High control, versatile, popular competition dripper" },
  { name: "Hario V60 02", material: "Ceramic / Plastic / Glass / Metal", angle: "60°", flow: "Fast", notes: "Larger batch version, same principle" },
  { name: "Hario V60 03", material: "Ceramic", angle: "60°", flow: "Fast", notes: "Full carafe size" },
  { name: "Chemex 3-cup", material: "Borosilicate Glass", angle: "Varies", flow: "Medium-slow", notes: "Thick filter = very clean, bright cup" },
  { name: "Chemex 6-cup", material: "Borosilicate Glass", angle: "Varies", flow: "Medium-slow", notes: "Classic, elegant, great for sharing" },
  { name: "Chemex 8-cup", material: "Borosilicate Glass", angle: "Varies", flow: "Medium-slow", notes: "High volume batch" },
  { name: "Kalita Wave 155", material: "Steel / Ceramic / Glass", angle: "Flat bottom", flow: "Slow-even", notes: "Forgiving, consistent extraction, flat bed" },
  { name: "Kalita Wave 185", material: "Steel / Ceramic / Glass", angle: "Flat bottom", flow: "Slow-even", notes: "Larger flat-bottom, excellent evenness" },
  { name: "Origami Dripper S", material: "Ceramic / Plastic", angle: "Multi-rib", flow: "Adjustable", notes: "Can use multiple filter types, versatile" },
  { name: "Origami Dripper M", material: "Ceramic / Plastic", angle: "Multi-rib", flow: "Adjustable", notes: "Medium batch, works with Kalita / V60 filters" },
  { name: "Origami Dripper L", material: "Ceramic", angle: "Multi-rib", flow: "Adjustable", notes: "Large batch origami" },
  { name: "April Brewer", material: "Ceramic", angle: "Flat bottom", flow: "Slow", notes: "Designed by April Coffee, ultra-consistent" },
  { name: "Orea V3", material: "PETG / Ceramic", angle: "Flat bottom", flow: "Fast", notes: "UK competition, bypass possible" },
  { name: "Tricolate", material: "Plastic", angle: "Flat bottom", flow: "No bypass", notes: "Sealed system, very consistent extraction" },
  { name: "Melodrip / Fellow Stagg", material: "Metal", angle: "Flat bottom", flow: "Medium", notes: "Controlled pour, even saturation" },
  { name: "Melitta 1×1", material: "Ceramic / Plastic", angle: "Single hole", flow: "Slow", notes: "Classic European dripper, forgiving" },
  { name: "Melitta 1×2", material: "Ceramic / Plastic", angle: "Single hole", flow: "Slow", notes: "Larger Melitta, common in Europe" },
  { name: "Cafec Flower Dripper", material: "Ceramic", angle: "Round", flow: "Adjustable", notes: "Petal ribs allow airflow control" },
  { name: "Sibarist Flat", material: "Ceramic", angle: "Flat bottom", flow: "Very fast", notes: "High-clarity, quick extraction" },
  { name: "Kono MDK-21", material: "Acrylic", angle: "Lower ribs only", flow: "Slow-controlled", notes: "Classic Japanese, deep channel extraction" },
  { name: "Hario Switch (Immersion)", material: "Glass", angle: "60°", flow: "Switchable", notes: "Immersion + pour-over hybrid" },
];

const FILTERS = [
  { name: "Hario Tabbed V60 (01)", type: "Paper", thickness: "Medium", notes: "Standard, slightly papery if not rinsed" },
  { name: "Hario Tabbed V60 (02)", type: "Paper", thickness: "Medium", notes: "Most popular V60 filter" },
  { name: "Hario Bleached V60 (02)", type: "Paper", thickness: "Medium", notes: "White, pre-bleached, cleaner flavor" },
  { name: "Chemex Bonded Square", type: "Paper", thickness: "Very Thick", notes: "3× thicker than standard, ultra-clean" },
  { name: "Chemex Bonded Circle", type: "Paper", thickness: "Very Thick", notes: "Pre-folded, same filtration as square" },
  { name: "Kalita Wave 155", type: "Paper", thickness: "Medium", notes: "Wavy for even flow, reduce channeling" },
  { name: "Kalita Wave 185", type: "Paper", thickness: "Medium", notes: "Standard wave, consistent results" },
  { name: "Cafec Abaca+ (02)", type: "Paper", thickness: "Thin", notes: "Hemp blend, fast flow, excellent clarity" },
  { name: "Cafec Light Roast (02)", type: "Paper", thickness: "Thin", notes: "Optimized for light roast acidity" },
  { name: "Cafec Dark Roast (02)", type: "Paper", thickness: "Thick", notes: "Denser filtration for heavy oils" },
  { name: "Cafec Flower Dripper Filter", type: "Paper", thickness: "Medium", notes: "Fits Cafec Flower dripper perfectly" },
  { name: "Sibarist Fast (cone)", type: "Paper", thickness: "Very Thin", notes: "Ultra-fast, high TDS, juicy body" },
  { name: "Sibarist FLAT", type: "Paper", thickness: "Very Thin", notes: "For flat-bottom, extremely clean" },
  { name: "Origami (cone fit)", type: "Paper", thickness: "Medium", notes: "V60-style for Origami dripper" },
  { name: "April Paper Filter", type: "Paper", thickness: "Medium-Thin", notes: "Matched to April Brewer geometry" },
  { name: "Kono Filter (02)", type: "Paper", thickness: "Medium", notes: "Low-rib design, used with Kono dripper" },
  { name: "Fellow Stagg Filter", type: "Paper", thickness: "Medium", notes: "Cone paper for Fellow Stagg" },
  { name: "Aeropress Paper (standard)", type: "Paper", thickness: "Very Thin", notes: "Fast, sometimes used in pour-over adapters" },
  { name: "Disk Metal Filter (mesh)", type: "Metal", thickness: "—", notes: "Allows oils through, fuller body, no paper taste" },
  { name: "Cloth / Hemp Filter", type: "Cloth", thickness: "Variable", notes: "Reusable, rich body, some oils pass through" },
  { name: "Stainless Mesh (cone)", type: "Metal", thickness: "Fine mesh", notes: "Durable, rich mouthfeel, requires cleaning" },
];

// ─── CVA ATTRIBUTES ──────────────────────────────────────────────────────────
const CVA_ATTRIBUTES = [
  { key: "fragrance", label: "Fragrance / Aroma", min: 0, max: 8, step: 0.25, description: "Dry fragrance of grounds + wet aroma after pour" },
  { key: "flavor", label: "Flavor", min: 0, max: 8, step: 0.25, description: "Main taste impression across the palate" },
  { key: "acidity", label: "Acidity", min: 0, max: 8, step: 0.25, description: "Brightness, vibrancy, quality of acidity" },
  { key: "body", label: "Body", min: 0, max: 8, step: 0.25, description: "Weight, texture, viscosity in the mouth" },
  { key: "finish", label: "Finish / Aftertaste", min: 0, max: 8, step: 0.25, description: "Length and quality of aftertaste" },
  { key: "sweetness", label: "Sweetness", min: 0, max: 8, step: 0.25, description: "Perceived sweetness and sugar clarity" },
  { key: "balance", label: "Balance", min: 0, max: 8, step: 0.25, description: "Harmony between all attributes" },
  { key: "overall", label: "Overall / Impression", min: 0, max: 8, step: 0.25, description: "Holistic cup quality impression" },
];

// ─── RECIPE LOGIC ────────────────────────────────────────────────────────────
function buildRecipe({ coffeeWeight, waterTDS, dripper, processing, scores, goalText, roastLevel }) {
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const maxScore = CVA_ATTRIBUTES.length * 8;
  const scoreRatio = totalScore / maxScore;

  const baseRatio = 15 + (1 - scoreRatio) * 2;
  const ratio = Math.round(baseRatio * 10) / 10;
  const waterWeight = Math.round(coffeeWeight * ratio);

  const acidScore = scores.acidity || 4;
  const bodyScore = scores.body || 4;
  const grindBias = (bodyScore - acidScore) * 0.5;
  let grindLabel = "Medium";
  if (grindBias > 1) grindLabel = "Medium-Fine";
  else if (grindBias > 2) grindLabel = "Fine";
  else if (grindBias < -1) grindLabel = "Medium-Coarse";
  else if (grindBias < -2) grindLabel = "Coarse";

  let temp = 93;
  if (roastLevel === "Light") temp = 96;
  if (roastLevel === "Medium-Light") temp = 94;
  if (roastLevel === "Medium") temp = 92;
  if (roastLevel === "Medium-Dark") temp = 89;
  if (roastLevel === "Dark") temp = 86;
  if (acidScore > 5) temp = Math.min(temp + 1, 96);
  if (bodyScore > 5) temp = Math.max(temp - 1, 85);

  let targetTDS = "1.30–1.40%";
  if (waterTDS < 50) targetTDS = "1.35–1.45%";
  if (waterTDS > 150) targetTDS = "1.25–1.35%";
  if (scoreRatio > 0.75) targetTDS = "1.40–1.50%";

  const bloomWater = Math.round(coffeeWeight * 2.5);
  const bloomTime = processing?.includes("Natural") || processing?.includes("Anaerobic") ? 50 : 40;

  const remainingWater = waterWeight - bloomWater;
  const pour2 = Math.round(remainingWater * 0.4);
  const pour3 = Math.round(remainingWater * 0.35);
  const pour4 = remainingWater - pour2 - pour3;

  let totalTime = 210;
  if (dripper?.includes("Chemex")) totalTime = 240;
  if (dripper?.includes("Kalita")) totalTime = 230;
  if (dripper?.includes("Tricolate")) totalTime = 270;
  if (dripper?.includes("Kono")) totalTime = 250;
  if (scoreRatio < 0.5) totalTime -= 20;

  let goalNote = "";
  const gl = goalText.toLowerCase();
  if (gl.includes("bright") || gl.includes("acid")) goalNote += "↑ Acidity: use slightly coarser grind, higher temp. ";
  if (gl.includes("sweet")) goalNote += "↑ Sweetness: extend bloom, slow 2nd pour. ";
  if (gl.includes("body") || gl.includes("heavy") || gl.includes("rich")) goalNote += "↑ Body: finer grind, lower pour height, lower temp. ";
  if (gl.includes("clean") || gl.includes("clarity")) goalNote += "↑ Clarity: rinse filter thoroughly, medium-coarse grind. ";
  if (gl.includes("fruit") || gl.includes("juicy")) goalNote += "↑ Fruit: higher temp, faster flow, medium grind. ";
  if (gl.includes("chocolate") || gl.includes("nutty")) goalNote += "↑ Chocolate/Nuts: medium-fine, lower temp slightly. ";
  if (gl.includes("balanced")) goalNote += "↑ Balance: stick to recipe ratios closely. ";

  return { ratio: `1:${ratio}`, waterWeight, grind: grindLabel, temp, bloomWater, bloomTime, pour2, pour3, pour4, totalTime, targetTDS, totalScore: totalScore.toFixed(2), goalNote };
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
const Section = ({ title, children, icon }) => (
  <div style={{ marginBottom: 32, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,178,106,0.18)", borderRadius: 16, padding: "24px 28px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      <h2 style={{ margin: 0, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "#d4b26a", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}>{title}</h2>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, rgba(212,178,106,0.3), transparent)", marginLeft: 8 }} />
    </div>
    {children}
  </div>
);

const Label = ({ children }) => (
  <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#8a7a5a", marginBottom: 6, fontFamily: "sans-serif" }}>{children}</div>
);

const Input = ({ value, onChange, type = "text", min, max, step, style = {} }) => (
  <input
    type={type}
    value={value}
    onChange={e => onChange(type === "number" ? parseFloat(e.target.value) : e.target.value)}
    min={min} max={max} step={step}
    style={{
      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,178,106,0.25)",
      borderRadius: 8, color: "#f0e6cc", padding: "10px 14px", fontSize: 14,
      width: "100%", outline: "none", fontFamily: "sans-serif", boxSizing: "border-box", ...style,
    }}
  />
);

const Select = ({ value, onChange, options, placeholder }) => (
  <select value={value} onChange={e => onChange(e.target.value)}
    style={{
      background: "#1a1610", border: "1px solid rgba(212,178,106,0.25)", borderRadius: 8,
      color: value ? "#f0e6cc" : "#6b5c3a", padding: "10px 14px", fontSize: 14,
      width: "100%", outline: "none", fontFamily: "sans-serif", cursor: "pointer",
    }}>
    {placeholder && <option value="">{placeholder}</option>}
    {options.map(o => (
      <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
    ))}
  </select>
);

const Slider = ({ value, onChange, min, max, step, label, description }) => {
  const pct = ((value - min) / (max - min)) * 100;
  const color = pct > 75 ? "#e8c876" : pct > 50 ? "#d4b26a" : pct > 25 ? "#b8965a" : "#8a7040";
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
        <div>
          <span style={{ fontSize: 13, color: "#e0d0a8", fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.05em" }}>{label}</span>
          <span style={{ fontSize: 10, color: "#6b5c3a", marginLeft: 8 }}>{description}</span>
        </div>
        <span style={{ fontSize: 18, fontWeight: 700, color, fontFamily: "'Cormorant Garamond', serif", minWidth: 36, textAlign: "right" }}>{value}</span>
      </div>
      <div style={{ position: "relative", height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 3 }}>
        <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: `${pct}%`, background: `linear-gradient(to right, #6b5c3a, ${color})`, borderRadius: 3, transition: "width 0.15s ease" }} />
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(parseFloat(e.target.value))}
          style={{ position: "absolute", inset: "-6px 0", opacity: 0, width: "100%", cursor: "pointer" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
        <span style={{ fontSize: 9, color: "#4a3c28" }}>{min}</span>
        <span style={{ fontSize: 9, color: "#4a3c28" }}>{max}</span>
      </div>
    </div>
  );
};

const RecipeLine = ({ time, action, water, cumulative, note }) => (
  <div style={{ display: "grid", gridTemplateColumns: "56px 1fr 60px 70px", gap: 8, alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(212,178,106,0.08)", fontSize: 13 }}>
    <span style={{ color: "#d4b26a", fontFamily: "monospace", fontSize: 12 }}>{time}</span>
    <span style={{ color: "#e0d0a8" }}>{action}{note && <span style={{ color: "#6b5c3a", fontSize: 11, marginLeft: 6 }}>— {note}</span>}</span>
    <span style={{ color: "#c8a85a", textAlign: "right" }}>{water ? `+${water}g` : "—"}</span>
    <span style={{ color: "#8a7040", textAlign: "right", fontSize: 11 }}>{cumulative ? `${cumulative}g total` : ""}</span>
  </div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function PourOverCVA() {
  const [origin, setOrigin] = useState("");
  const [customOrigin, setCustomOrigin] = useState("");
  const [varietal, setVarietal] = useState("");
  const [customVarietal, setCustomVarietal] = useState("");
  const [processing, setProcessing] = useState("");
  const [customProcessing, setCustomProcessing] = useState("");
  const [roastLevel, setRoastLevel] = useState("Light");
  const [roastDate, setRoastDate] = useState("");
  const [lotGrade, setLotGrade] = useState("");
  const [coffeeWeight, setCoffeeWeight] = useState(15);
  const [waterTDS, setWaterTDS] = useState(75);
  const [dripper, setDripper] = useState("");
  const [customDripper, setCustomDripper] = useState("");
  const [filter, setFilter] = useState("");
  const [customFilter, setCustomFilter] = useState("");
  const [scores, setScores] = useState({ fragrance: 4, flavor: 4, acidity: 4, body: 4, finish: 4, sweetness: 4, balance: 4, overall: 4 });
  const setScore = (key, val) => setScores(s => ({ ...s, [key]: val }));
  const [goalText, setGoalText] = useState("");
  const [tab, setTab] = useState("setup");

  const recipe = buildRecipe({ coffeeWeight, waterTDS, dripper: dripper || customDripper, processing: processing || customProcessing, scores, goalText, roastLevel });
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const maxPossible = CVA_ATTRIBUTES.length * 8;
  const scoreGrade = totalScore >= 55 ? "Outstanding" : totalScore >= 45 ? "Excellent" : totalScore >= 35 ? "Very Good" : totalScore >= 25 ? "Good" : "Developing";

  const tabs = [
    { id: "setup", label: "☕ Coffee" },
    { id: "brew", label: "⚗️ Brew" },
    { id: "cva", label: "📋 CVA" },
    { id: "recipe", label: "📜 Recipe" },
  ];

  const originOptions = ORIGINS.flatMap(r => r.countries.map(c => ({ value: c, label: `${c} (${r.region})` })));
  const drippersOpts = DRIPPERS.map(d => ({ value: d.name, label: d.name }));
  const filtersOpts = FILTERS.map(f => ({ value: f.name, label: `${f.name} [${f.type}]` }));
  const selectedDripper = DRIPPERS.find(d => d.name === dripper);
  const selectedFilter = FILTERS.find(f => f.name === filter);
  const selectedProcessing = PROCESSING.find(p => p.method === processing);

  return (
    <div style={{ minHeight: "100vh", background: "#0e0c08", color: "#f0e6cc", fontFamily: "'Cormorant Garamond', Georgia, serif", backgroundImage: "radial-gradient(ellipse at 20% 0%, rgba(90,65,20,0.25) 0%, transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(50,35,10,0.3) 0%, transparent 60%)" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet" />

      <div style={{ padding: "32px 32px 0", maxWidth: 820, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#8a7040", textTransform: "uppercase", marginBottom: 8 }}>CVA Pour Over Studio</div>
          <h1 style={{ margin: 0, fontSize: "clamp(32px, 6vw, 52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, background: "linear-gradient(135deg, #e8d08a 0%, #c8a848 40%, #e0c878 70%, #d4b260 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Pour Over Brewing<br />Recipe System
          </h1>
          <div style={{ fontSize: 13, color: "#6b5c3a", marginTop: 10, fontStyle: "italic" }}>Precision extraction · CVA-informed · Origin-aware</div>
          <div style={{ width: 60, height: 1, background: "linear-gradient(to right, transparent, #d4b26a, transparent)", margin: "16px auto 0" }} />
        </div>

        <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "rgba(255,255,255,0.03)", padding: 4, borderRadius: 12, border: "1px solid rgba(212,178,106,0.12)" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ flex: 1, padding: "10px 8px", border: "none", borderRadius: 8, cursor: "pointer", background: tab === t.id ? "linear-gradient(135deg, rgba(212,178,106,0.25), rgba(160,120,50,0.15))" : "transparent", color: tab === t.id ? "#e8d08a" : "#6b5c3a", fontSize: 12, letterSpacing: "0.08em", fontFamily: "sans-serif", borderBottom: tab === t.id ? "1px solid rgba(212,178,106,0.4)" : "1px solid transparent", transition: "all 0.2s" }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 32px 64px" }}>

        {tab === "setup" && (
          <>
            <Section title="Coffee Identity" icon="🌿">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <Label>Origin / Region</Label>
                  <Select value={origin} onChange={setOrigin} options={originOptions} placeholder="Select origin…" />
                  {origin === "" && (
                    <div style={{ marginTop: 8 }}>
                      <Input value={customOrigin} onChange={setCustomOrigin} style={{ fontSize: 12 }} />
                      <div style={{ fontSize: 10, color: "#4a3c28", marginTop: 4 }}>Or type custom origin above</div>
                    </div>
                  )}
                </div>
                <div>
                  <Label>Varietal</Label>
                  <Select value={varietal} onChange={setVarietal} options={VARIETALS} placeholder="Select varietal…" />
                  {varietal === "" && <Input value={customVarietal} onChange={setCustomVarietal} style={{ marginTop: 8, fontSize: 12 }} />}
                </div>
                <div>
                  <Label>Processing Method</Label>
                  <Select value={processing} onChange={setProcessing} options={PROCESSING.map(p => ({ value: p.method, label: p.method }))} placeholder="Select processing…" />
                  {selectedProcessing && <div style={{ fontSize: 11, color: "#8a7040", marginTop: 6, fontStyle: "italic" }}>{selectedProcessing.detail}</div>}
                  {!processing && <Input value={customProcessing} onChange={setCustomProcessing} style={{ marginTop: 8, fontSize: 12 }} />}
                </div>
                <div>
                  <Label>Roast Level</Label>
                  <Select value={roastLevel} onChange={setRoastLevel} options={["Light", "Medium-Light", "Medium", "Medium-Dark", "Dark"]} />
                </div>
                <div>
                  <Label>Roast Date</Label>
                  <Input type="text" value={roastDate} onChange={setRoastDate} style={{ fontSize: 13 }} />
                  <div style={{ fontSize: 10, color: "#4a3c28", marginTop: 4 }}>e.g. 2025-05-10 · Best 7–21 days off-roast</div>
                </div>
                <div>
                  <Label>Lot / Grade / Notes</Label>
                  <Input value={lotGrade} onChange={setLotGrade} style={{ fontSize: 13 }} />
                </div>
              </div>
            </Section>
            <Section title="Cup Goal" icon="🎯">
              <Label>Describe Your Target Cup in Detail</Label>
              <textarea value={goalText} onChange={e => setGoalText(e.target.value)}
                placeholder="e.g. Bright juicy acidity with peach and jasmine notes, medium body, silky mouthfeel, long sweet finish…"
                style={{ width: "100%", minHeight: 100, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,178,106,0.25)", borderRadius: 8, color: "#f0e6cc", padding: "12px 14px", fontSize: 13, resize: "vertical", outline: "none", fontFamily: "serif", boxSizing: "border-box", lineHeight: 1.6 }} />
              {recipe.goalNote && (
                <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(212,178,106,0.08)", borderRadius: 8, borderLeft: "3px solid #d4b26a", fontSize: 12, color: "#c8a85a", lineHeight: 1.7 }}>
                  <strong>Brew Adjustments:</strong> {recipe.goalNote}
                </div>
              )}
            </Section>
          </>
        )}

        {tab === "brew" && (
          <>
            <Section title="Brew Parameters" icon="⚗️">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div>
                  <Label>Coffee Dose (g)</Label>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <input type="range" min={8} max={30} step={0.5} value={coffeeWeight} onChange={e => setCoffeeWeight(parseFloat(e.target.value))} style={{ flex: 1 }} />
                    <Input type="number" value={coffeeWeight} onChange={setCoffeeWeight} min={8} max={30} step={0.5} style={{ width: 80 }} />
                  </div>
                  <div style={{ fontSize: 10, color: "#6b5c3a", marginTop: 4 }}>→ Water: {recipe.waterWeight}g at {recipe.ratio}</div>
                </div>
                <div>
                  <Label>Water TDS (ppm)</Label>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <input type="range" min={20} max={300} step={5} value={waterTDS} onChange={e => setWaterTDS(parseInt(e.target.value))} style={{ flex: 1 }} />
                    <Input type="number" value={waterTDS} onChange={setWaterTDS} min={20} max={300} style={{ width: 80 }} />
                  </div>
                  <div style={{ fontSize: 10, color: "#6b5c3a", marginTop: 4 }}>
                    {waterTDS < 50 ? "⚠️ Very soft — boost extraction" : waterTDS < 80 ? "✓ Ideal range (60–80ppm)" : waterTDS < 150 ? "✓ Good range" : "⚠️ Hard water — risk of flat flavors"}
                  </div>
                </div>
              </div>
            </Section>
            <Section title="Dripper Selection" icon="🫗">
              <Label>Dripper</Label>
              <Select value={dripper} onChange={setDripper} options={drippersOpts} placeholder="Select dripper…" />
              {selectedDripper && (
                <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  {[["Material", selectedDripper.material], ["Flow Rate", selectedDripper.flow], ["Angle / Bed", selectedDripper.angle]].map(([k, v]) => (
                    <div key={k} style={{ background: "rgba(212,178,106,0.06)", borderRadius: 8, padding: "10px 12px" }}>
                      <div style={{ fontSize: 10, color: "#6b5c3a", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
                      <div style={{ fontSize: 13, color: "#e0d0a8", marginTop: 4 }}>{v}</div>
                    </div>
                  ))}
                  <div style={{ gridColumn: "1/-1", fontSize: 11, color: "#8a7040", fontStyle: "italic", padding: "8px 12px", background: "rgba(212,178,106,0.04)", borderRadius: 8 }}>{selectedDripper.notes}</div>
                </div>
              )}
              {!dripper && <div style={{ marginTop: 8 }}><Label>Custom Dripper</Label><Input value={customDripper} onChange={setCustomDripper} /></div>}
            </Section>
            <Section title="Filter Selection" icon="🗒️">
              <Label>Paper / Metal / Cloth Filter</Label>
              <Select value={filter} onChange={setFilter} options={filtersOpts} placeholder="Select filter…" />
              {selectedFilter && (
                <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[["Type", selectedFilter.type], ["Thickness", selectedFilter.thickness]].map(([k, v]) => (
                    <div key={k} style={{ background: "rgba(212,178,106,0.06)", borderRadius: 8, padding: "10px 12px" }}>
                      <div style={{ fontSize: 10, color: "#6b5c3a", textTransform: "uppercase" }}>{k}</div>
                      <div style={{ fontSize: 13, color: "#e0d0a8", marginTop: 4 }}>{v}</div>
                    </div>
                  ))}
                  <div style={{ gridColumn: "1/-1", fontSize: 11, color: "#8a7040", fontStyle: "italic", padding: "8px 12px", background: "rgba(212,178,106,0.04)", borderRadius: 8 }}>{selectedFilter.notes}</div>
                </div>
              )}
              {!filter && <div style={{ marginTop: 8 }}><Label>Custom Filter</Label><Input value={customFilter} onChange={setCustomFilter} /></div>}
            </Section>
          </>
        )}

        {tab === "cva" && (
          <Section title="CVA Tasting Scorecard" icon="📋">
            <div style={{ marginBottom: 20, padding: "12px 16px", background: "rgba(212,178,106,0.06)", borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: "#6b5c3a", textTransform: "uppercase", letterSpacing: "0.12em" }}>Total CVA Score</div>
                <div style={{ fontSize: 36, fontWeight: 700, color: "#e8d08a", lineHeight: 1 }}>{totalScore.toFixed(2)}</div>
                <div style={{ fontSize: 11, color: "#8a7040" }}>out of {maxPossible} · {scoreGrade}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "#6b5c3a", textTransform: "uppercase", letterSpacing: "0.1em" }}>Target Brew TDS</div>
                <div style={{ fontSize: 20, color: "#d4b26a", fontWeight: 600 }}>{recipe.targetTDS}</div>
                <div style={{ fontSize: 11, color: "#6b5c3a", marginTop: 4 }}>Ratio {recipe.ratio}</div>
              </div>
            </div>
            {CVA_ATTRIBUTES.map(attr => (
              <Slider key={attr.key} value={scores[attr.key]} onChange={v => setScore(attr.key, v)} min={attr.min} max={attr.max} step={attr.step} label={attr.label} description={attr.description} />
            ))}
            <div style={{ marginTop: 16, padding: "14px 16px", background: "rgba(212,178,106,0.05)", borderRadius: 10, fontSize: 12, color: "#8a7040", lineHeight: 1.8 }}>
              <strong style={{ color: "#c8a85a" }}>Score→Recipe Logic:</strong><br />
              Higher acidity scores → coarser grind, higher water temp<br />
              Higher body scores → finer grind, lower pour height, lower temp<br />
              Higher sweetness → extended bloom time, gentler first pour<br />
              Lower overall score → increase extraction (finer grind / higher temp)
            </div>
          </Section>
        )}

        {tab === "recipe" && (
          <>
            <div style={{ background: "linear-gradient(135deg, rgba(90,65,20,0.3), rgba(40,28,8,0.5))", border: "1px solid rgba(212,178,106,0.3)", borderRadius: 16, padding: "24px 28px", marginBottom: 24 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8a7040", marginBottom: 16 }}>Generated Recipe · {new Date().toLocaleDateString()}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 20 }}>
                {[["Coffee", `${coffeeWeight}g`], ["Water", `${recipe.waterWeight}g`], ["Ratio", recipe.ratio], ["Grind", recipe.grind], ["Temp", `${recipe.temp}°C / ${Math.round(recipe.temp * 9 / 5 + 32)}°F`], ["Target TDS", recipe.targetTDS]].map(([k, v]) => (
                  <div key={k}>
                    <div style={{ fontSize: 10, color: "#6b5c3a", textTransform: "uppercase", letterSpacing: "0.12em" }}>{k}</div>
                    <div style={{ fontSize: 18, color: "#e8d08a", fontWeight: 600, marginTop: 2 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, fontSize: 12 }}>
                {(origin || customOrigin) && <div style={{ color: "#8a7040" }}>Origin: <span style={{ color: "#c8a85a" }}>{origin || customOrigin}</span></div>}
                {(processing || customProcessing) && <div style={{ color: "#8a7040" }}>Process: <span style={{ color: "#c8a85a" }}>{processing || customProcessing}</span></div>}
                {(dripper || customDripper) && <div style={{ color: "#8a7040" }}>Dripper: <span style={{ color: "#c8a85a" }}>{dripper || customDripper}</span></div>}
                {(filter || customFilter) && <div style={{ color: "#8a7040" }}>Filter: <span style={{ color: "#c8a85a" }}>{filter || customFilter}</span></div>}
                <div style={{ color: "#8a7040" }}>Water TDS: <span style={{ color: "#c8a85a" }}>{waterTDS}ppm</span></div>
                <div style={{ color: "#8a7040" }}>CVA Score: <span style={{ color: "#c8a85a" }}>{totalScore.toFixed(2)} / {maxPossible}</span></div>
              </div>
            </div>

            {recipe.goalNote && (
              <div style={{ marginBottom: 20, padding: "12px 16px", background: "rgba(212,178,106,0.07)", borderRadius: 10, borderLeft: "3px solid #d4b26a", fontSize: 12, color: "#c8a85a", lineHeight: 1.8 }}>
                <strong>Goal-Based Adjustments:</strong> {recipe.goalNote}
              </div>
            )}

            <Section title="Step-by-Step Brew Guide" icon="📜">
              <div style={{ marginBottom: 8 }}>
                <div style={{ display: "grid", gridTemplateColumns: "56px 1fr 60px 70px", gap: 8, paddingBottom: 8, borderBottom: "1px solid rgba(212,178,106,0.2)", marginBottom: 4 }}>
                  {["Time", "Action", "Water", "Cumul."].map(h => <div key={h} style={{ fontSize: 10, color: "#6b5c3a", textTransform: "uppercase", letterSpacing: "0.1em" }}>{h}</div>)}
                </div>
                <RecipeLine time="0:00" action="Rinse filter & preheat dripper" water={null} cumulative={null} />
                <RecipeLine time="0:00" action="Add coffee, tare scale" water={null} note={`Grind: ${recipe.grind}`} />
                <RecipeLine time="0:30" action={`Bloom pour at ${recipe.temp}°C`} water={recipe.bloomWater} cumulative={recipe.bloomWater} note="Low center pour, saturate all grounds" />
                <RecipeLine time={`0:${recipe.bloomTime}`} action="Wait — bloom complete" water={null} note="Watch crust rise & settle" />
                <RecipeLine time="1:00" action="2nd Pour — gentle spiral" water={recipe.pour2} cumulative={recipe.bloomWater + recipe.pour2} note="Maintain crust integrity" />
                <RecipeLine time="1:40" action="3rd Pour — steady center" water={recipe.pour3} cumulative={recipe.bloomWater + recipe.pour2 + recipe.pour3} note="Keep water level even" />
                <RecipeLine time="2:10" action="Final Pour" water={recipe.pour4} cumulative={recipe.waterWeight} note="Stop at target weight" />
                <RecipeLine time={`~${Math.floor(recipe.totalTime / 60)}:${String(recipe.totalTime % 60).padStart(2, "0")}`} action="Drawdown complete — serve" water={null} note="Adjust next brew if needed" />
              </div>
              <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[["Bloom Ratio", `${(recipe.bloomWater / coffeeWeight).toFixed(1)}× coffee weight`], ["Bloom Time", `${recipe.bloomTime}s`], ["Expected Total Time", `${Math.floor(recipe.totalTime / 60)}m ${recipe.totalTime % 60}s`], ["Temperature", `${recipe.temp}°C · ${Math.round(recipe.temp * 9 / 5 + 32)}°F`]].map(([k, v]) => (
                  <div key={k} style={{ background: "rgba(212,178,106,0.05)", borderRadius: 8, padding: "12px 14px" }}>
                    <div style={{ fontSize: 10, color: "#6b5c3a", textTransform: "uppercase", letterSpacing: "0.1em" }}>{k}</div>
                    <div style={{ fontSize: 15, color: "#e0d0a8", marginTop: 4 }}>{v}</div>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Mentor's Tasting Notes & Adjustments" icon="🎓">
              <div style={{ fontSize: 13, color: "#c8a85a", lineHeight: 1.9 }}>
                {scores.acidity > 5.5 && <p>🍋 <strong>High acidity target</strong> — ensure your water is soft (60–80ppm), grind slightly coarser, and pour from lower height to avoid over-agitation.</p>}
                {scores.body > 5.5 && <p>🫐 <strong>Heavy body target</strong> — lower your temperature by 1–2°C from default, grind finer, and consider a slower final pour. Cloth or metal filters will add tactile weight.</p>}
                {scores.sweetness > 5.5 && <p>🍯 <strong>Sweetness priority</strong> — extend bloom to 50–55s, use soft water, and aim for medium extraction. Washed coffees with medium roast tend to yield clearest sweetness.</p>}
                {scores.finish > 5.5 && <p>🌺 <strong>Long finish goal</strong> — avoid bitter over-extraction. Keep TDS at the lower end of your target range and use fresh beans 10–20 days off-roast.</p>}
                {scores.balance > 5.5 && <p>⚖️ <strong>Balance is the prize</strong> — stick precisely to your recipe. Even 1g deviation in water, or 2°C in temp, can shift balance. Measure and repeat.</p>}
                {totalScore < 30 && <p>🔧 <strong>Developing profile</strong> — your target scores are conservative. Focus on extraction evenness: consistent spiral pours, flat bed after drawdown. Build from fundamentals.</p>}
                {totalScore > 50 && <p>🏆 <strong>Competition-level target</strong> — at this score range, every variable counts. Use RO water remineralized to 60ppm, calibrate grinder weekly, and control room humidity.</p>}
                <p style={{ color: "#6b5c3a", fontSize: 12, fontStyle: "italic", marginTop: 12 }}>
                  "The recipe is a map, not the territory. Your palate is the compass — adjust one variable at a time and taste the difference deliberately."
                </p>
              </div>
            </Section>
          </>
        )}
      </div>
    </div>
  );
}
