export const networks = ["instagram", "linkedin", "x", "telegram", "whatsapp", "youtube", "github", "facebook", "dribbble", "behance", "website"] as const;
export type Network = typeof networks[number];
export interface TeamLink { network: Network; url: string; label?: string }
export interface TeamMember {
  id: string; slug: string; name: string; role: string; image: string; heroImage: string;
  summary: string; bio: string; experience: string; skills: string; education: string; projects: string;
  email: string; phone: string; seoTitle: string; seoDescription: string; color: string;
  published: boolean; showInHero: boolean; heroPosition: number; links: TeamLink[];
}
export interface TeamSettings { heroLabel: string; heroDescription: string; teamTitle: string; teamDescription: string; skillsLabel: string; skillsTitle: string; skillsDescription: string; ctaTitle: string; ctaDescription: string; ctaButtonText: string; heroEnabled: boolean; introEnabled: boolean; teamEnabled: boolean; skillsEnabled: boolean; ctaEnabled: boolean }
export const defaultTeamSettings: TeamSettings = { heroLabel: "درباره ما", heroDescription: "", teamTitle: "با تیم ما آشنا شوید", teamDescription: "", skillsLabel: "تخصص‌ها", skillsTitle: "مهارت‌ها و ابزارهای تیم ما", skillsDescription: "فناوری‌هایی که برای طراحی و توسعه محصولات دیجیتال به کار می‌گیریم.", ctaTitle: "بیایید با هم کار کنیم", ctaDescription: "برای طراحی سایت، نرم‌افزار یا اپلیکیشن موبایل، با تیم ما گفتگو کنید.", ctaButtonText: "تماس با ما", heroEnabled: true, introEnabled: true, teamEnabled: true, skillsEnabled: true, ctaEnabled: true };
export const blankMember = (): TeamMember => ({ id: crypto.randomUUID(), slug: "", name: "", role: "", image: "", heroImage: "", summary: "", bio: "", experience: "", skills: "", education: "", projects: "", email: "", phone: "", seoTitle: "", seoDescription: "", color: "#e9e5fa", published: true, showInHero: false, heroPosition: 0, links: [] });
export function safeTeamUrl(value: string): string { try { const url = new URL(value); return ["http:", "https:"].includes(url.protocol) ? url.href : ""; } catch { return ""; } }
export function normalizeMember(raw: Record<string, unknown>, index: number): TeamMember {
  const name = String(raw.name || "");
  const slug = String(raw.slug || name.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\p{L}\p{N}-]/gu, "") || `member-${index + 1}`);
  const links = Array.isArray(raw.links) ? raw.links.map((link: Record<string, unknown>) => {
    const old = String(link.network || link.label || "").toLowerCase();
    const network = networks.find(n => n === old || (n === "x" && (old === "twitter" || old === "توییتر")) || String(link.url || "").toLowerCase().includes(n === "x" ? "twitter.com" : n)) || "website";
    return { network, url: String(link.url || ""), label: String(link.label || "") };
  }) : [];
  return { id: String(raw.id || `legacy-${index}`), slug, name, role: String(raw.role || ""), image: String(raw.image || ""), heroImage: String(raw.heroImage || ""), summary: String(raw.summary || ""), bio: String(raw.bio || ""), experience: String(raw.experience || ""), skills: String(raw.skills || ""), education: String(raw.education || ""), projects: String(raw.projects || ""), email: String(raw.email || ""), phone: String(raw.phone || ""), seoTitle: String(raw.seoTitle || ""), seoDescription: String(raw.seoDescription || ""), color: /^#[0-9a-f]{6}$/i.test(String(raw.color)) ? String(raw.color) : "#e9e5fa", published: raw.published !== false, showInHero: raw.showInHero === true, heroPosition: Number.isInteger(raw.heroPosition) ? Math.max(0, Math.min(5, Number(raw.heroPosition))) : index % 6, links };
}
export function parseTeam(value: unknown): { members: TeamMember[]; settings: TeamSettings } {
  try { const data = JSON.parse(String(value || "[]")); const list = Array.isArray(data) ? data : data.members; return { members: Array.isArray(list) ? list.map(normalizeMember) : [], settings: { ...defaultTeamSettings, ...(Array.isArray(data) ? {} : data.settings) } }; } catch { return { members: [], settings: defaultTeamSettings }; }
}
