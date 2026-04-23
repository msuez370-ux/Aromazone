const pptxgen = require("/home/claude/.npm-global/lib/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.title = 'Stratégie Digitale Aroma Zone x Gen Z';

// Color palette: botanical clean + Gen Z bold
const C = {
  dark: "1A1A2E",       // deep dark navy
  primary: "16213E",    // dark blue
  accent1: "A8D5A2",    // soft green (natural/botanical)
  accent2: "E8F5E9",    // very light green
  accent3: "4CAF50",    // vibrant green
  hot: "FF6B6B",        // energetic red-orange
  gold: "FFD93D",       // Gen Z yellow
  white: "FFFFFF",
  offwhite: "F8FAF8",
  gray: "6B7280",
  lightgray: "E5E7EB",
  text: "1A1A2E",
  cardBg: "FFFFFF",
};

// Helper: shadow object factory
const makeShadow = () => ({ type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.10 });

// ─────────────────────────────────────────────────────────────
// SLIDE 1 – TITLE
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  // Big green accent shape left side
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.35, h: 5.625, fill: { color: C.accent3 }, line: { color: C.accent3 } });

  // Dot grid top right (decorative)
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      sl.addShape(pres.shapes.OVAL, {
        x: 7.5 + c * 0.38, y: 0.3 + r * 0.38, w: 0.12, h: 0.12,
        fill: { color: "A8D5A2", transparency: 40 }, line: { color: "A8D5A2", transparency: 40 }
      });
    }
  }

  // AZ badge
  sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 0.45, w: 2.2, h: 0.6, rectRadius: 0.08, fill: { color: C.accent3 }, line: { color: C.accent3 } });
  sl.addText("🌿 AROMA ZONE", { x: 0.7, y: 0.45, w: 2.2, h: 0.6, fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });

  // Main title
  sl.addText("STRATÉGIE", { x: 0.7, y: 1.25, w: 8.5, h: 0.9, fontSize: 52, bold: true, color: C.white, charSpacing: 4, margin: 0 });
  sl.addText("DIGITALE", { x: 0.7, y: 2.05, w: 8.5, h: 0.9, fontSize: 52, bold: true, color: C.accent1, charSpacing: 4, margin: 0 });
  sl.addText("× GÉNÉRATION Z", { x: 0.7, y: 2.85, w: 8.5, h: 0.75, fontSize: 32, bold: false, color: C.white, charSpacing: 2, margin: 0 });

  // Subtitle line
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 3.7, w: 4.0, h: 0.04, fill: { color: C.accent3 }, line: { color: C.accent3 } });
  sl.addText("Positionner Aroma Zone comme leader naturel\nauprès de la Gen Z", {
    x: 0.7, y: 3.85, w: 7.5, h: 0.8, fontSize: 14, color: "B0BEC5", italic: true, margin: 0
  });

  // Bottom tag
  sl.addText("2024 — STRATÉGIE DIGITALE", { x: 0.7, y: 5.1, w: 5, h: 0.35, fontSize: 10, color: "546E7A", margin: 0 });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 2 – CONTEXTE
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };

  // Top accent bar
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.accent3 }, line: { color: C.accent3 } });

  sl.addText("CONTEXTE", { x: 0.5, y: 0.3, w: 4, h: 0.5, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });
  sl.addText("Le marché & l'opportunité", { x: 0.5, y: 0.7, w: 9, h: 0.7, fontSize: 30, bold: true, color: C.text, margin: 0 });

  const cards = [
    { icon: "🌱", title: "Marché en forte croissance", body: "La cosmétique naturelle explose. Les consommateurs cherchent des produits clean, transparents et efficaces.", color: C.accent3 },
    { icon: "📱", title: "Génération Z ultra connectée", body: "Les 18–25 ans passent en moyenne 7h/jour sur leurs écrans. TikTok et Instagram dictent les tendances beauté.", color: "2196F3" },
    { icon: "⚡", title: "Concurrence forte", body: "The Ordinary, Typology, Inkey List… Des marques disruptives qui ont su capter l'attention de la Gen Z.", color: C.hot },
  ];

  cards.forEach((card, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.7, w: 2.9, h: 3.4, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.7, w: 2.9, h: 0.06, fill: { color: card.color }, line: { color: card.color } });
    sl.addText(card.icon, { x, y: 1.85, w: 2.9, h: 0.7, fontSize: 32, align: "center", margin: 0 });
    sl.addText(card.title, { x: x + 0.15, y: 2.65, w: 2.6, h: 0.7, fontSize: 13, bold: true, color: C.text, align: "center", margin: 0 });
    sl.addText(card.body, { x: x + 0.15, y: 3.45, w: 2.6, h: 1.5, fontSize: 11, color: C.gray, align: "center", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 3 – PROBLÉMATIQUE
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  // Decorative large question mark shape
  sl.addShape(pres.shapes.OVAL, { x: 6.5, y: 0.3, w: 3.8, h: 3.8, fill: { color: "16213E" }, line: { color: "1E3A5F", width: 2 } });
  sl.addText("?", { x: 6.5, y: 0.3, w: 3.8, h: 3.8, fontSize: 180, bold: true, color: "1E3A5F", align: "center", valign: "middle", margin: 0 });

  sl.addText("PROBLÉMATIQUE", { x: 0.6, y: 0.5, w: 5.5, h: 0.45, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });

  sl.addText("Comment transformer\nAroma Zone en marque", {
    x: 0.6, y: 1.1, w: 6.2, h: 1.6, fontSize: 34, bold: true, color: C.white, margin: 0
  });
  sl.addText("désirable & virale", {
    x: 0.6, y: 2.5, w: 6.2, h: 0.9, fontSize: 38, bold: true, color: C.gold, margin: 0
  });
  sl.addText("pour la Génération Z ?", {
    x: 0.6, y: 3.25, w: 6.2, h: 0.7, fontSize: 28, color: C.white, margin: 0
  });

  // tags
  const tags = ["Authenticité", "Viralité", "Performance", "Désirabilité"];
  tags.forEach((tag, i) => {
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6 + i * 2.2, y: 4.3, w: 2.0, h: 0.55, rectRadius: 0.08, fill: { color: "1E3A5F" }, line: { color: C.accent3 } });
    sl.addText(tag, { x: 0.6 + i * 2.2, y: 4.3, w: 2.0, h: 0.55, fontSize: 11, color: C.accent1, align: "center", valign: "middle", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 4 – OBJECTIFS
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.accent3 }, line: { color: C.accent3 } });

  sl.addText("OBJECTIFS", { x: 0.5, y: 0.3, w: 4, h: 0.4, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });
  sl.addText("Nos 3 ambitions clés", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.text, margin: 0 });

  const objs = [
    { num: "01", label: "Notoriété", desc: "Augmenter la visibilité d'Aroma Zone auprès des 18–25 ans sur les plateformes sociales clés.", icon: "📢", color: "2196F3" },
    { num: "02", label: "Ventes", desc: "Générer des conversions directes via le contenu organique et les campagnes payantes ciblées Gen Z.", icon: "💰", color: C.accent3 },
    { num: "03", label: "Leadership digital", desc: "Devenir LA référence beauté naturelle de la Gen Z — la marque qu'on recommande, qu'on filme, qu'on revendique.", icon: "🏆", color: C.hot },
  ];

  objs.forEach((obj, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 3.7, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 0.06, h: 3.7, fill: { color: obj.color }, line: { color: obj.color } });
    sl.addText(obj.num, { x: x + 0.15, y: 1.75, w: 1.2, h: 0.65, fontSize: 36, bold: true, color: obj.color, margin: 0 });
    sl.addText(obj.icon, { x: x + 1.5, y: 1.75, w: 1.2, h: 0.65, fontSize: 28, align: "right", margin: 0 });
    sl.addText(obj.label, { x: x + 0.15, y: 2.5, w: 2.6, h: 0.5, fontSize: 16, bold: true, color: C.text, margin: 0 });
    sl.addText(obj.desc, { x: x + 0.15, y: 3.1, w: 2.6, h: 2.0, fontSize: 11, color: C.gray, margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 5 – PERSONA 1
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 4.5, h: 5.625, fill: { color: "0F3460" }, line: { color: "0F3460" } });
  sl.addText("PERSONA 01", { x: 0.4, y: 0.4, w: 3.5, h: 0.4, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });

  // Avatar circle
  sl.addShape(pres.shapes.OVAL, { x: 1.2, y: 0.9, w: 2.0, h: 2.0, fill: { color: C.accent3 }, line: { color: C.accent3 } });
  sl.addText("👩", { x: 1.2, y: 0.9, w: 2.0, h: 2.0, fontSize: 64, align: "center", valign: "middle", margin: 0 });

  sl.addText("LÉA", { x: 0.4, y: 3.05, w: 3.5, h: 0.65, fontSize: 38, bold: true, color: C.white, margin: 0 });
  sl.addText("20 ans — Étudiante en marketing", { x: 0.4, y: 3.65, w: 3.5, h: 0.45, fontSize: 12, color: C.accent1, margin: 0 });

  const tags = ["TikTok addict", "Skincare lover", "Budget conscient"];
  tags.forEach((t, i) => {
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.4, y: 4.25 + i * 0.0, w: 3.2, h: 0, rectRadius: 0.05, fill: { color: "1A3A5C" }, line: { color: "1A3A5C" } });
  });
  sl.addText(tags.join("  ·  "), { x: 0.4, y: 4.2, w: 3.6, h: 0.55, fontSize: 10, color: C.accent1, margin: 0 });

  // Right panel
  sl.addText("Ses motivations", { x: 5.0, y: 0.4, w: 4.5, h: 0.45, fontSize: 20, bold: true, color: C.white, margin: 0 });
  const motifs = [
    { emoji: "✨", text: "Trouver la routine parfaite pour un glow up visible en 7 jours" },
    { emoji: "🎥", text: "Créer du contenu skincare authentique pour ses followers TikTok" },
    { emoji: "💸", text: "Des produits efficaces à petit prix — qualité sans compromis" },
    { emoji: "🌿", text: "Des formules clean, sans ingrédients douteux, vegan de préférence" },
  ];
  motifs.forEach((m, i) => {
    sl.addText(m.emoji, { x: 5.0, y: 1.0 + i * 1.0, w: 0.5, h: 0.85, fontSize: 22, align: "center", valign: "middle", margin: 0 });
    sl.addText(m.text, { x: 5.55, y: 1.0 + i * 1.0, w: 4.0, h: 0.85, fontSize: 12, color: "B0BEC5", valign: "middle", margin: 0 });
  });

  sl.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 5.05, w: 4.5, h: 0.4, fill: { color: C.accent3 }, line: { color: C.accent3 } });
  sl.addText("« Je veux voir les résultats, pas juste en entendre parler »", {
    x: 5.0, y: 5.05, w: 4.5, h: 0.4, fontSize: 10, italic: true, color: C.dark, align: "center", valign: "middle", margin: 0
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 6 – PERSONA 2
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addShape(pres.shapes.RECTANGLE, { x: 5.5, y: 0, w: 4.5, h: 5.625, fill: { color: "0F3460" }, line: { color: "0F3460" } });

  // Left: content
  sl.addText("PERSONA 02", { x: 0.4, y: 0.4, w: 4.5, h: 0.4, fontSize: 11, bold: true, color: C.hot, charSpacing: 3, margin: 0 });
  sl.addText("NOAH", { x: 0.4, y: 0.9, w: 4.5, h: 0.9, fontSize: 52, bold: true, color: C.white, margin: 0 });
  sl.addText("24 ans — Alternant / Sportif", { x: 0.4, y: 1.75, w: 4.5, h: 0.45, fontSize: 13, color: C.accent1, margin: 0 });

  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 2.35, w: 4.6, h: 0.04, fill: { color: C.hot }, line: { color: C.hot } });

  const attrs = [
    ["Plateformes", "YouTube, Instagram Reels"],
    ["Valeurs", "Discipline, performance, résultats"],
    ["Intérêts", "Fitness, nutrition, récupération"],
    ["Attentes", "Produits naturels prouvés"],
  ];
  attrs.forEach(([k, v], i) => {
    sl.addText(k.toUpperCase(), { x: 0.4, y: 2.55 + i * 0.72, w: 1.8, h: 0.35, fontSize: 9, bold: true, color: C.hot, charSpacing: 1, margin: 0 });
    sl.addText(v, { x: 0.4, y: 2.85 + i * 0.72, w: 4.6, h: 0.35, fontSize: 12, color: C.accent1, margin: 0 });
  });

  // Right: avatar
  sl.addShape(pres.shapes.OVAL, { x: 6.6, y: 0.7, w: 2.2, h: 2.2, fill: { color: C.hot }, line: { color: C.hot } });
  sl.addText("💪", { x: 6.6, y: 0.7, w: 2.2, h: 2.2, fontSize: 72, align: "center", valign: "middle", margin: 0 });

  sl.addText("Ses attentes", { x: 5.7, y: 3.1, w: 4.0, h: 0.5, fontSize: 18, bold: true, color: C.white, margin: 0 });
  const atts = ["Des résultats mesurables", "Des ingrédients naturels lisibles", "Un brand qui lui ressemble"];
  atts.forEach((a, i) => {
    sl.addShape(pres.shapes.RECTANGLE, { x: 5.7, y: 3.7 + i * 0.5, w: 0.06, h: 0.35, fill: { color: C.hot }, line: { color: C.hot } });
    sl.addText(a, { x: 5.9, y: 3.7 + i * 0.5, w: 3.8, h: 0.35, fontSize: 11.5, color: "B0BEC5", valign: "middle", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 7 – INSIGHT GEN Z
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.gold }, line: { color: C.gold } });

  sl.addText("INSIGHT GEN Z", { x: 0.5, y: 0.3, w: 5, h: 0.4, fontSize: 11, bold: true, color: "B8860B", charSpacing: 3, margin: 0 });
  sl.addText("Ce que la Gen Z attend vraiment", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.text, margin: 0 });

  const insights = [
    { emoji: "🎯", pct: "78%", label: "Authenticité", desc: "Ils rejettent la pub classique. Ils veulent voir de vraies personnes avec de vrais résultats.", color: C.accent3 },
    { emoji: "📊", pct: "91%", label: "Résultats visibles", desc: "Before/after, routines filmées, comparaisons honnêtes. La preuve prime sur le discours.", color: "2196F3" },
    { emoji: "⚡", pct: "65%", label: "Contenu rapide", desc: "Moins de 60 secondes. L'attention se gagne vite, se perd encore plus vite. Chaque seconde compte.", color: C.hot },
  ];

  insights.forEach((ins, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 3.8, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });

    // Top colored section
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 1.3, fill: { color: ins.color }, line: { color: ins.color } });
    sl.addText(ins.emoji, { x, y: 1.55, w: 2.9, h: 0.7, fontSize: 32, align: "center", valign: "middle", margin: 0 });
    sl.addText(ins.pct, { x, y: 2.15, w: 2.9, h: 0.65, fontSize: 28, bold: true, color: C.white, align: "center", margin: 0 });

    sl.addText(ins.label, { x: x + 0.15, y: 2.95, w: 2.6, h: 0.5, fontSize: 15, bold: true, color: C.text, align: "center", margin: 0 });
    sl.addText(ins.desc, { x: x + 0.15, y: 3.55, w: 2.6, h: 1.65, fontSize: 11, color: C.gray, align: "center", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 8 – POSITIONNEMENT
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  // Background shapes
  sl.addShape(pres.shapes.OVAL, { x: -1, y: -1, w: 5, h: 5, fill: { color: "0D2137", transparency: 0 }, line: { color: "0D2137" } });
  sl.addShape(pres.shapes.OVAL, { x: 7, y: 2, w: 4, h: 4, fill: { color: "0D2137", transparency: 0 }, line: { color: "0D2137" } });

  sl.addText("POSITIONNEMENT", { x: 1, y: 0.4, w: 8, h: 0.45, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, align: "center", margin: 0 });

  sl.addText("Aroma Zone =", { x: 1, y: 1.0, w: 8, h: 0.75, fontSize: 34, bold: false, color: C.white, align: "center", margin: 0 });

  const pillars = [
    { word: "CLEAN", color: C.accent3, desc: "Formules transparentes,\ningréd. naturels traçables" },
    { word: "PERF.", color: "2196F3", desc: "Résultats prouvés,\nefficacité visible" },
    { word: "ÆSTHéTIQUE", color: C.hot, desc: "Design désirable,\ncontenu shareable" },
  ];

  pillars.forEach((p, i) => {
    const x = 0.5 + i * 3.15;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 2.95, h: 2.8, fill: { color: "12244A" }, line: { color: p.color, width: 2 }, shadow: makeShadow() });
    sl.addText(p.word, { x, y: 2.05, w: 2.95, h: 0.85, fontSize: 20, bold: true, color: p.color, align: "center", valign: "middle", margin: 0 });
    sl.addShape(pres.shapes.RECTANGLE, { x: x + 0.5, y: 2.9, w: 1.95, h: 0.04, fill: { color: p.color }, line: { color: p.color } });
    sl.addText(p.desc, { x: x + 0.1, y: 3.05, w: 2.75, h: 1.5, fontSize: 11.5, color: "90A4AE", align: "center", margin: 0 });
  });

  sl.addText("La marque de transformation naturelle — observable, filmable, partageable.", {
    x: 0.5, y: 4.95, w: 9, h: 0.45, fontSize: 13, italic: true, color: C.gold, align: "center", margin: 0
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 9 – FUNNEL MARKETING
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: C.accent3 }, line: { color: C.accent3 } });

  sl.addText("FUNNEL MARKETING", { x: 0.5, y: 0.3, w: 5, h: 0.4, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });
  sl.addText("Le parcours client Gen Z", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.text, margin: 0 });

  const stages = [
    { step: "01", label: "ATTIRER", desc: "Contenu viral, TikTok, Reels, YouTube Shorts — capter l'attention en < 3 secondes", color: "2196F3", w: 9.0, emoji: "👁️" },
    { step: "02", label: "CONVERTIR", desc: "Landing pages optimisées, offres packs, UGC, témoignages authentiques", color: C.accent3, w: 7.5, emoji: "💡" },
    { step: "03", label: "CONCLURE", desc: "CTA clairs, paiement simplifié, réassurance — frictionless checkout", color: C.gold, w: 6.0, emoji: "🛒" },
    { step: "04", label: "FIDÉLISER", desc: "Programme ambassadeur, CRM, email automation, communauté UGC", color: C.hot, w: 4.5, emoji: "🌟" },
  ];

  stages.forEach((s, i) => {
    const y = 1.5 + i * 0.9;
    sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y, w: s.w, h: 0.7, fill: { color: s.color }, line: { color: s.color }, shadow: makeShadow() });
    sl.addText(`${s.step}  ${s.label}`, { x: 0.55, y, w: 2.5, h: 0.7, fontSize: 14, bold: true, color: C.white, valign: "middle", margin: 0 });
    sl.addText(s.emoji + "  " + s.desc, { x: 2.9, y, w: s.w - 2.6, h: 0.7, fontSize: 10.5, color: C.white, valign: "middle", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 10 – STRATÉGIE GLOBALE
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addText("STRATÉGIE GLOBALE", { x: 0.5, y: 0.35, w: 9, h: 0.45, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, align: "center", margin: 0 });
  sl.addText("Inbound + Outbound = Impact maximal", { x: 0.5, y: 0.78, w: 9, h: 0.65, fontSize: 28, bold: true, color: C.white, align: "center", margin: 0 });

  // Two halves
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.6, w: 4.3, h: 3.6, fill: { color: "0F3460" }, line: { color: C.accent3, width: 2 }, shadow: makeShadow() });
  sl.addText("🧲  INBOUND", { x: 0.55, y: 1.7, w: 4.0, h: 0.55, fontSize: 16, bold: true, color: C.accent3, margin: 0 });
  sl.addText("Attirer naturellement\nla cible vers la marque", { x: 0.55, y: 2.15, w: 4.0, h: 0.7, fontSize: 12, color: "90A4AE", italic: true, margin: 0 });
  const inbound = ["Content marketing (TikTok, Reels)", "SEO & Blog beauté naturelle", "Micro-influenceurs authentiques", "Communauté UGC & avis clients"];
  inbound.forEach((item, i) => {
    sl.addText("→  " + item, { x: 0.55, y: 2.95 + i * 0.5, w: 4.0, h: 0.4, fontSize: 11, color: C.accent1, margin: 0 });
  });

  sl.addShape(pres.shapes.RECTANGLE, { x: 5.3, y: 1.6, w: 4.3, h: 3.6, fill: { color: "0F3460" }, line: { color: C.hot, width: 2 }, shadow: makeShadow() });
  sl.addText("📢  OUTBOUND", { x: 5.45, y: 1.7, w: 4.0, h: 0.55, fontSize: 16, bold: true, color: C.hot, margin: 0 });
  sl.addText("Aller chercher\nla cible proactivement", { x: 5.45, y: 2.15, w: 4.0, h: 0.7, fontSize: 12, color: "90A4AE", italic: true, margin: 0 });
  const outbound = ["TikTok Ads & Meta Ads", "Retargeting visiteurs & paniers", "Partenariats fitness & lifestyle", "Campagnes saisonnières ciblées"];
  outbound.forEach((item, i) => {
    sl.addText("→  " + item, { x: 5.45, y: 2.95 + i * 0.5, w: 4.0, h: 0.4, fontSize: 11, color: "#FF9999".replace("#",""), margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 11–13 – PLATEFORMES (combined)
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: "E91E63" }, line: { color: "E91E63" } });

  sl.addText("PLATEFORMES", { x: 0.5, y: 0.3, w: 5, h: 0.4, fontSize: 11, bold: true, color: "E91E63", charSpacing: 3, margin: 0 });
  sl.addText("Là où vit la Gen Z", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.text, margin: 0 });

  const platforms = [
    {
      name: "TikTok", emoji: "🎵", color: "010101", bg: "F0FFF4",
      items: ["Contenu viral natif", "Formats avant/après", "Routines rapides < 60s", "Challenges beauté"],
      priority: "PRIORITÉ #1"
    },
    {
      name: "Instagram", emoji: "📸", color: "C13584", bg: "FFF0F8",
      items: ["Branding esthétique", "Reels & Stories", "Collab' influenceurs", "Shop intégré"],
      priority: "PRIORITÉ #2"
    },
    {
      name: "YouTube Shorts", emoji: "▶️", color: "FF0000", bg: "FFF5F5",
      items: ["Éducation rapide", "Tutoriels express", "Expert crédibilité", "SEO vidéo"],
      priority: "PRIORITÉ #3"
    },
  ];

  platforms.forEach((p, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.6, y: 1.7, w: 1.7, h: 0.35, rectRadius: 0.08, fill: { color: p.color }, line: { color: p.color } });
    sl.addText(p.priority, { x: x + 0.6, y: 1.7, w: 1.7, h: 0.35, fontSize: 9, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    sl.addText(p.emoji, { x, y: 2.2, w: 2.9, h: 0.65, fontSize: 36, align: "center", margin: 0 });
    sl.addText(p.name, { x, y: 2.95, w: 2.9, h: 0.5, fontSize: 18, bold: true, color: C.text, align: "center", margin: 0 });
    p.items.forEach((item, j) => {
      sl.addText("✓  " + item, { x: x + 0.15, y: 3.55 + j * 0.43, w: 2.6, h: 0.38, fontSize: 10.5, color: C.gray, margin: 0 });
    });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 14–16 – CONTENUS (combined)
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addText("STRATÉGIE CONTENU", { x: 0.5, y: 0.3, w: 9, h: 0.45, fontSize: 11, bold: true, color: C.gold, charSpacing: 3, margin: 0 });
  sl.addText("3 formats qui convertissent", { x: 0.5, y: 0.7, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.white, margin: 0 });

  const contents = [
    { num: "01", title: "Routine 7 Jours", sub: "Le défi hebdomadaire", emoji: "📅", color: C.accent3, desc: "Séquence quotidienne filmée. Le viewer s'identifie, suit, attend la suite. Engagement maximum.", tags: ["Série", "Habitude", "Engagement"] },
    { num: "02", title: "Transformation Réelle", sub: "Le format avant/après", emoji: "🔄", color: "2196F3", desc: "Vraies personnes, vrais résultats. Aucune retouche. La preuve par la peau. Format le plus viral.", tags: ["UGC", "Preuve", "Viral"] },
    { num: "03", title: "Conseils Experts", sub: "La valeur éducative", emoji: "🧪", color: C.hot, desc: "Formulations expliquées simplement. INCI lisible. Expertise sans jargon = confiance + partage.", tags: ["Éducation", "SEO", "Trust"] },
  ];

  contents.forEach((c, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 3.85, fill: { color: "0F3460" }, line: { color: c.color, width: 2 }, shadow: makeShadow() });
    sl.addText(c.emoji, { x, y: 1.65, w: 2.9, h: 0.75, fontSize: 36, align: "center", margin: 0 });
    sl.addText(c.num, { x: x + 0.15, y: 2.45, w: 0.7, h: 0.5, fontSize: 20, bold: true, color: c.color, margin: 0 });
    sl.addText(c.title, { x: x + 0.15, y: 2.9, w: 2.6, h: 0.5, fontSize: 15, bold: true, color: C.white, margin: 0 });
    sl.addText(c.sub, { x: x + 0.15, y: 3.35, w: 2.6, h: 0.35, fontSize: 10, color: c.color, italic: true, margin: 0 });
    sl.addText(c.desc, { x: x + 0.15, y: 3.75, w: 2.6, h: 1.15, fontSize: 10, color: "90A4AE", margin: 0 });
    c.tags.forEach((tag, j) => {
      sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15 + j * 0.92, y: 4.95, w: 0.85, h: 0.3, rectRadius: 0.05, fill: { color: "1A3A5C" }, line: { color: c.color } });
      sl.addText(tag, { x: x + 0.15 + j * 0.92, y: 4.95, w: 0.85, h: 0.3, fontSize: 8, color: C.accent1, align: "center", valign: "middle", margin: 0 });
    });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 17–18 – INFLUENCE & PARTENARIATS
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: "9C27B0" }, line: { color: "9C27B0" } });

  sl.addText("INFLUENCE & PARTENARIATS", { x: 0.5, y: 0.3, w: 9, h: 0.4, fontSize: 11, bold: true, color: "9C27B0", charSpacing: 3, margin: 0 });
  sl.addText("Amplifier l'impact avec les bons relais", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 28, bold: true, color: C.text, margin: 0 });

  // Left: influence
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.55, w: 4.3, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
  sl.addText("🎤  Micro-Influenceurs", { x: 0.6, y: 1.7, w: 4.0, h: 0.55, fontSize: 16, bold: true, color: "9C27B0", margin: 0 });
  sl.addText("5K – 100K followers\nEngagement > portée", { x: 0.6, y: 2.2, w: 3.9, h: 0.6, fontSize: 11, color: C.gray, italic: true, margin: 0 });
  const infItems = ["Authenticité et proximité maximale", "Coût maîtrisé vs macro-influence", "Taux d'engagement 3x supérieur", "Contenu UGC réutilisable en ads", "Cible niche très qualifiée"];
  infItems.forEach((item, i) => {
    sl.addText("●  " + item, { x: 0.6, y: 2.9 + i * 0.45, w: 4.0, h: 0.38, fontSize: 11, color: C.text, margin: 0 });
  });

  // Right: partenariats
  sl.addShape(pres.shapes.RECTANGLE, { x: 5.3, y: 1.55, w: 4.3, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
  sl.addText("🤝  Partenariats", { x: 5.5, y: 1.7, w: 4.0, h: 0.55, fontSize: 16, bold: true, color: "FF6B35", margin: 0 });
  sl.addText("Univers complémentaires\npour élargir l'audience", { x: 5.5, y: 2.2, w: 3.9, h: 0.6, fontSize: 11, color: C.gray, italic: true, margin: 0 });
  const parItems = [
    ["🏋️", "Fitness & Sport", "Salle de sport, coaches sportifs, athlètes"],
    ["🎨", "Lifestyle", "Créateurs lifestyle, vlogs quotidiens"],
    ["🌿", "Bien-être", "Yoga, méditation, nutrition naturelle"],
  ];
  parItems.forEach((p, i) => {
    sl.addText(p[0], { x: 5.5, y: 2.95 + i * 0.88, w: 0.5, h: 0.5, fontSize: 22, margin: 0 });
    sl.addText(p[1], { x: 6.05, y: 2.95 + i * 0.88, w: 3.4, h: 0.4, fontSize: 12, bold: true, color: C.text, margin: 0 });
    sl.addText(p[2], { x: 6.05, y: 3.3 + i * 0.88, w: 3.4, h: 0.35, fontSize: 10, color: C.gray, margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 19–20 – ADS & RETARGETING
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addText("PAID MEDIA", { x: 0.5, y: 0.35, w: 9, h: 0.45, fontSize: 11, bold: true, color: C.hot, charSpacing: 3, margin: 0 });
  sl.addText("Ads & Retargeting", { x: 0.5, y: 0.78, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.white, margin: 0 });

  const ads = [
    { name: "TikTok Ads", emoji: "🎵", color: "010101", bg: "0F3460", items: ["In-Feed Ads natifs", "Spark Ads (boost UGC)", "TopView pour awareness", "Ciblage par intérêt beauté"] },
    { name: "Meta Ads", emoji: "📘", color: "1877F2", bg: "0F3460", items: ["Reels Ads (Instagram)", "Dynamic Product Ads", "Lookalike audiences", "A/B test créatifs"] },
    { name: "Retargeting", emoji: "🔁", color: C.gold, bg: "0F3460", items: ["Visiteurs non convertis", "Paniers abandonnés", "Séquences email auto", "Pixel + CRM sync"] },
  ];

  ads.forEach((a, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.6, w: 2.9, h: 3.8, fill: { color: a.bg }, line: { color: a.color, width: 2 }, shadow: makeShadow() });
    sl.addText(a.emoji, { x, y: 1.7, w: 2.9, h: 0.7, fontSize: 36, align: "center", margin: 0 });
    sl.addText(a.name, { x, y: 2.45, w: 2.9, h: 0.55, fontSize: 16, bold: true, color: a.color === "010101" ? C.accent3 : a.color, align: "center", margin: 0 });
    sl.addShape(pres.shapes.RECTANGLE, { x: x + 0.5, y: 3.05, w: 1.9, h: 0.04, fill: { color: "263152" }, line: { color: "263152" } });
    a.items.forEach((item, j) => {
      sl.addText("→  " + item, { x: x + 0.2, y: 3.2 + j * 0.52, w: 2.55, h: 0.42, fontSize: 10.5, color: "90A4AE", margin: 0 });
    });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 21–22 – SEO & CONTENT MARKETING
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: "00897B" }, line: { color: "00897B" } });

  sl.addText("SEO & CONTENT MARKETING", { x: 0.5, y: 0.3, w: 9, h: 0.4, fontSize: 11, bold: true, color: "00897B", charSpacing: 3, margin: 0 });
  sl.addText("Être trouvé. Être choisi.", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.text, margin: 0 });

  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.55, w: 4.3, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
  sl.addText("🔍  SEO", { x: 0.6, y: 1.7, w: 4.0, h: 0.55, fontSize: 18, bold: true, color: "00897B", margin: 0 });
  const seoItems = ["Articles blog : \"meilleure huile pour le visage\"", "Longue traîne : \"routine skincare naturelle débutant\"", "Fiches produits optimisées Google", "Backlinks via partenariats beauté", "Google My Business & avis"];
  seoItems.forEach((item, i) => {
    sl.addText("✓  " + item, { x: 0.6, y: 2.35 + i * 0.57, w: 4.0, h: 0.48, fontSize: 10.5, color: C.gray, margin: 0 });
  });

  sl.addShape(pres.shapes.RECTANGLE, { x: 5.3, y: 1.55, w: 4.3, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
  sl.addText("📝  Content Marketing", { x: 5.5, y: 1.7, w: 4.0, h: 0.55, fontSize: 18, bold: true, color: "2196F3", margin: 0 });
  const contentItems = ["Guides complets : INCI, ingrédients actifs", "Comparatifs produits honnêtes", "Newsletters éducatives mensuelles", "Vidéos FAQ experts sur YouTube", "Ebooks téléchargeables (lead gen)"];
  contentItems.forEach((item, i) => {
    sl.addText("✓  " + item, { x: 5.5, y: 2.35 + i * 0.57, w: 4.0, h: 0.48, fontSize: 10.5, color: C.gray, margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 23–24 – OFFRES & LANDING PAGE
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addText("CONVERSION", { x: 0.5, y: 0.35, w: 9, h: 0.45, fontSize: 11, bold: true, color: C.gold, charSpacing: 3, margin: 0 });
  sl.addText("Simplifier le passage à l'acte", { x: 0.5, y: 0.78, w: 9, h: 0.65, fontSize: 28, bold: true, color: C.white, margin: 0 });

  // Packs produits
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.6, w: 4.3, h: 3.8, fill: { color: "0F3460" }, line: { color: C.gold, width: 2 }, shadow: makeShadow() });
  sl.addText("📦  Packs Produits", { x: 0.6, y: 1.75, w: 4.0, h: 0.55, fontSize: 16, bold: true, color: C.gold, margin: 0 });
  sl.addText("Starter Kit Gen Z", { x: 0.6, y: 2.35, w: 4.0, h: 0.45, fontSize: 14, bold: true, color: C.white, margin: 0 });
  const packItems = ["Pack Skincare Débutant", "Pack Glow Up Intensif", "Pack Sport & Récupération", "Pack Routine Minimaliste"];
  packItems.forEach((item, i) => {
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 2.9 + i * 0.6, w: 3.9, h: 0.45, rectRadius: 0.06, fill: { color: "1A3A5C" }, line: { color: "263A5C" } });
    sl.addText("🛍️  " + item, { x: 0.7, y: 2.9 + i * 0.6, w: 3.8, h: 0.45, fontSize: 11, color: C.accent1, valign: "middle", margin: 0 });
  });

  // Landing page
  sl.addShape(pres.shapes.RECTANGLE, { x: 5.3, y: 1.6, w: 4.3, h: 3.8, fill: { color: "0F3460" }, line: { color: C.accent3, width: 2 }, shadow: makeShadow() });
  sl.addText("🖥️  Landing Page", { x: 5.5, y: 1.75, w: 4.0, h: 0.55, fontSize: 16, bold: true, color: C.accent3, margin: 0 });
  sl.addText("Optimisée pour la Gen Z", { x: 5.5, y: 2.35, w: 4.0, h: 0.4, fontSize: 12, color: "90A4AE", italic: true, margin: 0 });
  const lpItems = ["Hero vidéo avant/après immédiat", "Bénéfices en 3 mots max", "Social proof (avis + chiffres)", "CTA unique et visible", "Paiement en 1 clic"];
  lpItems.forEach((item, i) => {
    sl.addText("→  " + item, { x: 5.5, y: 2.85 + i * 0.5, w: 4.0, h: 0.42, fontSize: 11, color: "90A4AE", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 25–26 – CRM & FIDÉLISATION
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: "E91E63" }, line: { color: "E91E63" } });

  sl.addText("CRM & FIDÉLISATION", { x: 0.5, y: 0.3, w: 9, h: 0.4, fontSize: 11, bold: true, color: "E91E63", charSpacing: 3, margin: 0 });
  sl.addText("Transformer les acheteurs en ambassadeurs", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 26, bold: true, color: C.text, margin: 0 });

  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.55, w: 4.3, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
  sl.addText("📧  Email Marketing & CRM", { x: 0.6, y: 1.7, w: 4.0, h: 0.55, fontSize: 15, bold: true, color: "E91E63", margin: 0 });
  const emailItems = [
    ["Welcome sequence", "5 emails post-achat pour onboarder"],
    ["Tips hebdomadaires", "Conseils beauté natifs, sans vente forcée"],
    ["Suivi de routine", "\"Comment se passe ta semaine ?\""],
    ["Réactivation", "Relance 30j après dernier achat"],
  ];
  emailItems.forEach(([title, desc], i) => {
    sl.addText(title, { x: 0.6, y: 2.35 + i * 0.72, w: 4.0, h: 0.35, fontSize: 12, bold: true, color: C.text, margin: 0 });
    sl.addText(desc, { x: 0.6, y: 2.65 + i * 0.72, w: 4.0, h: 0.35, fontSize: 10, color: C.gray, margin: 0 });
  });

  sl.addShape(pres.shapes.RECTANGLE, { x: 5.3, y: 1.55, w: 4.3, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
  sl.addText("🌟  Programme Ambassadeur", { x: 5.5, y: 1.7, w: 4.0, h: 0.55, fontSize: 15, bold: true, color: C.accent3, margin: 0 });
  const ambItems = [
    ["Partage de contenu", "Points × vues + partages"],
    ["Code promo perso", "Réductions exclusives ambassadeurs"],
    ["Accès early access", "Nouveautés en avant-première"],
    ["Kit créateur", "Produits offerts pour créer du contenu"],
  ];
  ambItems.forEach(([title, desc], i) => {
    sl.addText(title, { x: 5.5, y: 2.35 + i * 0.72, w: 4.0, h: 0.35, fontSize: 12, bold: true, color: C.text, margin: 0 });
    sl.addText(desc, { x: 5.5, y: 2.65 + i * 0.72, w: 4.0, h: 0.35, fontSize: 10, color: C.gray, margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 27 – KPI
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  sl.addText("KPI & MESURE", { x: 0.5, y: 0.35, w: 9, h: 0.45, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });
  sl.addText("Ce qu'on mesure. Ce qu'on optimise.", { x: 0.5, y: 0.78, w: 9, h: 0.65, fontSize: 26, bold: true, color: C.white, margin: 0 });

  const kpis = [
    { cat: "Engagement", color: "2196F3", items: ["Taux d'engagement TikTok & IG", "Nombre de vues par vidéo", "Taux de complétion des Reels", "UGC générés organiquement"] },
    { cat: "Conversion", color: C.accent3, items: ["Taux de conversion landing page", "Coût par acquisition (CPA)", "ROAS (Retour sur dépense pub)", "Taux de clic email"] },
    { cat: "Fidélisation & ROI", color: C.gold, items: ["Customer Lifetime Value (CLV)", "Net Promoter Score (NPS)", "Taux de ré-achat à 90 jours", "ROI global campagne"] },
  ];

  kpis.forEach((k, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.6, w: 2.9, h: 3.8, fill: { color: "0F3460" }, line: { color: k.color, width: 2 }, shadow: makeShadow() });
    sl.addText(k.cat, { x, y: 1.7, w: 2.9, h: 0.55, fontSize: 14, bold: true, color: k.color, align: "center", margin: 0 });
    sl.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: 2.28, w: 2.3, h: 0.04, fill: { color: "1A3A5C" }, line: { color: "1A3A5C" } });
    k.items.forEach((item, j) => {
      sl.addText("→  " + item, { x: x + 0.15, y: 2.4 + j * 0.68, w: 2.6, h: 0.58, fontSize: 10.5, color: "90A4AE", margin: 0 });
    });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 28 – PLANNING
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.offwhite };
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.08, fill: { color: "FF9800" }, line: { color: "FF9800" } });

  sl.addText("PLANNING", { x: 0.5, y: 0.3, w: 5, h: 0.4, fontSize: 11, bold: true, color: "FF9800", charSpacing: 3, margin: 0 });
  sl.addText("Roadmap d'exécution", { x: 0.5, y: 0.65, w: 9, h: 0.65, fontSize: 30, bold: true, color: C.text, margin: 0 });

  const phases = [
    {
      phase: "PHASE 1", sub: "MOIS 1–3", label: "Test & Apprentissage", color: C.accent3,
      items: ["Lancement contenu TikTok & IG", "Sélection 10 micro-influenceurs", "Mise en place tracking & pixels", "A/B test créatifs ads"]
    },
    {
      phase: "PHASE 2", sub: "MOIS 4–6", label: "Scaling", color: "2196F3",
      items: ["Amplification des formats gagnants", "Budget ads ×3 sur les meilleurs CPA", "Lancement programme ambassadeur", "Déploiement email automation"]
    },
    {
      phase: "PHASE 3", sub: "MOIS 7–12", label: "Leadership", color: C.hot,
      items: ["Positionnement top-of-mind Gen Z", "Expansion partenariats fitness", "Lancement challenge 30 jours", "Optimisation CLV & NPS"]
    },
  ];

  phases.forEach((p, i) => {
    const x = 0.4 + i * 3.1;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 3.85, fill: { color: C.white }, line: { color: C.lightgray }, shadow: makeShadow() });
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.55, w: 2.9, h: 0.06, fill: { color: p.color }, line: { color: p.color } });
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.15, y: 1.7, w: 1.6, h: 0.38, rectRadius: 0.06, fill: { color: p.color }, line: { color: p.color } });
    sl.addText(p.sub, { x: x + 0.15, y: 1.7, w: 1.6, h: 0.38, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    sl.addText(p.phase, { x: x + 0.15, y: 2.2, w: 2.6, h: 0.45, fontSize: 11, bold: true, color: p.color, charSpacing: 2, margin: 0 });
    sl.addText(p.label, { x: x + 0.15, y: 2.6, w: 2.6, h: 0.5, fontSize: 14, bold: true, color: C.text, margin: 0 });
    p.items.forEach((item, j) => {
      sl.addText("✓  " + item, { x: x + 0.15, y: 3.2 + j * 0.52, w: 2.6, h: 0.44, fontSize: 10.5, color: C.gray, margin: 0 });
    });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 29 – INNOVATION
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  // Background decorative shapes
  sl.addShape(pres.shapes.OVAL, { x: 7, y: -0.5, w: 4, h: 4, fill: { color: "0D2137" }, line: { color: "1E3A5F", width: 2 } });
  sl.addShape(pres.shapes.OVAL, { x: -1, y: 3, w: 3, h: 3, fill: { color: "0D2137" }, line: { color: "1E3A5F", width: 2 } });

  sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.4, y: 0.3, w: 2.5, h: 0.5, rectRadius: 0.08, fill: { color: C.gold }, line: { color: C.gold } });
  sl.addText("🚀 INNOVATION", { x: 0.4, y: 0.3, w: 2.5, h: 0.5, fontSize: 12, bold: true, color: C.dark, align: "center", valign: "middle", margin: 0 });

  sl.addText("Challenge\n30 Jours\nTransformation", { x: 0.4, y: 1.0, w: 5.5, h: 2.2, fontSize: 42, bold: true, color: C.white, margin: 0 });
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 3.1, w: 2.5, h: 0.04, fill: { color: C.gold }, line: { color: C.gold } });
  sl.addText("La campagne d'activation signature d'Aroma Zone", { x: 0.4, y: 3.25, w: 6, h: 0.45, fontSize: 13, color: C.accent1, italic: true, margin: 0 });

  const points = [
    ["🎯", "Challenge TikTok hashtag officiel lancé par Aroma Zone"],
    ["📅", "30 jours de routine filmée = 30 vidéos UGC organiques"],
    ["🏆", "Les meilleures transformations boostées en ads"],
    ["🎁", "Cadeaux produits pour les participants les + engagés"],
    ["📈", "Effet flywheel : chaque participant crée de la preuve sociale"],
  ];

  points.forEach((p, i) => {
    sl.addText(p[0], { x: 5.8, y: 0.6 + i * 0.95, w: 0.55, h: 0.75, fontSize: 24, valign: "middle", margin: 0 });
    sl.addText(p[1], { x: 6.4, y: 0.6 + i * 0.95, w: 3.2, h: 0.75, fontSize: 11, color: "90A4AE", valign: "middle", margin: 0 });
  });
}

