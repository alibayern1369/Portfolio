"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { resolveCta, type CtaConfig, type CtaPage } from "@/lib/cta-config";
import "./cta.css";

export function CTA({ config, page, preview = false }: { config: CtaConfig; page: CtaPage; preview?: boolean }) {
  const reduced = useReducedMotion();
  const animated = config.animations && !reduced && !preview;
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [grid, setGrid] = useState({ x: 0, y: 0 });
  const button = useRef<HTMLAnchorElement>(null);
  const content = resolveCta(config, page);
  if (!preview && (!config.enabled || !config.pages[page])) return null;
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (!animated || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setGrid({ x: (e.clientX - rect.left - rect.width / 2) / 90, y: (e.clientY - rect.top - rect.height / 2) / 90 });
    const b = button.current?.getBoundingClientRect();
    if (b) { const x = e.clientX - (b.left + b.width / 2); const y = e.clientY - (b.top + b.height / 2); setOffset(Math.hypot(x, y) < 220 ? { x: x * .08, y: y * .08 } : { x: 0, y: 0 }); }
  };
  const reveal = (delay: number) => animated ? { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .2 }, transition: { duration: .65, delay } } : {};
  return <div dir="rtl" className={`signature-cta ${animated ? "is-animated" : ""}`} style={{ "--cta-accent": config.color, "--grid-x": `${grid.x}px`, "--grid-y": `${grid.y}px` } as CSSProperties} onMouseMove={move} onMouseLeave={() => { setOffset({ x: 0, y: 0 }); setGrid({ x: 0, y: 0 }); }}>
    <div className="signature-cta__grid" aria-hidden="true" />
    <svg className="signature-cta__ribbon" viewBox="0 0 900 440" fill="none" aria-hidden="true"><path d="M-100 400 C 130 80, 260 500, 485 220 S 790 -10, 1000 130"/><path d="M-100 420 C 130 100, 260 520, 485 240 S 790 10, 1000 150"/><path d="M-100 440 C 130 120, 260 540, 485 260 S 790 30, 1000 170"/></svg>
    <div className="signature-cta__layout"><div className="signature-cta__copy">
      {config.showStatus && <motion.p {...reveal(0)} className="signature-cta__status"><span className={config.accepting ? "is-open" : ""}/>{config.accepting ? content.statusText : "در حال حاضر پذیرش پروژه نداریم"}</motion.p>}
      <motion.h2 {...reveal(.08)}>{content.title}</motion.h2><motion.p {...reveal(.16)} className="signature-cta__description">{content.description}</motion.p>
    </div><motion.div {...reveal(.24)} className="signature-cta__action"><Link ref={button} href={content.href} className="signature-cta__button" style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}><ArrowUpLeft aria-hidden="true"/><span>{content.buttonText}</span></Link></motion.div></div>
    <div className="signature-cta__index" aria-hidden="true">KISH LAND WEB <span> / </span> LET’S CREATE</div>
  </div>;
}
