"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/ui/UIComponents";

const testimonials = [
  {
    name: "Sophia Chen",
    role: "Digital Marketing Director",
    company: "TechFlow Agency",
    avatar: "SC",
    avatarColor: "#00d4ff",
    rating: 5,
    text: "KnowYourInsta completely transformed how we pitch influencer campaigns. The AI Score and Audience Quality metrics helped us avoid fake-follower traps — saving us $80K in one quarter alone.",
  },
  {
    name: "Marcus Rivera",
    role: "Influencer & Content Creator",
    company: "1.2M followers",
    avatar: "MR",
    avatarColor: "#8b5cf6",
    rating: 5,
    text: "I finally understand why certain posts perform 10× better than others. The AI recommendations told me to post more Reels on Tuesdays — my engagement jumped from 3.2% to 5.8% in just 3 weeks.",
  },
  {
    name: "Priya Sharma",
    role: "Brand Partnerships Manager",
    company: "Lumina Cosmetics",
    avatar: "PS",
    avatarColor: "#ff006e",
    rating: 5,
    text: "We evaluated 200+ influencers using KnowYourInsta before our campaign launch. The Brand Collaboration Score and audience demographic data were spot-on. Best ROI tool in our stack.",
  },
  {
    name: "James O'Brien",
    role: "Social Media Strategist",
    company: "GrowthStack Co.",
    avatar: "JO",
    avatarColor: "#00d4ff",
    rating: 5,
    text: "The competitor analysis feature is insane. We discovered our top competitor had a 42% fake follower rate — data that completely changed our client's strategy. Priceless insight.",
  },
  {
    name: "Yuki Tanaka",
    role: "E-Commerce Founder",
    company: "Kyoto Style",
    avatar: "YT",
    avatarColor: "#8b5cf6",
    rating: 5,
    text: "Used KnowYourInsta to find micro-influencers in our niche. The audience overlap analysis identified 8 perfect partners with 60%+ audience alignment. Our collab ROAS hit 6.2×.",
  },
  {
    name: "Aisha Thompson",
    role: "Growth Lead",
    company: "Velocity Media",
    avatar: "AT",
    avatarColor: "#ff006e",
    rating: 5,
    text: "The growth prediction model accurately forecasted our client would reach 100K followers within 70 days. Actual: 67 days. This tool is frighteningly accurate. Absolutely essential.",
  },
];

function TestimonialCard({ t, i }: { t: (typeof testimonials)[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="glass-card rounded-2xl p-6 flex flex-col gap-4 cursor-default"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: t.rating }).map((_, si) => (
          <Star
            key={si}
            size={14}
            className="fill-current"
            style={{ color: t.avatarColor }}
          />
        ))}
      </div>

      {/* Quote */}
      <div className="relative">
        <Quote
          size={24}
          className="absolute -top-2 -left-1 opacity-10"
          style={{ color: t.avatarColor }}
        />
        <p className="text-sm text-white/65 leading-relaxed pl-2">
          {t.text}
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{
            background: `linear-gradient(135deg, ${t.avatarColor}40, ${t.avatarColor}20)`,
            border: `1px solid ${t.avatarColor}30`,
          }}
        >
          {t.avatar}
        </div>
        <div>
          <p
            className="text-sm font-semibold text-white"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {t.name}
          </p>
          <p className="text-xs text-white/40">
            {t.role} · {t.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel>Customer Stories</SectionLabel>
          <SectionTitle subtitle="Marketers, creators, and brands trust KnowYourInsta to make smarter Instagram decisions.">
            <h2
              className="text-4xl sm:text-5xl font-black text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Loved by{" "}
              <span className="gradient-text">10,000+ Users</span>
            </h2>
          </SectionTitle>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} t={t} i={i} />
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-10"
        >
          {[
            { label: "Average Rating", value: "4.9/5 ⭐" },
            { label: "Active Users", value: "10,000+" },
            { label: "Profiles Analyzed", value: "2M+" },
            { label: "Customer Satisfaction", value: "97%" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p
                className="text-2xl font-black gradient-text"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {stat.value}
              </p>
              <p className="text-xs text-white/40 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
