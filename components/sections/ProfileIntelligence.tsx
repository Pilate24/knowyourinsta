"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Clock,
  Hash,
  Smile,
  Target,
  TrendingUp,
  Lightbulb,
} from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/ui/UIComponents";

const profileData = {
  username: "@natgeo",
  handle: "National Geographic",
  bio: "Inspiring people to care about the planet since 1888.",
  avatar: "🌍",
  aiSummary:
    "A high-authority, nature and science-focused content creator with an exceptionally loyal and globally diverse audience. Content resonates strongly with 18-35 environmentally conscious demographics. Posting consistency is above-average. Prime candidate for premium brand partnerships in sustainability, travel, and education sectors.",
  metrics: [
    { label: "Content Niche Match", value: 96, color: "#00d4ff" },
    { label: "Posting Consistency", value: 91, color: "#8b5cf6" },
    { label: "Audience Authenticity", value: 94, color: "#ff006e" },
    { label: "Caption Quality", value: 88, color: "#00d4ff" },
    { label: "Hashtag Effectiveness", value: 82, color: "#8b5cf6" },
  ],
  topHashtags: [
    "#nature",
    "#wildlife",
    "#photography",
    "#earth",
    "#conservation",
    "#science",
    "#explore",
    "#animals",
  ],
  sentiments: [
    { label: "Positive", pct: 78, color: "#22c55e" },
    { label: "Neutral", pct: 17, color: "#64748b" },
    { label: "Negative", pct: 5, color: "#ef4444" },
  ],
  postTypes: [
    { label: "Images", pct: 52, color: "#00d4ff" },
    { label: "Reels", pct: 31, color: "#8b5cf6" },
    { label: "Carousels", pct: 17, color: "#ff006e" },
  ],
};

function MetricBar({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null!);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-white/60">{label}</span>
        <span className="font-bold" style={{ color }}>
          {value}/100
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function ProfileIntelligence() {
  return (
    <section id="profile-intelligence" className="relative section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel>AI Profile Intelligence</SectionLabel>
          <SectionTitle subtitle="Deep-dive analysis of any public Instagram profile, powered by multimodal AI.">
            <h2
              className="text-4xl sm:text-5xl font-black text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Beyond the{" "}
              <span className="gradient-text-purple">Surface Metrics</span>
            </h2>
          </SectionTitle>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Profile card + AI Summary */}
          <div className="space-y-6">
            {/* Profile card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6 border border-white/8"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff]/20 to-[#8b5cf6]/20 border-2 border-[#8b5cf6]/40 flex items-center justify-center text-3xl">
                  {profileData.avatar}
                </div>
                <div>
                  <p
                    className="text-lg font-bold text-white"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {profileData.handle}
                  </p>
                  <p className="text-sm text-[#00d4ff]">
                    {profileData.username}
                  </p>
                  <p className="text-xs text-white/40 mt-0.5">
                    {profileData.bio}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-[11px] text-white/30 uppercase tracking-wider mb-2">
                  <Lightbulb size={10} className="inline mr-1 text-[#8b5cf6]" />
                  AI-Generated Profile Summary
                </p>
                <p className="text-sm text-white/65 leading-relaxed">
                  {profileData.aiSummary}
                </p>
              </div>
            </motion.div>

            {/* Content metrics */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Target size={12} className="text-[#00d4ff]" />
                Content Intelligence Scores
              </p>
              {profileData.metrics.map((m, i) => (
                <MetricBar
                  key={i}
                  label={m.label}
                  value={m.value}
                  color={m.color}
                  delay={i * 0.12}
                />
              ))}
            </motion.div>
          </div>

          {/* Right: Hashtags, Sentiment, Content Mix */}
          <div className="space-y-6">
            {/* Hashtag cloud */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6"
            >
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Hash size={12} className="text-[#00d4ff]" />
                Top Performing Hashtags
              </p>
              <div className="flex flex-wrap gap-2">
                {profileData.topHashtags.map((tag, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="px-3 py-1.5 rounded-full text-xs font-medium border"
                    style={{
                      background:
                        i % 3 === 0
                          ? "rgba(0,212,255,0.08)"
                          : i % 3 === 1
                          ? "rgba(139,92,246,0.08)"
                          : "rgba(255,0,110,0.08)",
                      borderColor:
                        i % 3 === 0
                          ? "rgba(0,212,255,0.2)"
                          : i % 3 === 1
                          ? "rgba(139,92,246,0.2)"
                          : "rgba(255,0,110,0.2)",
                      color:
                        i % 3 === 0
                          ? "#00d4ff"
                          : i % 3 === 1
                          ? "#8b5cf6"
                          : "#ff006e",
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Sentiment analysis */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Smile size={12} className="text-[#ff006e]" />
                Comment Sentiment Analysis
              </p>
              {profileData.sentiments.map((s, i) => (
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-white/60">{s.label}</span>
                    <span style={{ color: s.color }}>{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: s.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.15 }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Content mix */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card rounded-2xl p-6"
            >
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4 flex items-center gap-2">
                <TrendingUp size={12} className="text-[#8b5cf6]" />
                Content Type Distribution
              </p>
              <div className="flex gap-2 h-3 rounded-full overflow-hidden mb-4">
                {profileData.postTypes.map((t, i) => (
                  <motion.div
                    key={i}
                    className="h-full rounded-full"
                    style={{ background: t.color }}
                    initial={{ flex: 0 }}
                    whileInView={{ flex: t.pct }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                {profileData.postTypes.map((t, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: t.color }}
                    />
                    <span className="text-xs text-white/50">
                      {t.label}{" "}
                      <span style={{ color: t.color }}>{t.pct}%</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-xl bg-white/3 border border-white/5">
                <div className="flex items-center gap-2 text-xs text-white/50">
                  <Clock size={11} className="text-[#00d4ff]" />
                  <span>
                    Best time to post:{" "}
                    <strong className="text-[#00d4ff]">
                      Tue & Thu, 6–8 PM EST
                    </strong>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
