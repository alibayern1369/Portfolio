import { NextResponse } from "next/server";
import { getSession, requireAdmin } from "@/lib/auth";
import { queryOne } from "@/lib/db-helpers";
import db from "@/db";
import { getAbout } from "@/lib/content";
import { safeTeamUrl, type TeamMember } from "@/lib/team";

export async function GET() {
  if (!requireAdmin(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await getAbout();
  const about = await queryOne("SELECT * FROM about_page WHERE id = 1");
  const team = await queryOne("SELECT data FROM team_members WHERE id = 1");
  let members: TeamMember[] = [];
  try { const parsed = JSON.parse(String(team?.data || "[]")); if (Array.isArray(parsed)) members = parsed; } catch { /* empty team */ }
  return NextResponse.json({ about, members });
}

export async function PUT(request: Request) {
  if (!requireAdmin(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const d = await request.json();
    if (!Array.isArray(d.members) || d.members.some((m: TeamMember) => !m.name?.trim() || !Array.isArray(m.links) || m.links.some(l => l.url && !safeTeamUrl(l.url)))) return NextResponse.json({ error: "نام اعضا و نشانی لینک‌ها را بررسی کنید." }, { status: 400 });
    await getAbout();
    await db.batch([
      { sql: "INSERT OR REPLACE INTO about_page (id, title, subtitle, content, updated_at) VALUES (1, ?, ?, ?, CURRENT_TIMESTAMP)", args: [d.title, d.subtitle, d.content] },
      { sql: "INSERT OR REPLACE INTO team_members (id, data) VALUES (1, ?)", args: [JSON.stringify(d.members)] },
    ], "write");
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "خطا در ذخیره اطلاعات" }, { status: 500 }); }
}
