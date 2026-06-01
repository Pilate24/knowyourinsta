"use client";

import { motion } from "framer-motion";
import {
  Clock,
  TrendingUp,
  FileText,
  Users,
  Heart,
  Zap,
  ChevronRight,
} from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/ui/UIComponents";

const insights = [
  {
    icon: TrendingUp,
    category: "Growth Opportunity",
    color: "#00d4ff",
    title: "Reel content drives 3× more reach",
    body: "Your current Reels represent only 31% of posts, yet they generate 68% of total reach. Shifting to 50% Reels could add an estimated 45K new followers in 90 days.",
    tag: "High Impact",
    tagColor: "#22c55e",
  },
  {
    icon: Clock,
    category: "Posting Schedule",
    color: "#8b5cf6",
    title: "Best posting window: Tue 6–8 PM",
    body: "Analysis of 12 months of post data shows posts published Tuesday and Thursday between 6–8 PM EST receive 47% higher engagement than any other time slot.",
    tag: "Verified",
    tagColor: "#00d4ff",
  },
  {
    icon: FileText,
    category: "Content Strategy",
    color: "#ff006e",
    title: "Behind-the-scenes content performs best",
    body: "Your BTS and documentary-style posts achieve 5.9% engagement — 23% above your average. Increasing this content type to 30% of weekly posts is recommended.",
    tag: "AI Insight",
    tagColor: "#8b5cf6",
  },
  {
    icon: Users,
    category: "Audience Growth",
    color: "#00d4ff",
    title: "Collaborate with micro-influencers",
    body: "5 micro-influencers in the wildlife niche share 38% audience overlap with you. A cross-promotion campaign could drive 12K–18K new qualified followers.",
    tag: "Opportunity",
    tagColor: "#ff006e",
  },
  {
    icon: Heart,
    category: "Engagement Boost",
    color: "#8b5cf6",
    title: "Add a question to your captions",
    body: "Posts with a direct question in the caption receive 2.3× more comments. This alone can improve your engagement rate from 4.8% to an estimated 6.1%.",
    tag: "Quick Win",
    tagColor: "#22c55e",
  },
  {
    icon: Zap,
    category: "Viral Potential",
    color: "#ff006e",
    title: "3 upcoming content opportunities",
    body: "AI detected 3 trending topics in your niche with rising search volume. Creating content in the next 48 hours could tap into early-mover advantage.",
    tag: "Trending",
    tagColor: "#ff006e",
  },
];

function InsightCard({ insight, index }: { insight: (typeof insights)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group glass-card rounded-2xl p-6 flex flex-col gap-4 hover:border-white/15 transition-all duration-300"
      style={{
        boxShadow: `0 0 0 0 ${insight.color}00`,
      }}
      whileHover={{
        y: -4,
        boxShadow: `0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px ${insight.color}20`,
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${insight.color}15`, border: `1px solid ${insight.color}25` }}
        >
          <insight.icon size={18} style={{ color: insight.color }} />
        </div>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider"
          style={{
            background: `${insight.tagColor}15`,
            color: insight.tagColor,
            border: `1px solid ${insight.tagColor}25`,
          }}
        >
          {insight.tag}
        </span>
      </div>

      {/* Content */}
      <div>
        <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">
          {insight.category}
        </p>
        <h3
          className="text-base font-bold text-white mb-2 leading-snug"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {insight.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed">{insight.body}</p>
      </div>

      {/* CTA */}
      <button
        className="mt-auto flex items-center gap-1 text-xs font-semibold opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ color: insight.color }}
      >
        See Full Analysis
        <ChevronRight
          size={12}
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>
    </motion.div>
  );
}

export default function AIInsights() {
  return (
    <section id="insights" className="relative section-padding">
      {/* Subtle background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#8b5cf6]/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel>AI Recommendations</SectionLabel>
          <SectionTitle subtitle="The AI doesn't just show you data — it tells you exactly what to do next.">
            <h2
              className="text-4xl sm:text-5xl font-black text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Actionable{" "}
              <span className="gradient-text">AI Insights</span>
            </h2>
          </SectionTitle>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {insights.map((insight, i) => (
            <InsightCard key={i} insight={insight} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
