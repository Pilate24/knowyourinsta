"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Users, Heart, BarChart2 } from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/ui/UIComponents";

const profiles = [
  {
    handle: "@natgeo",
    name: "National Geographic",
    emoji: "🌍",
    color: "#00d4ff",
    metrics: {
      followers: "280M",
      engagement: "4.8%",
      growth: "+2.1%",
      aiScore: 94,
      audienceQuality: 92,
      postFreq: "14/wk",
    },
  },
  {
    handle: "@bbcearth",
    name: "BBC Earth",
    emoji: "🌱",
    color: "#8b5cf6",
    metrics: {
      followers: "18.2M",
      engagement: "3.9%",
      growth: "+1.4%",
      aiScore: 86,
      audienceQuality: 88,
      postFreq: "10/wk",
    },
  },
  {
    handle: "@discoverymag",
    name: "Discovery",
    emoji: "🔭",
    color: "#ff006e",
    metrics: {
      followers: "6.8M",
      engagement: "2.7%",
      growth: "+0.8%",
      aiScore: 78,
      audienceQuality: 80,
      postFreq: "7/wk",
    },
  },
];

const compareRows = [
  { key: "followers", label: "Followers", icon: Users },
  { key: "engagement", label: "Engagement Rate", icon: Heart },
  { key: "growth", label: "Monthly Growth", icon: TrendingUp },
  { key: "aiScore", label: "AI Score", icon: BarChart2, isBar: true, max: 100 },
  { key: "audienceQuality", label: "Audience Quality", icon: BarChart2, isBar: true, max: 100 },
  { key: "postFreq", label: "Post Frequency", icon: BarChart2 },
];

export default function CompetitorAnalysis() {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true });

  return (
    <section id="competitor" className="relative section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel>Competitor Intelligence</SectionLabel>
          <SectionTitle subtitle="See exactly how any account stacks up against competitors across every meaningful metric.">
            <h2
              className="text-4xl sm:text-5xl font-black text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Compare &{" "}
              <span className="gradient-text">Dominate</span>
            </h2>
          </SectionTitle>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl overflow-hidden border border-white/8"
        >
          {/* Profile headers */}
          <div className="grid grid-cols-4 gap-0">
            <div className="p-6 border-r border-white/5">
              <p className="text-xs text-white/30 uppercase tracking-wider">Metrics</p>
            </div>
            {profiles.map((profile, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: -20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className={`p-6 text-center border-r border-white/5 last:border-0 ${
                  i === 0 ? "bg-[#00d4ff]/4" : ""
                }`}
              >
                <div className="text-3xl mb-2">{profile.emoji}</div>
                <p
                  className="text-sm font-bold text-white mb-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {profile.name}
                </p>
                <p className="text-xs" style={{ color: profile.color }}>
                  {profile.handle}
                </p>
                {i === 0 && (
                  <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full bg-[#00d4ff]/15 text-[#00d4ff] font-semibold">
                    ★ Top Performer
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Rows */}
          {compareRows.map((row, ri) => (
            <div
              key={ri}
              className="grid grid-cols-4 border-t border-white/5 hover:bg-white/2 transition-colors duration-200"
            >
              {/* Label */}
              <div className="p-5 flex items-center gap-2 border-r border-white/5">
                <row.icon size={13} className="text-white/30" />
                <span className="text-xs text-white/50">{row.label}</span>
              </div>

              {/* Values */}
              {profiles.map((profile, pi) => {
                const rawValue = profile.metrics[row.key as keyof typeof profile.metrics];
                const isBar = row.isBar;
                const numVal = typeof rawValue === "number" ? rawValue : 0;

                return (
                  <div
                    key={pi}
                    className={`p-5 flex items-center justify-center border-r border-white/5 last:border-0 ${
                      pi === 0 ? "bg-[#00d4ff]/3" : ""
                    }`}
                  >
                    {isBar ? (
                      <div className="w-full flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: profile.color }}
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${numVal}%` } : {}}
                            transition={{
                              duration: 1,
                              delay: ri * 0.05 + pi * 0.08,
                            }}
                          />
                        </div>
                        <span
                          className="text-xs font-bold w-8 text-right"
                          style={{ color: profile.color }}
                        >
                          {numVal}
                        </span>
                      </div>
                    ) : (
                      <span
                        className="text-sm font-bold"
                        style={{ color: pi === 0 ? profile.color : "rgba(255,255,255,0.7)" }}
                      >
                        {rawValue}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </motion.div>

        {/* Audience overlap note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 glass-card rounded-2xl p-5 border border-[#8b5cf6]/20"
        >
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#8b5cf6]" />
              <span className="text-white/60">
                <strong className="text-white">Audience Overlap:</strong> 34% of @bbcearth followers also follow @natgeo
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#00d4ff]" />
              <span className="text-white/60">
                <strong className="text-white">Unique to @natgeo:</strong> 189M followers not reachable via competitors
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
