"use client";
import { CTA } from "@/components/cta";
import { type CtaConfig, type CtaContent, type CtaPage } from "@/lib/cta-config";
import { useState } from "react";
const pages: [CtaPage, string][] = [["home", "صفحه اصلی"], ["services", "خدمات"], ["about", "درباره ما"]];
const fields: [keyof CtaContent, string][] = [["title", "عنوان"], ["description", "توضیحات"], ["buttonText", "متن دکمه"], ["href", "لینک دکمه"], ["statusText", "متن وضعیت"]];
export function CtaEditor({ value, onChange }: { value: CtaConfig; onChange: (value: CtaConfig) => void }) {
  const [page, setPage] = useState<CtaPage>("home");
  return <div id="cta-content" className="space-y-5 rounded-2xl border border-border bg-card p-4 sm:p-6"><h2 className="font-bold">تنظیمات دعوت به همکاری</h2>
    <div className="flex flex-wrap gap-4">{([["enabled", "نمایش CTA"], ["showStatus", "نمایش نشانگر وضعیت"], ["accepting", "پذیرش پروژه جدید"], ["animations", "فعال‌سازی انیمیشن"]] as const).map(([key,label]) => <label key={key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value[key]} onChange={e => onChange({ ...value, [key]: e.target.checked })}/>{label}</label>)}</div>
    <div className="flex flex-wrap items-center gap-4"><span className="text-sm font-medium">صفحات نمایش:</span>{pages.map(([key,label]) => <label key={key} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={value.pages[key]} onChange={e => onChange({ ...value, pages: { ...value.pages, [key]: e.target.checked } })}/>{label}</label>)}<label className="flex items-center gap-2 text-sm">رنگ خطوط <input type="color" value={value.color} onChange={e => onChange({ ...value, color: e.target.value })}/></label></div>
    <h3 className="font-semibold">محتوای عمومی</h3><div className="grid gap-4 sm:grid-cols-2">{fields.map(([key,label]) => <label key={key} className="text-sm">{label}<input className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3" value={value[key]} onChange={e => onChange({ ...value, [key]: e.target.value })}/></label>)}</div>
    <h3 className="font-semibold">محتوای اختصاصی صفحه</h3><p className="text-sm text-muted-foreground">فیلد خالی از محتوای عمومی استفاده می‌کند.</p><select aria-label="انتخاب صفحه" className="rounded-xl border border-border bg-background p-3" value={page} onChange={e => setPage(e.target.value as CtaPage)}>{pages.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select><div className="grid gap-4 sm:grid-cols-2">{fields.map(([key,label]) => <label key={key} className="text-sm">{label}<input className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3" value={value.overrides[page]?.[key] || ""} onChange={e => onChange({ ...value, overrides: { ...value.overrides, [page]: { ...value.overrides[page], [key]: e.target.value } } })}/></label>)}</div>
    <h3 className="font-semibold">پیش‌نمایش {pages.find(([key]) => key === page)?.[1]}</h3><CTA config={value} page={page} preview />
  </div>;
}
