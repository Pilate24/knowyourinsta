"use client";

import { motion } from "framer-motion";
import { Zap, Globe, MessageCircle, Share2, Link, ArrowRight } from "lucide-react";

const footerLinks = {
  Product:   [{ label:"Features",href:"#features"},{label:"Dashboard",href:"#dashboard"},{label:"AI Insights",href:"#insights"},{label:"Pricing",href:"#pricing"},{label:"Changelog",href:"#"}],
  Resources: [{ label:"Documentation",href:"#"},{label:"API Reference",href:"#"},{label:"Blog",href:"#"},{label:"Case Studies",href:"#"},{label:"Status",href:"#"}],
  Company:   [{ label:"About",href:"#"},{label:"Careers",href:"#"},{label:"Press",href:"#"},{label:"Partners",href:"#"},{label:"Contact",href:"#"}],
  Legal:     [{ label:"Privacy",href:"#"},{label:"Terms",href:"#"},{label:"Cookies",href:"#"},{label:"GDPR",href:"#"},{label:"Compliance",href:"#"}],
};

const socials = [
  { icon: MessageCircle, href:"#", label:"Twitter" },
  { icon: Share2,        href:"#", label:"Instagram" },
  { icon: Link,          href:"#", label:"LinkedIn" },
  { icon: Globe,         href:"#", label:"GitHub" },
];

export default function Footer({ onAnalyze }: { onAnalyze?: () => void }) {
  return (
    <footer style={{ position:"relative", borderTop:"1px solid rgba(255,255,255,.06)" }}>
      {/* Top gradient line */}
      <div style={{position:"absolute",top:0,left:0,right:0,height:1,background:"linear-gradient(90deg,transparent,rgba(139,92,246,.5),transparent)"}}/>

      {/* CTA banner */}
      <motion.div
        initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
        style={{maxWidth:1100,margin:"0 auto",padding:"64px 20px 32px"}}
      >
        <div style={{
          borderRadius:24, padding:"48px 36px", textAlign:"center",
          background:"rgba(139,92,246,.06)",
          border:"1px solid rgba(139,92,246,.2)",
          position:"relative", overflow:"hidden",
        }}>
          <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 0%,rgba(139,92,246,.12),transparent 70%)",pointerEvents:"none"}}/>
          <div style={{position:"relative"}}>
            <p style={{fontSize:11,color:"#00d4ff",letterSpacing:".12em",textTransform:"uppercase",fontWeight:600,marginBottom:12}}>
              Start Today · Free 14-Day Trial
            </p>
            <h2 className="hf" style={{fontSize:"clamp(24px,4vw,36px)",fontWeight:900,color:"#fff",marginBottom:12}}>
              Ready to <span className="g-text">Know More?</span>
            </h2>
            <p style={{fontSize:14,color:"rgba(255,255,255,.45)",marginBottom:28,maxWidth:480,margin:"0 auto 28px"}}>
              Join 10,000+ marketers, creators, and brands already using KnowYourInsta.
            </p>
            <button
              id="footer-cta"
              onClick={onAnalyze}
              style={{
                display:"inline-flex",alignItems:"center",gap:8,
                padding:"14px 32px",borderRadius:12,fontWeight:600,fontSize:14,
                background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",
                color:"#fff",border:"none",cursor:"pointer",fontFamily:"inherit",
                transition:"opacity .2s, transform .1s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.opacity=".9";e.currentTarget.style.transform="scale(1.02)";}}
              onMouseLeave={e=>{e.currentTarget.style.opacity="1";e.currentTarget.style.transform="scale(1)";}}
            >
              Analyze Your First Profile <ArrowRight size={15}/>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Links */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px 32px"}}>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr",gap:32,marginBottom:40}}
          className="grid-footer"
        >
          {/* Brand */}
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
              <div style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Zap size={15} color="#fff"/>
              </div>
              <span className="hf" style={{fontSize:15,fontWeight:700,color:"#fff"}}>
                <span style={{background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Know</span>YourInsta
              </span>
            </div>
            <p style={{fontSize:13,color:"rgba(255,255,255,.38)",lineHeight:1.65,maxWidth:220,marginBottom:16}}>
              The most advanced AI Instagram intelligence platform.
            </p>
            <div style={{display:"flex",gap:8}}>
              {socials.map((s,i)=>(
                <a key={i} href={s.href} aria-label={s.label}
                  style={{
                    width:32,height:32,borderRadius:8,
                    background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.08)",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    transition:"all .2s",textDecoration:"none",color:"rgba(255,255,255,.5)",
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,.1)";e.currentTarget.style.color="#fff";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,.05)";e.currentTarget.style.color="rgba(255,255,255,.5)";}}
                >
                  <s.icon size={13}/>
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([section,links])=>(
            <div key={section}>
              <p style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"rgba(255,255,255,.28)",marginBottom:14}}>{section}</p>
              <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:9}}>
                {links.map((l,i)=>(
                  <li key={i}>
                    <a href={l.href}
                      style={{fontSize:13,color:"rgba(255,255,255,.48)",textDecoration:"none",transition:"color .2s"}}
                      onMouseEnter={e=>e.currentTarget.style.color="#fff"}
                      onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.48)"}
                    >{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{paddingTop:20,borderTop:"1px solid rgba(255,255,255,.05)",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
          <p style={{fontSize:12,color:"rgba(255,255,255,.22)"}}>© 2026 KnowYourInsta. All rights reserved.</p>
          <p style={{fontSize:12,color:"rgba(255,255,255,.22)"}}>Built with <span style={{color:"#ff006e"}}>♥</span> using Next.js, Three.js & AI</p>
        </div>
      </div>
    </footer>
  );
}
