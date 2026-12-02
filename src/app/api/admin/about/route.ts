import { NextResponse } from "next/server";
import { getSession, requireAdmin } from "@/lib/auth";
import { queryOne } from "@/lib/db-helpers";
import db from "@/db";
import { getAbout } from "@/lib/content";
import { safeTeamUrl, normalizeMember, defaultTeamSettings, type TeamMember } from "@/lib/team";
import { getTeam } from "@/lib/team-data";

export async function GET() {
  if (!requireAdmin(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await getAbout();
  const about = await queryOne("SELECT * FROM about_page WHERE id = 1");
  return NextResponse.json({ about, ...await getTeam() });
}
export async function PUT(request: Request) {
  if (!requireAdmin(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const d = await request.json();
    if (!Array.isArray(d.members) || d.members.some((m: unknown) => !m || typeof m !== "object")) return NextResponse.json({ error: "اطلاعات اعضا معتبر نیست." }, { status: 400 });
    const members: TeamMember[] = d.members.map(normalizeMember);
    const slugs = members.map(m => m.slug);
    if (members.some(m => !m.name.trim() || !/^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u.test(m.slug) || m.links.some(l => l.url && !safeTeamUrl(l.url))) || new Set(slugs).size !== slugs.length) return NextResponse.json({ error: "نام، نامک یکتا و نشانی لینک اعضا را بررسی کنید." }, { status: 400 });
    const positions = members.filter(m => m.published && m.showInHero).map(m => m.heroPosition);
    if (new Set(positions).size !== positions.length) return NextResponse.json({ error: "جایگاه اعضای فعال در هیرو باید متفاوت باشد." }, { status: 400 });
    await getAbout();
    await db.batch([
      { sql: "INSERT OR REPLACE INTO about_page (id, title, subtitle, content, updated_at) VALUES (1, ?, ?, ?, CURRENT_TIMESTAMP)", args: [String(d.title || ""), String(d.subtitle || ""), String(d.content || "")] },
      { sql: "INSERT OR REPLACE INTO team_members (id, data) VALUES (1, ?)", args: [JSON.stringify({ members, settings: { ...defaultTeamSettings, ...d.settings } })] },
    ], "write");
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "خطا در ذخیره اطلاعات" }, { status: 500 }); }
}
