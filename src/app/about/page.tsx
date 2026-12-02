import type { Metadata } from "next";
import { Section } from "@/components/section";
import { SectionTitle } from "@/components/section-title";
import { SkillsGrid } from "@/components/skills-grid";
import { Markdown } from "@/components/markdown";
import { CTA } from "@/components/cta";
import { TeamHero, TeamCard } from "@/components/team-cards";
import { getAbout, getSkills } from "@/lib/content";
import { getTeam } from "@/lib/team-data";
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> { const about=await getAbout(); return {title:about.title,description:about.subtitle,alternates:{canonical:"/about"}}; }
export default async function AboutPage() {
 const [about,skills,team]=await Promise.all([getAbout(),getSkills(),getTeam()]); const members=team.members.filter(m=>m.published);
 return <div>{team.settings.heroEnabled && <TeamHero title={about.title} subtitle={about.subtitle} settings={team.settings} members={members}/>}
 {team.settings.introEnabled && about.content && <Section><div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-6 md:p-10"><Markdown content={about.content}/></div></Section>}
 {team.settings.teamEnabled && members.length>0 && <Section><SectionTitle title={team.settings.teamTitle} description={team.settings.teamDescription}/><div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{members.map(m=><TeamCard key={m.id} member={m}/>)}</div></Section>}
 {team.settings.skillsEnabled && <Section><SectionTitle label={team.settings.skillsLabel} title={team.settings.skillsTitle} description={team.settings.skillsDescription}/><SkillsGrid categories={skills.categories}/></Section>}
 {team.settings.ctaEnabled && <Section><CTA name="کیش لند وب" title={team.settings.ctaTitle} description={team.settings.ctaDescription} buttonText={team.settings.ctaButtonText}/></Section>}</div>;
}
