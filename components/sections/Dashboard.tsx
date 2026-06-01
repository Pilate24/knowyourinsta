"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  TrendingUp,
  Users,
  Heart,
  BarChart2,
  Star,
  ArrowUpRight,
} from "lucide-react";
import { SectionLabel, SectionTitle, AnimatedCounter } from "@/components/ui/UIComponents";

/* Animated SVG line chart */
function MiniLineChart({
  data,
  color,
}: {
  data: number[];
  color: string;
}) {
  const ref = useRef<SVGPathElement>(null!);
  const containerRef = useRef<HTMLDivElement>(null!);
  const inView = useInView(containerRef, { once: true });

  const W = 200;
  const H = 60;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / (max - min)) * H;
    return `${x},${y}`;
  });
  const d = `M ${pts.join(" L ")}`;

  return (
    <div ref={containerRef} className="w-full">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ height: 60 }}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Fill area */}
        <path
          d={`${d} L ${W},${H} L 0,${H} Z`}
          fill={`url(#grad-${color})`}
        />
        {/* Line */}
        <motion.path
          ref={ref}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
        />
      </svg>
    </div>
  );
}

/* Animated bar chart */
function BarChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true });
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div ref={ref} className="flex items-end gap-2 h-20">
      {data.map((item, i) => (
        <div key={i} className="flex flex-col items-center gap-1 flex-1">
          <motion.div
            className="w-full rounded-t-sm"
            style={{ background: color, opacity: 0.7 + (i / data.length) * 0.3 }}
            initial={{ height: 0 }}
            animate={inView ? { height: `${(item.value / max) * 64}px` } : {}}
            transition={{ duration: 0.8, delay: i * 0.1, ease: "backOut" }}
          />
          <span className="text-[9px] text-white/30">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

const metricsCards = [
  {
    title: "Followers",
    value: 284700,
    suffix: "",
    change: "+12.4%",
    positive: true,
    icon: Users,
    color: "#00d4ff",
    chartData: [120, 135, 142, 160, 155, 178, 195, 210, 225, 248, 265, 284],
  },
  {
    title: "Engagement Rate",
    value: 4.8,
    suffix: "%",
    change: "+0.7%",
    positive: true,
    icon: Heart,
    color: "#ff006e",
    chartData: [3.1, 3.4, 3.8, 3.5, 4.0, 4.2, 3.9, 4.4, 4.6, 4.5, 4.7, 4.8],
  },
  {
    title: "AI Score",
    value: 87,
    suffix: "/100",
    change: "+5 pts",
    positive: true,
    icon: Star,
    color: "#8b5cf6",
    chartData: [72, 74, 76, 75, 78, 79, 80, 82, 83, 84, 86, 87],
  },
  {
    title: "Avg. Reach",
    value: 42600,
    suffix: "",
    change: "+8.1%",
    positive: true,
    icon: TrendingUp,
    color: "#00d4ff",
    chartData: [28, 30, 32, 34, 31, 36, 38, 37, 40, 39, 41, 42.6],
  },
];

const demographicData = [
  { label: "18-24", value: 38 },
  { label: "25-34", value: 31 },
  { label: "35-44", value: 16 },
  { label: "45-54", value: 9 },
  { label: "55+", value: 6 },
];

const genderData = [
  { label: "Female", value: 62, color: "#ff006e" },
  { label: "Male", value: 33, color: "#00d4ff" },
  { label: "Other", value: 5, color: "#8b5cf6" },
];

const topCountries = [
  { country: "United States", flag: "🇺🇸", pct: 34 },
  { country: "India", flag: "🇮🇳", pct: 22 },
  { country: "United Kingdom", flag: "🇬🇧", pct: 11 },
  { country: "Canada", flag: "🇨🇦", pct: 8 },
  { country: "Australia", flag: "🇦🇺", pct: 6 },
];

export default function Dashboard() {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true });

  return (
    <section id="dashboard" className="relative section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Live Dashboard Preview</SectionLabel>
          <SectionTitle
            subtitle="A real-time analytics dashboard that surfaces what matters — instantly."
          >
            <h2
              className="text-4xl sm:text-5xl font-black text-white leading-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Your Analytics,{" "}
              <span className="gradient-text-blue">Reimagined</span>
            </h2>
          </SectionTitle>
        </motion.div>

        {/* Dashboard shell */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl overflow-hidden border border-white/8"
          style={{
            boxShadow:
              "0 0 0 1px rgba(0,212,255,0.08), 0 40px 80px rgba(0,0,0,0.6)",
          }}
        >
          {/* Dashboard header bar */}
          <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <div className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex items-center gap-2 ml-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#8b5cf6] flex items-center justify-center">
                  <BarChart2 size={12} className="text-white" />
                </div>
                <span className="text-xs text-white/60 font-mono">
                  @natgeo — KnowYourInsta Dashboard
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#00d4ff] bg-[#00d4ff]/10 px-2 py-0.5 rounded-full">
                ● Live
              </span>
              <span className="text-[10px] text-white/30 hidden sm:block">
                Last updated: Just now
              </span>
            </div>
          </div>

          {/* Dashboard body */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Metric cards */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {metricsCards.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="glass-card rounded-2xl p-4 group hover:border-white/15 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-[11px] text-white/40 uppercase tracking-wider">
                        {card.title}
                      </p>
                      <p
                        className="text-2xl font-black mt-1"
                        style={{
                          color: card.color,
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      >
                        <AnimatedCounter
                          value={card.value}
                          suffix={card.suffix}
                        />
                      </p>
                    </div>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: `${card.color}15` }}
                    >
                      <card.icon size={16} style={{ color: card.color }} />
                    </div>
                  </div>
                  <MiniLineChart
                    data={card.chartData}
                    color={card.color}
                  />
                  <div className="mt-2 flex items-center gap-1">
                    <ArrowUpRight size={12} className="text-emerald-400" />
                    <span className="text-[11px] text-emerald-400 font-semibold">
                      {card.change}
                    </span>
                    <span className="text-[10px] text-white/30 ml-1">
                      vs last month
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4">
              {/* Demographics */}
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-white/40 uppercase tracking-wider mb-4">
                  Age Demographics
                </p>
                <BarChart data={demographicData} color="#8b5cf6" />
              </div>

              {/* Gender */}
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">
                  Gender Split
                </p>
                {genderData.map((g, i) => (
                  <div key={i} className="mb-2">
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>{g.label}</span>
                      <span style={{ color: g.color }}>{g.value}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: g.color }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${g.value}%` } : {}}
                        transition={{ duration: 1, delay: i * 0.15 + 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Top Countries */}
              <div className="glass-card rounded-2xl p-5">
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">
                  Top Countries
                </p>
                <div className="space-y-2">
                  {topCountries.map((c, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-base">{c.flag}</span>
                      <div className="flex-1">
                        <div className="flex justify-between text-xs mb-0.5">
                          <span className="text-white/60">{c.country}</span>
                          <span className="text-[#00d4ff]">{c.pct}%</span>
                        </div>
                        <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-[#00d4ff] to-[#8b5cf6]"
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${c.pct}%` } : {}}
                            transition={{
                              duration: 1,
                              delay: i * 0.1 + 0.6,
                              ease: "easeOut",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
