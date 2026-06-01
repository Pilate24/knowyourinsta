"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import {
  X, TrendingUp, Users, Heart, Star, BarChart2,
  Hash, Clock, ArrowUpRight, Download, Share2,
  ShieldCheck, Award, Lightbulb, ChevronRight,
} from "lucide-react";

/* ── Deterministic "random" from string seed ── */
function seedRand(seed: string, index: number) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  h = (h + index * 2654435761) | 0;
  return ((h >>> 0) / 0xffffffff);
}

function makeProfile(username: string) {
  const s = (i: number) => seedRand(username.toLowerCase(), i);
  const followers = Math.round(s(1) * 4800000 + 12000);
  const engagement = +(s(2) * 7.5 + 1.2).toFixed(1);
  const aiScore    = Math.round(s(3) * 35 + 62);
  const quality    = Math.round(s(4) * 28 + 70);
  const growth     = +(s(5) * 12 + 0.5).toFixed(1);
  const infScore   = +(s(6) * 3 + 6.2).toFixed(1);
  const fake       = Math.round(s(7) * 15 + 3);
  const posts      = Math.round(s(8) * 2800 + 120);
  const following  = Math.round(s(9) * 3200 + 80);
  const avgLikes   = Math.round(followers * (engagement / 100) * (s(10) * 0.4 + 0.5));
  const avgComments= Math.round(avgLikes * (s(11) * 0.06 + 0.01));

  const niches = ["Lifestyle & Travel","Fashion & Beauty","Tech & Innovation","Food & Wellness","Sports & Fitness","Business & Finance","Photography","Entertainment"];
  const niche = niches[Math.floor(s(12) * niches.length)];

  const ages = [
    { label:"13-17", pct: Math.round(s(13)*8+2) },
    { label:"18-24", pct: Math.round(s(14)*25+20) },
    { label:"25-34", pct: Math.round(s(15)*20+22) },
    { label:"35-44", pct: Math.round(s(16)*14+10) },
    { label:"45-54", pct: Math.round(s(17)*8+4) },
    { label:"55+",   pct: Math.round(s(18)*5+2) },
  ];
  // normalize
  const total = ages.reduce((a,b) => a + b.pct, 0);
  ages.forEach(a => a.pct = Math.round(a.pct / total * 100));

  const countries = [
    { c:"🇮🇳 India",          pct: Math.round(s(19)*35+5) },
    { c:"🇺🇸 United States",  pct: Math.round(s(20)*25+5) },
    { c:"🇬🇧 United Kingdom", pct: Math.round(s(21)*10+3) },
    { c:"🇦🇪 UAE",            pct: Math.round(s(22)*8+2) },
    { c:"🇨🇦 Canada",         pct: Math.round(s(23)*6+2) },
  ];
  const ct = countries.reduce((a,b)=>a+b.pct,0);
  countries.forEach(c=>c.pct=Math.round(c.pct/ct*100));

  const female = Math.round(s(24)*40+30);
  const male   = Math.round((100-female)*0.92);
  const other  = 100-female-male;

  const insights = [
    `Posting more Reels could boost reach by up to ${Math.round(s(25)*90+40)}%.`,
    `Best time to post: ${["Mon","Tue","Wed","Thu","Fri"][Math.floor(s(26)*5)]} & ${["Sat","Sun","Thu","Fri"][Math.floor(s(27)*4)]} at ${Math.floor(s(28)*4+5)}–${Math.floor(s(29)*3+7)} PM IST.`,
    `Adding a question to captions increases comments by ~${Math.round(s(30)*130+50)}%.`,
    `${Math.round(s(31)*4+2)} competitor accounts share 30%+ audience overlap.`,
    `Estimated CPE for brand deals: ₹${Math.round(s(32)*8+2)}.${Math.round(s(33)*9)}–₹${Math.round(s(34)*12+8)} per engagement.`,
  ];

  const hashtags = ["#trending","#viral","#explore","#reels","#instagood","#photography","#lifestyle","#india"].slice(0, Math.round(s(35)*4+4));

  const chartData = Array.from({length:12},(_,i)=>{
    const base = followers * (0.7 + i*0.025);
    return Math.round(base + (s(36+i)-0.5)*base*0.08);
  });

  return {
    username, followers, engagement, aiScore, quality, growth, infScore, fake,
    posts, following, avgLikes, avgComments, niche, ages, countries,
    female, male, other, insights, hashtags, chartData,
  };
}

