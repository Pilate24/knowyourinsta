"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Brain, Zap, Shield, TrendingUp, Users, BarChart2 } from "lucide-react";

const STEPS = [
  { icon: Brain,      label: "Fetching public profile data…",    color: "#00d4ff" },
  { icon: Users,      label: "Analyzing audience demographics…",  color: "#8b5cf6" },
  { icon: BarChart2,  label: "Calculating engagement metrics…",   color: "#00d4ff" },
  { icon: TrendingUp, label: "Running growth prediction model…",  color: "#8b5cf6" },
  { icon: Shield,     label: "Detecting audience quality…",       color: "#ff006e" },
  { icon: Zap,        label: "Generating AI recommendations…",    color: "#00d4ff" },
];

export default function AnalyzingLoader({
  username,
  onDone,
}: {
  username: string;
  onDone: () => void;
}) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const TOTAL_MS = 3400;
    const start = Date.now();

    const prog = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / TOTAL_MS) * 100, 100);
      setProgress(pct);
      setStep(Math.min(Math.floor((pct / 100) * STEPS.length), STEPS.length - 1));
      if (pct >= 100) {
        clearInterval(prog);
        setTimeout(onDone, 300);
      }
    }, 30);

    return () => clearInterval(prog);
  }, [onDone]);

  const current = STEPS[step];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: "rgba(5,5,5,0.97)" }}
    >
      {/* Scan line effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="scan-line" />
      </div>

      {/* Outer ring */}
      <div className="relative mb-10">
        <div
          className="spin-anim"
          style={{
            width: 140, height: 140,
            border: "2px solid transparent",
            borderTopColor: "#00d4ff",
            borderRightColor: "#8b5cf6",
            borderRadius: "50%",
          }}
        />
        <div
          className="absolute inset-4 spin-anim"
          style={{
            border: "1.5px solid transparent",
            borderBottomColor: "#ff006e",
            borderLeftColor: "#8b5cf6",
            borderRadius: "50%",
            animationDirection: "reverse",
            animationDuration: "1.5s",
          }}
        />
        {/* Center icon */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ color: current.color, transition: "color 0.4s" }}
        >
          <current.icon size={36} />
        </div>
      </div>

      {/* Username */}
      <p className="hf text-2xl font-bold mb-2" style={{ color: "#fff" }}>
        @{username}
      </p>
      <p style={{ color: "rgba(255,255,255,.4)", fontSize: 13 }} className="mb-8">
        Analyzing Instagram profile with AI
      </p>

      {/* Step label */}
      <motion.p
        key={step}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ color: current.color, fontSize: 14, fontWeight: 500, marginBottom: 24 }}
      >
        {current.label}
      </motion.p>

      {/* Progress bar */}
      <div
        style={{
          width: 320, height: 4, background: "rgba(255,255,255,.08)",
          borderRadius: 4, overflow: "hidden",
        }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg,#00d4ff,#8b5cf6,#ff006e)",
            width: `${progress}%`,
            transition: "width 0.1s linear",
          }}
        />
      </div>

      <p style={{ color: "rgba(255,255,255,.3)", fontSize: 12, marginTop: 10 }}>
        {Math.round(progress)}% complete
      </p>

      {/* Step indicators */}
      <div className="flex gap-2 mt-8">
        {STEPS.map((s, i) => (
          <div
            key={i}
            style={{
              width: 8, height: 8, borderRadius: "50%",
              background: i <= step ? s.color : "rgba(255,255,255,.1)",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
