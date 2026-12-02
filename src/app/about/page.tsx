/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Section } from "@/components/section";
import { SectionTitle } from "@/components/section-title";
import { SkillsGrid } from "@/components/skills-grid";
import { Markdown } from "@/components/markdown";
import { CTA } from "@/components/cta";
import { getAbout, getSkills } from "@/lib/content";
import { queryOne } from "@/lib/db-helpers";
import { safeTeamUrl, type TeamMember } from "@/lib/team";
import { ArrowUpLeft, UserRound } from "lucide-react";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "درباره تیم کیش لند وب", description: "با تیم کیش لند وب و تخصص‌های ما آشنا شوید." };
export default async function AboutPage() {
  const [about, skills] = await Promise.all([getAbout(), getSkills()]);
  const row = await queryOne("SELECT data FROM team_members WHERE id = 1");
  let members: TeamMember[] = [];
  try { const parsed = JSON.parse(String(row?.data || "[]")); if (Array.isArray(parsed)) members = parsed; } catch { /* empty team */ }
  return <div className="pt-24">
    <Section><SectionTitle label="درباره ما" title={about.title} description={about.subtitle} /><div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-6 md:p-10"><Markdown content={about.content} /></div></Section>
    {members.length > 0 && <Section><SectionTitle label="آدم‌های پشت کار" title="با تیم ما آشنا شوید" description="تخصص‌های متفاوت، در کنار یک هدف مشترک: ساختن تجربه‌های بهتر." /><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{members.map((member, index) => <article key={index} className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card"><div className="relative aspect-[4/3] overflow-hidden bg-secondary">{member.image ? <img src={member.image} alt={member.name} loading="lazy" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-muted-foreground/40"><UserRound className="h-20 w-20" /></div>}</div><div className="flex flex-1 flex-col p-6"><h3 className="text-xl font-bold">{member.name}</h3>{member.role && <p className="mt-2 text-sm font-medium text-violet-500">{member.role}</p>}{member.bio && <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">{member.bio}</p>}<div className="mt-auto flex flex-wrap gap-2 pt-6">{member.links?.filter(link => safeTeamUrl(link.url)).map((link, i) => <a key={i} href={safeTeamUrl(link.url)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-secondary">{link.label || "لینک"}<ArrowUpLeft className="h-4 w-4" /></a>)}</div></div></article>)}</div></Section>}
    <Section><SectionTitle label="تخصص‌ها" title="مهارت‌ها و ابزارهای تیم ما" description="فناوری‌هایی که برای طراحی و توسعه محصولات دیجیتال به کار می‌گیریم." /><SkillsGrid categories={skills.categories} /></Section><Section><CTA name="کیش لند وب" /></Section>
  </div>;
}
