// Стилі CRM-продуктів. Кожен продукт обирає один стиль і свій бренд (див. products.ts).
export type ThemeId = "graphite" | "light" | "lime";

export type Theme = {
  root: string; side: string; panel: string; card: string; muted: string; line: string;
  input: string; btn: string; ghost: string; active: string; acc: string; av: string;
  r: string; stat: string; warn: string; overlay: string; sheet: string; bar: string; dark: boolean;
  accent: [string, string]; // колір бренду за замовчуванням і колір тексту на ньому
};

// Акцент бренду йде через CSS-змінні --a / --a-fg (їх ставить Crm.tsx), тож кожен продукт може мати свій колір

export const THEMES: Record<ThemeId, Theme> = {
  // Графіт: темний і щільний, як інструменти для команд
  graphite: {
    root: "bg-[#0b0c10] text-[#e8e9ee]",
    side: "bg-[#0e1015] border-white/[0.06]",
    panel: "bg-[#111319] border-white/[0.07]",
    card: "bg-[#161920] border-white/[0.07] hover:border-white/20",
    muted: "text-[#8b8fa0]",
    line: "border-white/[0.07]",
    input: "bg-white/[0.04] border-white/[0.09] placeholder:text-[#8b8fa0] focus:border-(--a)",
    btn: "bg-(--a) text-(--a-fg) hover:brightness-110",
    ghost: "border border-white/[0.1] hover:bg-white/[0.05]",
    active: "bg-white/[0.07] text-white",
    acc: "text-(--a)",
    av: "bg-(--a)/20 text-[color-mix(in_srgb,var(--a)_70%,white)]", // світліше: текст на тонованому тлі
    r: "rounded-lg",
    stat: "text-xl font-semibold whitespace-nowrap sm:text-2xl",
    warn: "text-[#ff8a5c]",
    overlay: "backdrop:bg-black/60",
    sheet: "bg-[#111319] text-[#e8e9ee] border-white/[0.08]",
    bar: "bg-(--a)",
    dark: true,
    accent: ["#7c8cff", "#0b0c10"],
  },
  // Світлий: білий і чистий, як сучасні SaaS-CRM
  light: {
    root: "bg-[#f5f6f8] text-[#14161b]",
    side: "bg-white border-black/[0.06]",
    panel: "bg-white border-black/[0.06] shadow-[0_1px_2px_rgb(0_0_0/0.04)]",
    card: "bg-white border-black/[0.07] shadow-[0_1px_2px_rgb(0_0_0/0.05)] hover:border-black/20",
    muted: "text-[#62677a]",
    line: "border-black/[0.07]",
    input: "bg-[#f5f6f8] border-black/[0.08] placeholder:text-[#62677a] focus:border-(--a)",
    btn: "bg-(--a) text-(--a-fg) hover:brightness-95",
    ghost: "border border-black/[0.1] hover:bg-black/[0.04]",
    active: "bg-(--a)/10 text-[color-mix(in_srgb,var(--a)_75%,black)]", // темніше: текст на тонованому тлі
    acc: "text-(--a)",
    av: "bg-(--a)/10 text-[color-mix(in_srgb,var(--a)_75%,black)]",
    r: "rounded-xl",
    stat: "text-xl font-semibold whitespace-nowrap sm:text-2xl",
    warn: "text-[#c2410c]",
    overlay: "backdrop:bg-black/30",
    sheet: "bg-white text-[#14161b] border-black/[0.08]",
    bar: "bg-(--a)",
    dark: false,
    accent: ["#2f5bff", "#ffffff"],
  },
  // Лайм: чорний з яскравим акцентом, великі цифри й радіуси
  lime: {
    root: "bg-[#0a0a0a] text-[#f2f2ee]",
    side: "bg-[#0a0a0a] border-white/[0.08]",
    panel: "bg-[#141414] border-white/[0.06]",
    card: "bg-[#1a1a1a] border-white/[0.06] hover:border-white/20",
    muted: "text-[#8f8f88]",
    line: "border-white/[0.08]",
    input: "bg-[#1a1a1a] border-white/[0.08] placeholder:text-[#8f8f88] focus:border-(--a)",
    btn: "bg-(--a) text-(--a-fg) hover:brightness-110",
    ghost: "border border-white/[0.12] hover:bg-white/[0.05]",
    active: "bg-(--a) text-(--a-fg)",
    acc: "text-(--a)",
    av: "bg-(--a)/15 text-(--a)",
    r: "rounded-2xl",
    stat: "text-3xl font-semibold tracking-tight whitespace-nowrap md:text-4xl",
    warn: "text-[#ff8a5c]",
    overlay: "backdrop:bg-black/60",
    sheet: "bg-[#141414] text-[#f2f2ee] border-white/[0.08]",
    bar: "bg-(--a)",
    dark: true,
    accent: ["#c8ff3d", "#0a0a0a"],
  },
};

// Кольори міток джерел за порядком: [темна тема, світла тема]
export const TINTS: [string, string][] = [
  ["bg-blue-400/15 text-blue-300", "bg-blue-500/10 text-blue-700"],
  ["bg-pink-400/15 text-pink-300", "bg-pink-500/10 text-pink-700"],
  ["bg-white/10 text-white/75", "bg-black/[0.05] text-black/65"],
  ["bg-sky-400/15 text-sky-300", "bg-sky-500/10 text-sky-700"],
  ["bg-amber-400/15 text-amber-300", "bg-amber-500/10 text-amber-800"],
];
