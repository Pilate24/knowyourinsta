"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";

const links = [
  { label:"Features",   href:"#features" },
  { label:"Dashboard",  href:"#dashboard" },
  { label:"AI Insights",href:"#insights" },
  { label:"Pricing",    href:"#pricing" },
  { label:"FAQ",        href:"#faq" },
];

export default function Navbar({ onAnalyze }: { onAnalyze?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navStyle: React.CSSProperties = {
    position:"fixed", top:0, left:0, right:0, zIndex:40,
    transition:"all .4s ease",
    background: scrolled ? "rgba(5,5,5,.75)" : "transparent",
    backdropFilter: scrolled ? "blur(24px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,.06)" : "1px solid transparent",
  };

  return (
    <motion.nav
      initial={{ y:-70, opacity:0 }}
      animate={{ y:0, opacity:1 }}
      transition={{ duration:.7, ease:[.16,1,.3,1] }}
      style={navStyle}
    >
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:64}}>

        {/* Logo */}
        <a href="#" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
          <div style={{
            width:32,height:32,borderRadius:9,
            background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",
            display:"flex",alignItems:"center",justifyContent:"center",
          }}>
            <Zap size={16} color="#fff"/>
          </div>
          <span className="hf" style={{fontSize:16,fontWeight:700,color:"#fff"}}>
            <span style={{background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Know</span>YourInsta
          </span>
        </a>

        {/* Desktop nav */}
        <div style={{display:"flex",alignItems:"center",gap:32}} className="hidden md:flex">
          {links.map(l=>(
            <a key={l.href} href={l.href}
              style={{fontSize:13.5,color:"rgba(255,255,255,.55)",textDecoration:"none",transition:"color .2s"}}
              onMouseEnter={e=>e.currentTarget.style.color="#fff"}
              onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.55)"}
            >{l.label}</a>
          ))}
        </div>

        {/* CTAs */}
        <div style={{display:"flex",alignItems:"center",gap:10}} className="hidden md:flex">
          <a href="#pricing" style={{fontSize:13,color:"rgba(255,255,255,.5)",textDecoration:"none",padding:"7px 14px",transition:"color .2s"}}
            onMouseEnter={e=>e.currentTarget.style.color="#fff"}
            onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.5)"}>
            Sign In
          </a>
          <button
            id="nav-cta"
            onClick={onAnalyze}
            style={{
              padding:"9px 18px",borderRadius:10,fontWeight:600,fontSize:13,
              background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",
              color:"#fff",border:"none",cursor:"pointer",fontFamily:"inherit",
              transition:"opacity .2s",
            }}
            onMouseEnter={e=>e.currentTarget.style.opacity=".88"}
            onMouseLeave={e=>e.currentTarget.style.opacity="1"}
          >
            Analyze Profile
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={()=>setOpen(!open)}
          style={{background:"none",border:"none",color:"rgba(255,255,255,.7)",cursor:"pointer",padding:4}}
        >
          {open ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}}
            exit={{opacity:0,height:0}} transition={{duration:.28}}
            style={{
              background:"rgba(5,5,5,.95)",borderBottom:"1px solid rgba(255,255,255,.06)",
              backdropFilter:"blur(24px)", overflow:"hidden",
            }}
          >
            <div style={{padding:"16px 20px",display:"flex",flexDirection:"column",gap:12}}>
              {links.map(l=>(
                <a key={l.href} href={l.href} onClick={()=>setOpen(false)}
                  style={{fontSize:15,color:"rgba(255,255,255,.65)",textDecoration:"none",padding:"6px 0"}}>
                  {l.label}
                </a>
              ))}
              <button
                onClick={()=>{ setOpen(false); onAnalyze?.(); }}
                style={{
                  marginTop:6,padding:"12px",borderRadius:10,fontWeight:600,
                  background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",
                  color:"#fff",border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:14,
                }}
              >
                Analyze Profile
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
