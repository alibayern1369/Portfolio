import Link from "next/link";
import { ArrowDownLeft, ArrowLeft, Code2, Layers3, Sparkles } from "lucide-react";
import type { Profile } from "@/types";

export function Hero({ profile, description }: { profile: Profile; description?: string }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(139,92,246,0.12),transparent_45%),radial-gradient(ellipse_at_10%_80%,rgba(6,182,212,0.09),transparent_40%)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-2 text-sm text-violet-600 dark:text-violet-300"><Sparkles className="h-4 w-4" /> استودیو طراحی و توسعه دیجیتال</span>
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.4] tracking-tight sm:text-5xl md:text-6xl">{profile.heroHeadline[0] || "ایده‌های شما،"}<span className="gradient-text mt-2 block">{profile.heroHeadline[1] || "تجربه‌های ماندگار"}</span></h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">{description || profile.heroDescription || "در کیش لند وب، از ایده تا اجرا کنار شما هستیم تا تجربه‌های دیجیتال کاربردی و ماندگار بسازیم."}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80">شروع همکاری <ArrowLeft className="h-4 w-4" /></Link>
            <Link href="/projects" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-card px-7 py-3 text-sm font-medium transition-colors hover:bg-secondary">مشاهده پروژه‌ها <ArrowDownLeft className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
          <div className="absolute inset-8 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="relative rounded-[2rem] border border-border bg-card/80 p-6 shadow-xl backdrop-blur-sm sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-5"><span className="text-sm font-semibold">از ایده تا محصول</span><span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-violet-400" /><i className="h-2 w-2 rounded-full bg-cyan-400" /><i className="h-2 w-2 rounded-full bg-emerald-400" /></span></div>
            <div className="space-y-3 pt-6">{[[Layers3, "طراحی تجربه", "زیبا، روشن و کاربرمحور"], [Code2, "توسعه محصول", "کاربردی، سریع و قابل اعتماد"], [Sparkles, "رشد و همراهی", "کنار شما در مسیر پیشرفت"]].map(([Icon, title, text]) => { const ItemIcon = Icon as typeof Layers3; return <div key={title as string} className="flex items-center gap-4 rounded-2xl border border-border bg-background/70 p-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500"><ItemIcon className="h-5 w-5" /></span><div><h2 className="font-semibold">{title as string}</h2><p className="mt-1 text-sm text-muted-foreground">{text as string}</p></div></div>; })}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