// ─────────────────────────────────────────────────────────────
// SLIDE 30 – CONCLUSION
// ─────────────────────────────────────────────────────────────
{
  const sl = pres.addSlide();
  sl.background = { color: C.dark };

  // Big green shape
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.12, fill: { color: C.accent3 }, line: { color: C.accent3 } });

  // Dot decoration
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      sl.addShape(pres.shapes.OVAL, {
        x: 7.0 + c * 0.5, y: 0.5 + r * 0.5, w: 0.18, h: 0.18,
        fill: { color: "A8D5A2", transparency: 60 }, line: { color: "A8D5A2", transparency: 60 }
      });
    }
  }

  sl.addText("CONCLUSION", { x: 0.6, y: 0.5, w: 6, h: 0.45, fontSize: 11, bold: true, color: C.accent3, charSpacing: 3, margin: 0 });

  sl.addText("Aroma Zone doit devenir", { x: 0.6, y: 1.1, w: 7, h: 0.8, fontSize: 32, color: C.white, margin: 0 });
  sl.addText("la marque de\ntransformation", { x: 0.6, y: 1.8, w: 7.5, h: 1.5, fontSize: 44, bold: true, color: C.accent3, margin: 0 });
  sl.addText("visible & virale de la Gen Z.", { x: 0.6, y: 3.2, w: 7.5, h: 0.8, fontSize: 30, color: C.white, margin: 0 });

  sl.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.1, w: 5.0, h: 0.04, fill: { color: C.accent3 }, line: { color: C.accent3 } });

  const pillars = ["Clean", "Performante", "Esthétique", "Virale"];
  pillars.forEach((p, i) => {
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6 + i * 2.2, y: 4.3, w: 2.0, h: 0.55, rectRadius: 0.08, fill: { color: "12244A" }, line: { color: C.accent3 } });
    sl.addText(p, { x: 0.6 + i * 2.2, y: 4.3, w: 2.0, h: 0.55, fontSize: 13, bold: true, color: C.accent1, align: "center", valign: "middle", margin: 0 });
  });

  sl.addText("🌿  aroma-zone.com  ·  2024", { x: 0.6, y: 5.1, w: 5, h: 0.35, fontSize: 10, color: "546E7A", margin: 0 });
}

// Save
pres.writeFile({ fileName: "/home/claude/pptx/AromaZone_GenZ_Strategie.pptx" })
  .then(() => console.log("✅ PPTX created successfully"))
  .catch(err => console.error("❌ Error:", err));