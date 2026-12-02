"use client";
import { useState } from "react";
import { UserRound } from "lucide-react";
/* eslint-disable @next/next/no-img-element */
export function TeamImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
 const [failed, setFailed] = useState(false);
 return src && !failed ? <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className}/> : <span className="flex h-full w-full items-center justify-center text-foreground/30"><UserRound className="h-16 w-16" aria-hidden="true"/><span className="sr-only">{alt}</span></span>;
}
