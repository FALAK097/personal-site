// Per-article color theme shared by the dithered hero and the OG card.
// Curated palettes keep existing articles stable; any new article gets a
// distinct palette derived from its slug, so no manual step is needed.

const CURATED = {
  "every-developer-should-set-up-their-terminal-like-this": { accent: "#2563EB", secondary: "#0F766E", surface: "#EDF4FF" },
  "free-custom-email-domain": { accent: "#EA580C", secondary: "#DB2777", surface: "#FFF1E8" },
  "how-i-built-nextjs-blog": { accent: "#4F46E5", secondary: "#0284C7", surface: "#F0F1FF" },
  "keep-your-mac-awake-while-ai-agents-code": { accent: "#B45309", secondary: "#DC2626", surface: "#FFF5DD" },
  "mac-apps-for-developers-and-ai-workflows": { accent: "#0284C7", secondary: "#EA580C", surface: "#EAF7FC" },
  "production-graph-rag-22000-multilingual-pdfs": { accent: "#0F766E", secondary: "#0891B2", surface: "#E9F7F4" },
  "reclaim-mac-storage-and-battery-mole-aldente": { accent: "#047857", secondary: "#C2410C", surface: "#EAF7EE" },
  "stop-paying-for-github-actions-self-host-woodpecker-ci": { accent: "#C2410C", secondary: "#334155", surface: "#FFF0E7" },
  "sync-obsidian-notes-with-syncthing": { accent: "#4D7C0F", secondary: "#166534", surface: "#F2F8E8" },
  "tracking-unique-visitors": { accent: "#BE123C", secondary: "#0369A1", surface: "#FFF0F3" },
  "underrated-mac-utilities-that-fix-macos-defaults": { accent: "#0D9488", secondary: "#1D4ED8", surface: "#EAF8F6" },
  "whatsapp-setup-guide-part-1": { accent: "#15803D", secondary: "#65A30D", surface: "#ECF8EE" },
  "whatsapp-setup-guide-part-2": { accent: "#0891B2", secondary: "#2563EB", surface: "#EAF7FB" },
  "zero-build-deployments-with-dokploy": { accent: "#D97706", secondary: "#1D4ED8", surface: "#FFF6DE" },
};

export function hashSlug(value) {
  let result = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

function hslToHex(h, s, l) {
  const sat = s / 100;
  const light = l / 100;
  const k = (n) => (n + h / 30) % 12;
  const a = sat * Math.min(light, 1 - light);
  const channel = (n) => {
    const value = light - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(value * 255).toString(16).padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
}

export function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
}

export function getArticleTheme(slug) {
  if (CURATED[slug]) return CURATED[slug];
  const hue = hashSlug(slug) % 360;
  return {
    accent: hslToHex(hue, 68, 44),
    secondary: hslToHex((hue + 40) % 360, 64, 40),
    surface: hslToHex(hue, 72, 95),
  };
}
