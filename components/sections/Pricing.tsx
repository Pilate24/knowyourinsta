"use client";

import { motion } from "framer-motion";
import { Check, Zap, Star, Building2 } from "lucide-react";
import { useState } from "react";
import { SectionLabel, SectionTitle } from "@/components/ui/UIComponents";

const plans = [
  {
    id: "starter",
    name: "Starter",
    icon: Zap,
    color: "#00d4ff",
    monthlyPrice: 19,
    annualPrice: 15,
    desc: "Perfect for individual creators and small accounts exploring Instagram analytics.",
    features: [
      "10 profile analyses/month",
      "Audience demographics",
      "Engagement rate tracking",
      "Basic AI recommendations",
      "PDF report export",
      "7-day data history",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    icon: Star,
    color: "#8b5cf6",
    monthlyPrice: 79,
    annualPrice: 59,
    desc: "For marketers, agencies, and serious influencers who need deep intelligence.",
    features: [
      "100 profile analyses/month",
      "Full audience analytics",
      "Influencer scoring",
      "Competitor analysis (5 profiles)",
      "AI growth prediction",
      "Username history tracking",
      "Brand collaboration score",
      "Account health score",
      "90-day data history",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    icon: Building2,
    color: "#ff006e",
    monthlyPrice: 299,
    annualPrice: 229,
    desc: "For agencies and enterprises managing large-scale influencer programs.",
    features: [
      "Unlimited profile analyses",
      "Unlimited competitor tracking",
      "Full AI intelligence suite",
      "API access",
      "Custom reporting",
      "White-label reports",
      "Team accounts (10 seats)",
      "2-year data history",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="relative section-padding">
      {/* Accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#8b5cf6]/6 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel>Transparent Pricing</SectionLabel>
          <SectionTitle subtitle="Start free, scale as you grow. No hidden fees, no contracts.">
            <h2
              className="text-4xl sm:text-5xl font-black text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Simple,{" "}
              <span className="gradient-text-purple">Honest Pricing</span>
            </h2>
          </SectionTitle>
        </motion.div>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm ${!annual ? "text-white" : "text-white/40"}`}>
            Monthly
          </span>
          <button
            id="pricing-toggle"
            onClick={() => setAnnual(!annual)}
            className="relative w-14 h-7 rounded-full transition-colors duration-300"
            style={{ background: annual ? "#8b5cf6" : "rgba(255,255,255,0.1)" }}
          >
            <motion.div
              className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md"
              animate={{ left: annual ? "calc(100% - 24px)" : "4px" }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm ${annual ? "text-white" : "text-white/40"}`}>
            Annual
            <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
              Save 25%
            </span>
          </span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative glass-card rounded-3xl p-8 transition-all duration-300 ${
                plan.popular
                  ? "border-[#8b5cf6]/40 shadow-[0_0_40px_rgba(139,92,246,0.2)]"
                  : "border-white/8"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#8b5cf6] to-[#ff006e] text-white shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan icon + name */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${plan.color}15`,
                    border: `1px solid ${plan.color}30`,
                  }}
                >
                  <plan.icon size={20} style={{ color: plan.color }} />
                </div>
                <p
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {plan.name}
                </p>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    ${annual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-white/40 text-sm mb-2">/month</span>
                </div>
                {annual && (
                  <p className="text-xs text-emerald-400">
                    Billed annually · Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/yr
                  </p>
                )}
              </div>

              <p className="text-sm text-white/50 mb-6 leading-relaxed">{plan.desc}</p>

              {/* CTA */}
              <button
                id={`pricing-cta-${plan.id}`}
                className={`w-full py-3 rounded-xl text-sm font-semibold mb-6 transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-[#8b5cf6] to-[#ff006e] text-white hover:opacity-90"
                    : "border border-white/10 text-white hover:bg-white/5"
                }`}
              >
                {plan.cta}
              </button>

              {/* Features */}
              <ul className="space-y-2.5">
                {plan.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-2.5 text-sm text-white/60">
                    <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-white/30 mt-8"
        >
          All plans include a 14-day free trial · No credit card required · Cancel anytime
        </motion.p>
      </div>
    </section>
  );
}
