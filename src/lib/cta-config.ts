export type CtaPage = "home" | "services" | "about";
export type CtaContent = { title: string; description: string; buttonText: string; href: string; statusText: string };
export type CtaConfig = CtaContent & { enabled: boolean; showStatus: boolean; accepting: boolean; animations: boolean; color: string; pages: Record<CtaPage, boolean>; overrides: Record<CtaPage, Partial<CtaContent>> };
export const defaultCtaConfig: CtaConfig = {
  title: "آینده دیجیتال شما، از اینجا شروع می‌شود.", description: "طراحی، توسعه و خلق تجربه‌های دیجیتال ماندگار.", buttonText: "شروع یک پروژه", href: "/contact", statusText: "آماده شروع پروژه‌های جدید",
  enabled: true, showStatus: true, accepting: true, animations: true, color: "#bc6b45",
  pages: { home: true, services: true, about: true }, overrides: { home: {}, services: {}, about: {} },
};
export function parseCtaConfig(value: unknown): CtaConfig {
  try {
    const data = typeof value === "string" ? JSON.parse(value) : value;
    if (!data || typeof data !== "object") return defaultCtaConfig;
    const d = data as Partial<CtaConfig>;
    const text = (v: unknown, fallback: string) => typeof v === "string" ? v : fallback;
    const href = (v: unknown, fallback: string) => typeof v === "string" && /^(\/(?!\/)|https?:\/\/|mailto:|tel:)/i.test(v.trim()) ? v.trim() : fallback;
    const overrides = Object.fromEntries((["home", "services", "about"] as const).map(page => {
      const o = d.overrides?.[page] || {};
      return [page, { title: text(o.title, ""), description: text(o.description, ""), buttonText: text(o.buttonText, ""), href: href(o.href, ""), statusText: text(o.statusText, "") }];
    })) as CtaConfig["overrides"];
    return { title: text(d.title, defaultCtaConfig.title), description: text(d.description, defaultCtaConfig.description), buttonText: text(d.buttonText, defaultCtaConfig.buttonText), href: href(d.href, "/contact"), statusText: text(d.statusText, defaultCtaConfig.statusText), enabled: d.enabled !== false, showStatus: d.showStatus !== false, accepting: d.accepting !== false, animations: d.animations !== false, color: typeof d.color === "string" && /^#[0-9a-f]{6}$/i.test(d.color) ? d.color : defaultCtaConfig.color, pages: { ...defaultCtaConfig.pages, ...d.pages }, overrides };
  } catch { return defaultCtaConfig; }
}
export function resolveCta(config: CtaConfig, page: CtaPage): CtaContent {
  const o = config.overrides[page] || {};
  return { title: o.title || config.title, description: o.description || config.description, buttonText: o.buttonText || config.buttonText, href: o.href || config.href, statusText: o.statusText || config.statusText };
}
