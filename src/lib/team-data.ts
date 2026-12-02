import { queryOne } from "@/lib/db-helpers";
import { getAbout } from "@/lib/content";
import { parseTeam } from "@/lib/team";
export async function getTeam() { await getAbout(); const row = await queryOne("SELECT data FROM team_members WHERE id = 1"); return parseTeam(row?.data); }
