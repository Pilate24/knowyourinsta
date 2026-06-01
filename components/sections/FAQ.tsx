"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SectionLabel, SectionTitle } from "@/components/ui/UIComponents";

const faqs = [
  {
    q: "What Instagram data does KnowYourInsta analyze?",
    a: "KnowYourInsta analyzes all publicly available Instagram data including follower counts, engagement metrics (likes, comments, saves, shares), posting patterns, hashtag usage, audience demographics, bio information, and content performance. We do not access private accounts or require Instagram login credentials.",
  },
  {
    q: "How accurate is the AI analysis?",
    a: "Our AI models are trained on millions of Instagram profiles and achieve 98%+ accuracy on verifiable metrics. Growth predictions are validated on historical data and show 91% accuracy within a 10% margin over 90-day forecasting windows. All AI insights are clearly labeled with confidence scores.",
  },
  {
    q: "Does KnowYourInsta violate Instagram's Terms of Service?",
    a: "No. KnowYourInsta only accesses publicly available data — the same information visible to any user visiting a public profile. We comply fully with Meta's platform policies and all applicable data protection regulations including GDPR and CCPA.",
  },
  {
    q: "How long does it take to analyze a profile?",
    a: "Most profile analyses complete within 15–45 seconds. Comprehensive reports including deep audience analysis, growth predictions, and competitor benchmarking may take up to 2 minutes for accounts with very large followings (10M+).",
  },
  {
    q: "Can I track private Instagram accounts?",
    a: "No. KnowYourInsta is designed exclusively for analyzing public Instagram profiles. We respect user privacy and do not attempt to access private account data under any circumstances.",
  },
  {
    q: "What is the Influencer Score and how is it calculated?",
    a: "The Influencer Score (0–100) is our proprietary composite metric that evaluates reach authenticity, engagement quality, audience demographics, content consistency, niche authority, and growth trajectory. It gives brands a single reliable number to compare influencer value across categories.",
  },
  {
    q: "Do you offer an API for developers?",
    a: "Yes! Enterprise plan subscribers get full REST API access with comprehensive documentation, SDKs for Python, Node.js, and Go, and dedicated technical support. Custom API plans are available for high-volume use cases. Contact our sales team for details.",
  },
  {
    q: "Can I export reports as PDF?",
    a: "Yes. All plans include PDF report export. Professional and Enterprise plans unlock branded PDF reports, CSV data exports, and the ability to schedule automated reports delivered to your inbox on a daily, weekly, or monthly basis.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      <button
        id={`faq-item-${index}`}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-white/3 transition-colors duration-200"
      >
        <span
          className="text-base font-semibold text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} className="text-white/40" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 pt-0">
              <div className="w-full h-px bg-white/5 mb-4" />
              <p className="text-sm text-white/55 leading-relaxed">{faq.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative section-padding">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionLabel>Frequently Asked Questions</SectionLabel>
          <SectionTitle subtitle="Everything you need to know about KnowYourInsta.">
            <h2
              className="text-4xl sm:text-5xl font-black text-white"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Got{" "}
              <span className="gradient-text">Questions?</span>
            </h2>
          </SectionTitle>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>

        {/* Contact note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <p className="text-sm text-white/40">
            Still have questions?{" "}
            <a
              href="mailto:hello@knowyourinsta.com"
              className="text-[#00d4ff] hover:underline"
            >
              Contact our team
            </a>{" "}
            — we respond within 2 hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
