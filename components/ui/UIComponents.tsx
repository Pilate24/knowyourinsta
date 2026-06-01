"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

/* ── Animated Counter ── */
export function AnimatedCounter({ value, suffix="", prefix="", duration=2 }: { value:number; suffix?:string; prefix?:string; duration?:number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null!);
  const inView = useInView(ref, { once:true });

  useEffect(() => {
    if (!inView) return;
    let start: number;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts-start)/(duration*1000),1);
      const eased = 1-Math.pow(1-p,3);
      setCount(Math.floor(eased*value));
      if (p<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

/* ── Section Label badge ── */
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display:"flex", justifyContent:"center", marginBottom:14 }}>
      <span style={{
        display:"inline-flex", alignItems:"center", gap:7,
        padding:"6px 16px", borderRadius:40,
        border:"1px solid rgba(0,212,255,.2)",
        background:"rgba(0,212,255,.06)",
        fontSize:11, fontWeight:600, letterSpacing:".1em", textTransform:"uppercase", color:"#00d4ff",
      }}>
        <span style={{ width:6, height:6, borderRadius:"50%", background:"#00d4ff", display:"inline-block", animation:"glowPulse 2s ease-in-out infinite" }}/>
        {children}
      </span>
    </div>
  );
}

/* ── Section Title ── */
export function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div style={{ textAlign:"center", marginBottom:56 }}>
      {children}
      {subtitle && (
        <p style={{ marginTop:14, fontSize:15, color:"rgba(255,255,255,.46)", maxWidth:560, margin:"14px auto 0", lineHeight:1.7 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
