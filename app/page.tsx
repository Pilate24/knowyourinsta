"use client";

import dynamic from "next/dynamic";
import { Suspense, useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";

import Navbar     from "@/components/ui/Navbar";
import Hero       from "@/components/sections/Hero";
import Features   from "@/components/sections/Features";
import Dashboard  from "@/components/sections/Dashboard";
import ProfileIntelligence from "@/components/sections/ProfileIntelligence";
import AIInsights from "@/components/sections/AIInsights";
import CompetitorAnalysis from "@/components/sections/CompetitorAnalysis";
import Testimonials from "@/components/sections/Testimonials";
import Pricing    from "@/components/sections/Pricing";
import FAQ        from "@/components/sections/FAQ";
import Footer     from "@/components/sections/Footer";

import AnalyzingLoader from "@/components/sections/AnalyzingLoader";
import ProfileResult   from "@/components/sections/ProfileResult";

const WebGLScene = dynamic(() => import("@/components/three/WebGLScene"), {
  ssr: false,
  loading: () => null,
});

type AppState = "idle" | "loading" | "result";

export default function Home() {
  const [username, setUsername] = useState("");
  const [analyzed, setAnalyzed] = useState("");
  const [appState, setAppState] = useState<AppState>("idle");

  const handleAnalyze = useCallback(() => {
    const u = username.trim().replace(/^@/, "");
    if (!u) return;
    setAnalyzed(u);
    setAppState("loading");
    // scroll to top so loader is visible
    window.scrollTo({ top: 0 });
  }, [username]);

  const handleLoaderDone = useCallback(() => {
    setAppState("result");
  }, []);

  const handleClose = useCallback(() => {
    setAppState("idle");
    setAnalyzed("");
  }, []);

  return (
    <main style={{ position:"relative", minHeight:"100vh", background:"#050505", overflowX:"hidden" }}>

      {/* Film-grain noise */}
      <div className="noise" />

      {/* WebGL behind everything */}
      <Suspense fallback={null}>
        <WebGLScene />
      </Suspense>

      {/* Gradient veil so text stays readable */}
      <div style={{
        position:"fixed", inset:0, zIndex:1, pointerEvents:"none",
        background:"linear-gradient(180deg,rgba(5,5,5,.28) 0%,rgba(5,5,5,.55) 40%,rgba(5,5,5,.72) 100%)",
      }}/>

      {/* ── Landing content ── */}
      <div style={{ position:"relative", zIndex:10 }}>
        <Navbar onAnalyze={handleAnalyze}/>
        <Hero username={username} setUsername={setUsername} onAnalyze={handleAnalyze}/>

        {/* Sections with dark overlay so WebGL shows subtly behind */}
        {(["features","dashboard","profile-intelligence","insights","competitor","testimonials","pricing","faq","footer"] as const).map((_, i) => (
          <div key={i} style={{ position:"relative" }}>
            <div style={{ position:"absolute", inset:0, background:"rgba(5,5,5,.52)", pointerEvents:"none" }}/>
            {i === 0 && <Features />}
            {i === 1 && <Dashboard />}
            {i === 2 && <ProfileIntelligence />}
            {i === 3 && <AIInsights />}
            {i === 4 && <CompetitorAnalysis />}
            {i === 5 && <Testimonials />}
            {i === 6 && <Pricing />}
            {i === 7 && <FAQ />}
            {i === 8 && <Footer onAnalyze={handleAnalyze}/>}
          </div>
        ))}
      </div>

      {/* ── Overlays (loader + result) ── */}
      <AnimatePresence mode="wait">
        {appState === "loading" && (
          <AnalyzingLoader
            key="loader"
            username={analyzed}
            onDone={handleLoaderDone}
          />
        )}
        {appState === "result" && (
          <ProfileResult
            key="result"
            username={analyzed}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