function fmt(n: number) {
  if (n >= 1_000_000) return (n/1_000_000).toFixed(1)+"M";
  if (n >= 1_000) return (n/1_000).toFixed(1)+"K";
  return n.toString();
}

/* Inline animated progress bar */
function Bar({ pct, color }: { pct:number; color:string }) {
  return (
    <div style={{height:6,background:"rgba(255,255,255,.07)",borderRadius:4,overflow:"hidden"}}>
      <motion.div
        initial={{width:0}}
        animate={{width:`${pct}%`}}
        transition={{duration:1,ease:"easeOut"}}
        style={{height:"100%",background:color,borderRadius:4}}
      />
    </div>
  );
}

/* Mini SVG line chart */
function MiniChart({ data, color }: { data:number[]; color:string }) {
  const W=220, H=48;
  const min=Math.min(...data), max=Math.max(...data);
  const pts = data.map((v,i)=>`${(i/(data.length-1))*W},${H-((v-min)/(max-min))*H}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:"100%",height:48}} preserveAspectRatio="none">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".3"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <motion.polyline
        points={pts}
        fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        initial={{pathLength:0}} animate={{pathLength:1}}
        transition={{duration:1.5,ease:"easeOut"}}
      />
    </svg>
  );
}

export default function ProfileResult({
  username,
  onClose,
}: {
  username: string;
  onClose: () => void;
}) {
  const p = makeProfile(username);
  const scrollRef = useRef<HTMLDivElement>(null!);

  const scoreColor = p.aiScore >= 80 ? "#22c55e" : p.aiScore >= 65 ? "#00d4ff" : "#f59e0b";

  return (
    <motion.div
      initial={{ opacity:0 }}
      animate={{ opacity:1 }}
      exit={{ opacity:0 }}
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ background:"rgba(5,5,5,.98)" }}
    >
      {/* Top bar */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-5 py-4"
        style={{
          background:"rgba(5,5,5,.9)",
          borderBottom:"1px solid rgba(255,255,255,.08)",
          backdropFilter:"blur(20px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div style={{width:10,height:10,borderRadius:"50%",background:"#22c55e",boxShadow:"0 0 8px #22c55e"}} />
          <span className="hf font-bold text-white">@{p.username}</span>
          <span style={{fontSize:11,color:"#00d4ff",background:"rgba(0,212,255,.1)",padding:"2px 8px",borderRadius:20}}>
            AI Analysis Complete
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            style={{
              display:"flex",alignItems:"center",gap:6,
              fontSize:12,color:"rgba(255,255,255,.5)",
              background:"rgba(255,255,255,.05)",
              border:"1px solid rgba(255,255,255,.08)",
              borderRadius:8,padding:"6px 12px",cursor:"pointer",
            }}
          >
            <Download size={13}/> Export PDF
          </button>
          <button
            onClick={onClose}
            style={{
              width:34,height:34,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
              background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.1)",cursor:"pointer",color:"#fff",
            }}
          >
            <X size={16}/>
          </button>
        </div>
      </div>

      <div ref={scrollRef} style={{maxWidth:1100,margin:"0 auto",padding:"32px 20px 80px"}}>

        {/* ── Row 1: Key metrics ── */}
        <motion.div
          initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.05}}
          style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:14,marginBottom:20}}
        >
          {[
            {label:"Followers",      val:fmt(p.followers),  icon:Users,      color:"#00d4ff"},
            {label:"Engagement",     val:p.engagement+"%",  icon:Heart,      color:"#ff006e"},
            {label:"AI Score",       val:p.aiScore+"/100",  icon:Star,       color:scoreColor},
            {label:"Influencer Sc.", val:p.infScore+"/10",  icon:Award,      color:"#8b5cf6"},
            {label:"Audience Qual.", val:p.quality+"/100",  icon:ShieldCheck,color:"#22c55e"},
            {label:"Growth/Month",   val:"+"+p.growth+"%",  icon:TrendingUp, color:"#00d4ff"},
          ].map((m,i)=>(
            <motion.div
              key={i}
              initial={{opacity:0,scale:.93}} animate={{opacity:1,scale:1}} transition={{delay:.1+i*.06}}
              className="gc"
              style={{borderRadius:16,padding:"18px 16px"}}
            >
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                <span style={{fontSize:11,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase"}}>{m.label}</span>
                <m.icon size={15} style={{color:m.color}}/>
              </div>
              <p className="mf" style={{fontSize:22,fontWeight:700,color:m.color}}>{m.val}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Row 2: Chart + Demographics ── */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>

          {/* Follower growth chart */}
          <motion.div
            initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.2}}
            className="gc" style={{borderRadius:18,padding:"22px 20px"}}
          >
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
              <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase"}}>Follower Growth (12 months)</p>
              <span style={{fontSize:11,color:"#22c55e",background:"rgba(34,197,94,.1)",padding:"2px 8px",borderRadius:20}}>
                ▲ {p.growth}%
              </span>
            </div>
            <p className="mf" style={{fontSize:28,fontWeight:800,color:"#00d4ff",marginBottom:12}}>
              {fmt(p.followers)}
            </p>
            <MiniChart data={p.chartData} color="#00d4ff"/>
            <div style={{display:"flex",gap:16,marginTop:12}}>
              {[
                {l:"Avg. Likes",    v:fmt(p.avgLikes)},
                {l:"Avg. Comments", v:fmt(p.avgComments)},
                {l:"Posts",         v:fmt(p.posts)},
                {l:"Following",     v:fmt(p.following)},
              ].map((s,i)=>(
                <div key={i}>
                  <p style={{fontSize:10,color:"rgba(255,255,255,.35)"}}>{s.l}</p>
                  <p className="mf" style={{fontSize:13,fontWeight:600,color:"#fff"}}>{s.v}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Age Demographics */}
          <motion.div
            initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:.2}}
            className="gc" style={{borderRadius:18,padding:"22px 20px"}}
          >
            <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase",marginBottom:14}}>Age Demographics</p>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {p.ages.map((a,i)=>(
                <div key={i}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                    <span style={{color:"rgba(255,255,255,.6)"}}>{a.label}</span>
                    <span style={{color:"#8b5cf6",fontWeight:600}}>{a.pct}%</span>
                  </div>
                  <Bar pct={a.pct} color="#8b5cf6"/>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Row 3: Gender + Countries + Audience ── */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:14}}>

          {/* Gender */}
          <motion.div
            initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.3}}
            className="gc" style={{borderRadius:18,padding:"22px 20px"}}
          >
            <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase",marginBottom:14}}>Gender Split</p>
            {[
              {l:"Female",p:p.female,c:"#ff006e"},
              {l:"Male",  p:p.male,  c:"#00d4ff"},
              {l:"Other", p:p.other, c:"#8b5cf6"},
            ].map((g,i)=>(
              <div key={i} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                  <span style={{color:"rgba(255,255,255,.6)"}}>{g.l}</span>
                  <span style={{color:g.c,fontWeight:600}}>{g.p}%</span>
                </div>
                <Bar pct={g.p} color={g.c}/>
              </div>
            ))}
          </motion.div>

          {/* Top countries */}
          <motion.div
            initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.35}}
            className="gc" style={{borderRadius:18,padding:"22px 20px"}}
          >
            <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase",marginBottom:14}}>Top Countries</p>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {p.countries.map((c,i)=>(
                <div key={i}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                    <span style={{color:"rgba(255,255,255,.65)"}}>{c.c}</span>
                    <span style={{color:"#00d4ff",fontWeight:600}}>{c.pct}%</span>
                  </div>
                  <Bar pct={c.pct} color="#00d4ff"/>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Audience quality */}
          <motion.div
            initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.4}}
            className="gc" style={{borderRadius:18,padding:"22px 20px"}}
          >
            <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase",marginBottom:16}}>Audience Quality</p>
            <div style={{textAlign:"center",marginBottom:16}}>
              <p className="mf" style={{fontSize:42,fontWeight:800,color:"#22c55e"}}>{p.quality}</p>
              <p style={{fontSize:11,color:"rgba(255,255,255,.4)"}}>out of 100</p>
            </div>
            {[
              {l:"Real Followers",  v:100-p.fake, c:"#22c55e"},
              {l:"Suspicious",      v:p.fake,     c:"#f59e0b"},
              {l:"Highly Active",   v:Math.round(seedRand(username,40)*40+30), c:"#00d4ff"},
            ].map((q,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,fontSize:12}}>
                <span style={{color:"rgba(255,255,255,.55)"}}>{q.l}</span>
                <span style={{color:q.c,fontWeight:700,fontFamily:"'JetBrains Mono',monospace"}}>{q.v}%</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Row 4: AI Insights + Hashtags + Profile details ── */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>

          {/* AI Insights */}
          <motion.div
            initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.45}}
            className="gc" style={{borderRadius:18,padding:"22px 20px"}}
          >
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
              <Lightbulb size={14} style={{color:"#8b5cf6"}}/>
              <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase"}}>AI Recommendations</p>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {p.insights.map((ins,i)=>(
                <motion.div
                  key={i}
                  initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:.5+i*.08}}
                  style={{
                    display:"flex",alignItems:"flex-start",gap:10,
                    padding:"10px 12px",borderRadius:10,
                    background:"rgba(139,92,246,.06)",
                    border:"1px solid rgba(139,92,246,.12)",
                  }}
                >
                  <ChevronRight size={13} style={{color:"#8b5cf6",marginTop:1,flexShrink:0}}/>
                  <p style={{fontSize:12.5,color:"rgba(255,255,255,.7)",lineHeight:1.5}}>{ins}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Profile details + hashtags */}
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {/* Profile summary */}
            <motion.div
              initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:.45}}
              className="gc" style={{borderRadius:18,padding:"22px 20px"}}
            >
              <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase",marginBottom:12}}>Profile Intelligence</p>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {[
                  {l:"Content Niche",         v:p.niche,                                              c:"#00d4ff"},
                  {l:"Account Type",           v:"Public Creator",                                     c:"#8b5cf6"},
                  {l:"Brand Collab Score",     v:Math.round(seedRand(username,50)*30+68)+"/100",       c:"#22c55e"},
                  {l:"Posting Frequency",      v:Math.round(seedRand(username,51)*10+3)+"/week",       c:"#ff006e"},
                  {l:"Story Engagement",       v:+(seedRand(username,52)*12+3).toFixed(1)+"%",         c:"#00d4ff"},
                  {l:"Viral Post Potential",   v:["Low","Medium","High","Very High"][Math.floor(seedRand(username,53)*4)], c:"#8b5cf6"},
                ].map((d,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingBottom:7,borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                    <span style={{fontSize:12,color:"rgba(255,255,255,.45)"}}>{d.l}</span>
                    <span style={{fontSize:12,fontWeight:600,color:d.c}}>{d.v}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hashtags */}
            <motion.div
              initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:.5}}
              className="gc" style={{borderRadius:18,padding:"18px 20px"}}
            >
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <Hash size={13} style={{color:"#00d4ff"}}/>
                <p style={{fontSize:12,color:"rgba(255,255,255,.4)",letterSpacing:".06em",textTransform:"uppercase"}}>Top Hashtags</p>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
                {p.hashtags.map((h,i)=>(
                  <span key={i} style={{
                    fontSize:12,fontWeight:500,padding:"4px 11px",borderRadius:20,
                    background:`rgba(0,212,255,${0.06+i*0.01})`,
                    border:"1px solid rgba(0,212,255,.18)",
                    color:"#00d4ff",
                  }}>{h}</span>
                ))}
              </div>
              <div style={{marginTop:12,padding:"10px 12px",borderRadius:10,background:"rgba(0,212,255,.05)",border:"1px solid rgba(0,212,255,.1)"}}>
                <div style={{display:"flex",alignItems:"center",gap:6,fontSize:12}}>
                  <Clock size={11} style={{color:"#00d4ff"}}/>
                  <span style={{color:"rgba(255,255,255,.5)"}}>Best time: </span>
                  <span style={{color:"#00d4ff",fontWeight:600}}>
                    {["Mon","Tue","Wed","Thu","Fri"][Math.floor(seedRand(username,55)*5)]} & {["Thu","Fri","Sat","Sun"][Math.floor(seedRand(username,56)*4)]}, {Math.floor(seedRand(username,57)*4+5)}–{Math.floor(seedRand(username,58)*3+7)} PM IST
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.7}}
          className="gc"
          style={{borderRadius:20,padding:"28px 28px",textAlign:"center",border:"1px solid rgba(139,92,246,.2)",background:"rgba(139,92,246,.05)"}}
        >
          <p className="hf" style={{fontSize:20,fontWeight:700,color:"#fff",marginBottom:6}}>
            Want the full deep-dive report?
          </p>
          <p style={{fontSize:13,color:"rgba(255,255,255,.45)",marginBottom:20}}>
            Unlock PDF export, 12-month history, competitor comparison, and real-time tracking.
          </p>
          <button
            style={{
              padding:"12px 32px",borderRadius:12,fontWeight:600,fontSize:14,cursor:"pointer",
              background:"linear-gradient(135deg,#00d4ff,#8b5cf6)",color:"#fff",border:"none",
            }}
          >
            Upgrade to Pro — ₹799/month
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
