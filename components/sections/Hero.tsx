"use client";

import { motion } from "framer-motion";
import { Search, ArrowRight, TrendingUp, Users, Star, BarChart2, Zap } from "lucide-react";

const floatingCards = [
  { icon: TrendingUp, label: "Growth Rate",     value: "+127%", color: "#00d4ff", top: "14%", right: "5%" },
  { icon: Users,      label: "Audience Quality",value: "94/100",color: "#8b5cf6", top: "58%", right: "3%" },
  { icon: Star,       label: "Influencer Score",value: "8.7",   color: "#ff006e", bottom:"20%",left: "4%" },
  { icon: BarChart2,  label: "Engagement",      value: "4.8%",  color: "#00d4ff", top: "22%", left: "3%" },
];

export default function Hero({
  username,
  setUsername,
  onAnalyze,
}: {
  username: string;
  setUsername: (v: string) => void;
  onAnalyze: () => void;
}) {
  return (
    <section
      id="hero"
      style={{ minHeight:"100vh", position:"relative", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"120px 0 80px" }}
    >
      {/* Background overlays */}
      <div className="hero-glow" style={{position:"absolute",inset:0,pointerEvents:"none"}}/>
      <div className="grid-bg"   style={{position:"absolute",inset:0,pointerEvents:"none",opacity:.35}}/>

      {/* Floating stat cards — desktop only */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity:0, scale:.8 }}
          animate={{ opacity:1, scale:1 }}
          transition={{ delay:1.3+i*.18, ease:"backOut", duration:.6 }}
          style={{
            position:"absolute",
            top:card.top, right:card.right, bottom:card.bottom, left:card.left,
            display:"none",
          }}
          className="lg:!flex items-center gap-3 gc"
          // @ts-ignore
          style2={{}}
        >
          <motion.div
            animate={{ y:[0,-7,0] }}
            transition={{ duration:3+i, repeat:Infinity, ease:"easeInOut" }}
            style={{
              width:36,height:36,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",
              background:`${card.color}18`, border:`1px solid ${card.color}35`,
            }}
          >
            <card.icon size={15} style={{color:card.color}}/>
          </motion.div>
          <div>
            <p style={{fontSize:10,color:"rgba(255,255,255,.38)",textTransform:"uppercase",letterSpacing:".06em"}}>{card.label}</p>
            <p className="mf" style={{fontSize:15,fontWeight:700,color:card.color}}>{card.value}</p>
          </div>
        </motion.div>
      ))}

      {/* Main content */}
      <div style={{position:"relative",zIndex:10,textAlign:"center",maxWidth:880,margin:"0 auto",padding:"0 20px"}}>

        {/* Badge */}
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}} style={{display:"flex",justifyContent:"center",marginBottom:28}}>
          <span style={{
            display:"inline-flex",alignItems:"center",gap:8,
            padding:"7px 18px",borderRadius:40,
            border:"1px solid rgba(0,212,255,.22)",
            background:"rgba(0,212,255,.06)",
            fontSize:11,fontWeight:600,letterSpacing:".1em",textTransform:"uppercase",color:"#00d4ff",
          }}>
            <Zap size={11}/> AI-Powered Intelligence Platform
            <span style={{width:6,height:6,borderRadius:"50%",background:"#00d4ff",animation:"glowPulse 2s ease-in-out infinite"}}/>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.1}}
          className="hf"
          style={{fontSize:"clamp(38px,7vw,82px)",fontWeight:900,lineHeight:1.05,letterSpacing:"-.02em",marginBottom:20}}
        >
          <span style={{color:"#fff"}}>Know More Than</span><br/>
          <span className="g-text">Just Followers.</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.22}}
          style={{fontSize:"clamp(15px,2vw,18px)",color:"rgba(255,255,255,.52)",maxWidth:560,margin:"0 auto 36px",lineHeight:1.7}}
        >
          KnowYourInsta uses AI-powered analytics to uncover audience insights, engagement trends, and content performance for{" "}
          <span style={{color:"rgba(255,255,255,.82)"}}>any public Instagram account.</span>
        </motion.p>

        {/* Search bar */}
        <motion.div
          initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.38}}
          style={{display:"flex",gap:10,justifyContent:"center",maxWidth:520,margin:"0 auto 20px",flexWrap:"wrap"}}
        >
          <div style={{position:"relative",flex:1,minWidth:240}}>
            <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",color:"rgba(255,255,255,.32)"}}>@</span>
            <input
              id="hero-search"
              type="text"
              placeholder="Enter Instagram username…"
              value={username}
              onChange={e => setUsername(e.target.value.replace(/^@/,""))}
              onKeyDown={e => e.key === "Enter" && username.trim() && onAnalyze()}
              style={{
                width:"100%", padding:"14px 14px 14px 34px",
                borderRadius:12,
                background:"rgba(255,255,255,.06)",
                border:"1px solid rgba(255,255,255,.12)",
                color:"#fff", fontSize:14, outline:"none",
                transition:"border-color .2s",
                fontFamily:"inherit",
              }}
              onFocus={e => (e.target.style.borderColor = "rgba(0,212,255,.5)")}
              onBlur ={e => (e.target.style.borderColor = "rgba(255,255,255,.12)")}
            />
          </div>
          <button
            id="hero-analyze-btn"
            onClick={() => username.trim() && onAnalyze()}
            disabled={!username.trim()}
            style={{
              padding:"14px 22px",borderRadius:12,fontWeight:700,fontSize:14,
              background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",
              color:"#fff",border:"none",cursor:username.trim()?"pointer":"not-allowed",
              opacity:username.trim()?1:.5,
              display:"flex",alignItems:"center",gap:8,
              transition:"opacity .2s, transform .1s",
              fontFamily:"inherit",
            }}
            onMouseEnter={e=>{if(username.trim())(e.currentTarget.style.transform="scale(1.03)");}}
            onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";}}
          >
            <Search size={15}/> Analyze Profile
          </button>
        </motion.div>

        {/* Demo link */}
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:20}}>
          <button
            onClick={() => { setUsername("virat.kohli"); setTimeout(onAnalyze, 100); }}
            style={{
              display:"flex",alignItems:"center",gap:6,fontSize:13,
              color:"rgba(255,255,255,.45)",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",
            }}
            onMouseEnter={e=>e.currentTarget.style.color="#fff"}
            onMouseLeave={e=>e.currentTarget.style.color="rgba(255,255,255,.45)"}
          >
            Try Demo <ArrowRight size={13}/>
          </button>
          <span style={{color:"rgba(255,255,255,.18)",fontSize:12}}>|</span>
          <p style={{fontSize:12,color:"rgba(255,255,255,.3)"}}>
            <span style={{color:"#00d4ff"}}>10,000+</span> profiles analyzed today
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.8}}
          style={{marginTop:60,display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"32px 56px"}}
        >
          {[["2M+","Profiles Analyzed"],["98%","Data Accuracy"],["50+","AI Metrics"],["0s","Setup Time"]].map(([v,l],i)=>(
            <div key={i} style={{textAlign:"center"}}>
              <p className="hf g-text" style={{fontSize:"clamp(22px,3vw,30px)",fontWeight:900}}>{v}</p>
              <p style={{fontSize:12,color:"rgba(255,255,255,.38)",marginTop:4}}>{l}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{position:"absolute",bottom:28,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:6}}
        animate={{y:[0,7,0]}} transition={{duration:2,repeat:Infinity}}
      >
        <div style={{width:1,height:36,background:"linear-gradient(transparent,rgba(0,212,255,.5))"}}/>
        <div style={{width:4,height:4,borderRadius:"50%",background:"#00d4ff"}}/>
      </motion.div>
    </section>
  );
}
