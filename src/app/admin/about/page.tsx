"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { MarkdownEditor } from "@/components/admin/markdown-editor";
import { ImageUpload } from "@/components/admin/image-upload";
import type { TeamMember } from "@/lib/team";
import { Plus, Save, Trash2, ArrowUp, ArrowDown } from "lucide-react";

const input = "w-full rounded-xl border border-border bg-background px-4 py-3";
export default function AdminAboutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [data, setData] = useState({ title: "", subtitle: "", content: "" });
  const [members, setMembers] = useState<TeamMember[]>([]);
  useEffect(() => { fetch("/api/admin/about").then(r => r.status === 401 ? (router.push("/admin/login"), null) : r.json()).then(r => { if (r?.about) setData(r.about); if (r?.members) setMembers(r.members); }).catch(() => setMessage("دریافت اطلاعات ناموفق بود." )).finally(() => setLoading(false)); }, [router]);
  const update = (index: number, patch: Partial<TeamMember>) => setMembers(items => items.map((item, i) => i === index ? { ...item, ...patch } : item));
  const move = (index: number, offset: number) => setMembers(items => { const result = [...items]; const target = index + offset; if (target >= 0 && target < result.length) [result[index], result[target]] = [result[target], result[index]]; return result; });
  const save = async () => { setSaving(true); setMessage(""); try { const r = await fetch("/api/admin/about", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, members }) }); const result = await r.json(); setMessage(r.ok ? "تغییرات ذخیره شد." : result.error || "ذخیره ناموفق بود."); } catch { setMessage("ارتباط با سرور برقرار نشد."); } finally { setSaving(false); } };
  if (loading) return <AdminShell title="درباره ما"><p>در حال دریافت اطلاعات...</p></AdminShell>;
  return <AdminShell title="درباره ما" description="معرفی مجموعه و اعضای تیم">
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-4 rounded-2xl border border-border bg-card p-6"><h2 className="font-semibold">معرفی مجموعه</h2><label className="block text-sm">عنوان<input className={`${input} mt-2`} value={data.title} onChange={e => setData({ ...data, title: e.target.value })} /></label><label className="block text-sm">زیرعنوان<input className={`${input} mt-2`} value={data.subtitle} onChange={e => setData({ ...data, subtitle: e.target.value })} /></label><MarkdownEditor value={data.content} onChange={content => setData({ ...data, content })} rows={10} folder="about" label="متن معرفی" /></div>
      <div className="flex items-center justify-between gap-4"><div><h2 className="font-semibold">اعضای تیم</h2><p className="mt-1 text-sm text-muted-foreground">اطلاعات و ترتیب نمایش کارت‌ها را مدیریت کنید.</p></div><button type="button" onClick={() => setMembers([...members, { name: "", role: "", image: "", bio: "", links: [] }])} className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm"><Plus className="h-4 w-4" /> افزودن عضو</button></div>
      {members.map((member, index) => <div key={index} className="space-y-4 rounded-2xl border border-border bg-card p-6"><div className="flex items-center justify-between"><h3 className="font-semibold">عضو {index + 1}</h3><div className="flex gap-2"><button type="button" aria-label="انتقال به بالا" disabled={index === 0} onClick={() => move(index, -1)} className="rounded-lg border border-border p-2 disabled:opacity-30"><ArrowUp className="h-4 w-4" /></button><button type="button" aria-label="انتقال به پایین" disabled={index === members.length - 1} onClick={() => move(index, 1)} className="rounded-lg border border-border p-2 disabled:opacity-30"><ArrowDown className="h-4 w-4" /></button><button type="button" aria-label="حذف عضو" onClick={() => setMembers(members.filter((_, i) => i !== index))} className="rounded-lg border border-border p-2 text-red-500"><Trash2 className="h-4 w-4" /></button></div></div>
        <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm">نام و نام خانوادگی<input className={`${input} mt-2`} value={member.name} onChange={e => update(index, { name: e.target.value })} /></label><label className="text-sm">سمت یا تخصص<input className={`${input} mt-2`} value={member.role} onChange={e => update(index, { role: e.target.value })} /></label></div>
        <ImageUpload value={member.image} onChange={image => update(index, { image })} folder="team" label="تصویر عضو" aspect="square" />
        <label className="block text-sm">معرفی و رزومه<textarea className={`${input} mt-2`} rows={4} value={member.bio} onChange={e => update(index, { bio: e.target.value })} /></label>
        <div className="space-y-3"><div className="flex items-center justify-between"><span className="text-sm font-medium">لینک‌ها</span><button type="button" onClick={() => update(index, { links: [...member.links, { label: "", url: "" }] })} className="text-sm text-violet-500">افزودن لینک</button></div>{member.links.map((link, j) => <div key={j} className="flex flex-wrap gap-2"><input aria-label="عنوان لینک" placeholder="عنوان، مانند لینکدین" className={`${input} flex-1`} value={link.label} onChange={e => update(index, { links: member.links.map((l, k) => k === j ? { ...l, label: e.target.value } : l) })} /><input aria-label="نشانی لینک" placeholder="https://" dir="ltr" className={`${input} flex-1`} value={link.url} onChange={e => update(index, { links: member.links.map((l, k) => k === j ? { ...l, url: e.target.value } : l) })} /><button type="button" aria-label="حذف لینک" onClick={() => update(index, { links: member.links.filter((_, k) => k !== j) })} className="p-2 text-red-500"><Trash2 className="h-4 w-4" /></button></div>)}</div>
      </div>)}
      {message && <p role="status" className="text-sm">{message}</p>}<button onClick={save} disabled={saving} className="flex items-center gap-2 rounded-xl bg-foreground px-6 py-3 font-medium text-background disabled:opacity-50"><Save className="h-5 w-5" />{saving ? "در حال ذخیره..." : "ذخیره تغییرات"}</button>
    </div>
  </AdminShell>;
}
