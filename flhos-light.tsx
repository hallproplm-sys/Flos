import { useState, useEffect } from "react";

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap');`;

/* ── palette ─────────────────────────────────────────────────────────────── */
// Safari Sage Green accent on warm-white background
const C = {
  sage:     "#6B8F71",   // main accent
  sageDark: "#4A6B50",
  sageLight:"#E8F0E9",
  sagePale: "#F2F7F2",
  sageGlow: "rgba(107,143,113,0.18)",
  white:    "#FFFFFF",
  bg:       "#F7F6F3",   // warm off-white
  card:     "#FFFFFF",
  text:     "#1A1A1A",
  textMid:  "#555550",
  textDim:  "#9B9B95",
  border:   "#EAEAE5",
  borderMid:"#D8D8D2",
  red:      "#E05252",
  redLight: "#FEF0F0",
  gold:     "#C9A84C",
  goldLight:"#FBF4E4",
  shadow:   "rgba(0,0,0,0.06)",
  shadow2:  "rgba(0,0,0,0.12)",
};

/* ── food emoji images (SVG placeholders styled as food cards) ─────────── */
const FOOD_ITEMS = [
  { name:"Grilled Chicken Bowl", cal:420, p:38, f:14, c:32, emoji:"🍗", tag:"Protein" },
  { name:"Vegan Delight Bowl",   cal:280, p:12, f:8,  c:46, emoji:"🥗", tag:"Vegan"  },
  { name:"Salmon & Greens",      cal:380, p:34, f:18, c:18, emoji:"🐟", tag:"Omega-3"},
  { name:"Tuna Brown Toast",     cal:310, p:30, f:10, c:28, emoji:"🥙", tag:"Quick"  },
  { name:"Date & Nut Mix",       cal:220, p:6,  f:12, c:30, emoji:"🌰", tag:"Snack"  },
  { name:"Dark Choc Protein",    cal:190, p:14, f:9,  c:18, emoji:"🍫", tag:"Dessert"},
];

const MISSIONS_TODAY = [
  { id:1, label:"Morning Protocol",  sub:"Before 8 AM",       xp:50,  cat:"🌅", done:true  },
  { id:2, label:"Movement Strike",   sub:"30 min training",   xp:100, cat:"💪", done:false },
  { id:3, label:"Protein Target",    sub:"160g today",        xp:75,  cat:"🍽️", done:true  },
  { id:4, label:"Hydration 3L",      sub:"Water goal",        xp:40,  cat:"💧", done:false },
  { id:5, label:"Mind Silence",      sub:"10 min no phone",   xp:60,  cat:"🧠", done:false },
];

const LEVELS = [
  {n:1,name:"GHOST",   xp:0,     next:500  },
  {n:2,name:"RECRUIT", xp:500,   next:1500 },
  {n:3,name:"WARRIOR", xp:1500,  next:3500 },
  {n:4,name:"HUNTER",  xp:3500,  next:7000 },
  {n:5,name:"SPARTAN", xp:7000,  next:12000},
];

const LEADERBOARD = [
  {rank:1, name:"KhalidX",  lvl:"TITAN",   xp:18400, streak:31, avatar:"👑"},
  {rank:2, name:"SaraWolf", lvl:"SPARTAN",  xp:12100, streak:22, avatar:"⚔️"},
  {rank:3, name:"MarcoX",   lvl:"SPARTAN",  xp:11800, streak:18, avatar:"🏹"},
  {rank:4, name:"YOU",      lvl:"HUNTER",   xp:3200,  streak:14, avatar:"⚡", isMe:true},
  {rank:5, name:"DataDave", lvl:"WARRIOR",  xp:2900,  streak:11, avatar:"🧠"},
];

const TABS = ["Home","Missions","Nutrition","Progress","Leaderboard"];

/* ── CSS ─────────────────────────────────────────────────────────────────── */
const css = `
${FONT}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --sage:${C.sage};--sage-dark:${C.sageDark};--sage-light:${C.sageLight};
  --sage-pale:${C.sagePale};--sage-glow:${C.sageGlow};
  --bg:${C.bg};--card:${C.card};--text:${C.text};--mid:${C.textMid};
  --dim:${C.textDim};--border:${C.border};--border-mid:${C.borderMid};
  --red:${C.red};--red-light:${C.redLight};--gold:${C.gold};--gold-light:${C.goldLight};
  --shadow:${C.shadow};--shadow2:${C.shadow2};
  --font:'Plus Jakarta Sans',sans-serif;
  --serif:'Instrument Serif',serif;
  --r:18px;--r-sm:12px;--r-xs:8px;
}
body{background:var(--bg);color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}

/* ── PHONE SHELL ── */
.shell{
  width:390px;min-height:844px;
  background:var(--bg);
  border-radius:44px;
  overflow:hidden;
  box-shadow:0 32px 80px rgba(0,0,0,0.18),0 0 0 1px rgba(0,0,0,0.08),inset 0 0 0 1px rgba(255,255,255,0.5);
  position:relative;
  display:flex;flex-direction:column;
  font-family:var(--font);
}
.outer{
  min-height:100vh;
  display:flex;align-items:flex-start;justify-content:center;
  padding:40px 20px 60px;
  background:linear-gradient(135deg,#EEF1EC 0%,#F7F6F3 50%,#EDF2EE 100%);
}

/* ── STATUS BAR ── */
.status-bar{
  display:flex;justify-content:space-between;align-items:center;
  padding:14px 24px 0;
  font-size:13px;font-weight:600;color:var(--text);
  flex-shrink:0;
}
.status-right{display:flex;gap:6px;align-items:center;font-size:12px}

/* ── NOTCH ── */
.notch{
  width:120px;height:34px;background:var(--text);
  border-radius:0 0 20px 20px;
  margin:0 auto -10px;
  position:relative;z-index:10;
}

/* ── SCROLL AREA ── */
.screen{
  flex:1;overflow-y:auto;overflow-x:hidden;
  scrollbar-width:none;padding-bottom:90px;
}
.screen::-webkit-scrollbar{display:none}

/* ── TOP NAV ── */
.top-nav{
  display:flex;align-items:center;justify-content:space-between;
  padding:18px 20px 12px;
}
.greeting-small{font-size:12px;color:var(--dim);font-weight:500;letter-spacing:.3px}
.greeting-name{font-size:18px;font-weight:700;color:var(--text);margin-top:2px}
.avatar-btn{
  width:40px;height:40px;border-radius:50%;
  background:linear-gradient(135deg,var(--sage),var(--sage-dark));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;cursor:pointer;
  box-shadow:0 4px 12px var(--sage-glow);
}
.notif-btn{
  width:40px;height:40px;border-radius:50%;
  background:var(--card);
  display:flex;align-items:center;justify-content:center;
  font-size:18px;cursor:pointer;
  border:1px solid var(--border);
  box-shadow:0 2px 8px var(--shadow);
  position:relative;
}
.notif-dot{
  width:8px;height:8px;background:var(--red);border-radius:50%;
  position:absolute;top:8px;right:8px;
  border:2px solid white;
}

/* ── SECTION LABEL ── */
.sec-label{
  font-size:11px;font-weight:700;letter-spacing:1.5px;
  text-transform:uppercase;color:var(--dim);
  padding:0 20px;margin-bottom:12px;margin-top:20px;
}

/* ── LEVEL CARD (hero) ── */
.level-hero{
  margin:0 20px;
  background:linear-gradient(135deg,var(--sage-dark) 0%,var(--sage) 60%,#7DA882 100%);
  border-radius:var(--r);
  padding:22px 22px 18px;
  color:white;
  position:relative;overflow:hidden;
  box-shadow:0 8px 32px var(--sage-glow);
}
.level-hero::before{
  content:'';position:absolute;right:-20px;top:-20px;
  width:120px;height:120px;
  border-radius:50%;
  background:rgba(255,255,255,0.08);
}
.level-hero::after{
  content:'';position:absolute;right:20px;bottom:-30px;
  width:80px;height:80px;border-radius:50%;
  background:rgba(255,255,255,0.06);
}
.lh-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px}
.lh-tag{font-size:10px;font-weight:700;letter-spacing:2px;opacity:.75;text-transform:uppercase}
.lh-lvl{font-size:28px;font-weight:800;line-height:1;margin-top:4px}
.lh-name{font-size:12px;opacity:.75;margin-top:2px;font-style:italic;font-family:var(--serif)}
.lh-streak{
  background:rgba(255,255,255,0.18);
  border-radius:20px;padding:6px 12px;
  font-size:12px;font-weight:700;
  display:flex;align-items:center;gap:4px;
  backdrop-filter:blur(4px);
}
.lh-xp-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.lh-xp-num{font-size:13px;font-weight:600;opacity:.9}
.lh-xp-pct{font-size:12px;opacity:.7}
.xp-track{height:6px;background:rgba(255,255,255,0.25);border-radius:3px;overflow:hidden}
.xp-fill{height:100%;background:white;border-radius:3px;transition:width 1s ease}
.lh-next{font-size:11px;opacity:.65;margin-top:6px}

/* ── QUICK STATS ROW ── */
.quick-stats{
  display:flex;gap:10px;padding:0 20px;
}
.qs-card{
  flex:1;background:var(--card);border-radius:var(--r-sm);
  padding:14px 12px;
  border:1px solid var(--border);
  box-shadow:0 2px 8px var(--shadow);
}
.qs-icon{font-size:18px;margin-bottom:6px}
.qs-val{font-size:18px;font-weight:800;color:var(--text);line-height:1}
.qs-unit{font-size:11px;color:var(--dim);font-weight:500;margin-top:2px}

/* ── MISSION CARDS ── */
.mission-list{display:flex;flex-direction:column;gap:8px;padding:0 20px}
.mission-item{
  background:var(--card);border-radius:var(--r-sm);
  padding:14px 16px;
  display:flex;align-items:center;gap:14px;
  border:1px solid var(--border);
  box-shadow:0 2px 6px var(--shadow);
  cursor:pointer;transition:all .2s;
}
.mission-item:hover{border-color:var(--sage);box-shadow:0 4px 16px var(--sage-glow)}
.mission-item.done{opacity:.55}
.mission-check{
  width:26px;height:26px;border-radius:50%;
  border:2px solid var(--border-mid);
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;transition:all .2s;font-size:13px;
  background:transparent;
}
.mission-item.done .mission-check{
  background:var(--sage);border-color:var(--sage);color:white;
}
.mission-cat{font-size:18px;flex-shrink:0}
.mi-text{flex:1}
.mi-label{font-size:14px;font-weight:600;color:var(--text)}
.mi-sub{font-size:12px;color:var(--dim);margin-top:1px}
.mi-xp{
  font-size:12px;font-weight:700;color:var(--sage);
  background:var(--sage-light);border-radius:20px;
  padding:4px 10px;white-space:nowrap;
}

/* ── FOOD CARDS ── */
.food-scroll{
  display:flex;gap:12px;
  padding:0 20px;
  overflow-x:auto;scrollbar-width:none;
}
.food-scroll::-webkit-scrollbar{display:none}
.food-card{
  flex-shrink:0;width:150px;
  background:var(--card);border-radius:var(--r);
  overflow:hidden;
  border:1px solid var(--border);
  box-shadow:0 4px 14px var(--shadow);
  cursor:pointer;transition:transform .2s;
}
.food-card:hover{transform:translateY(-2px)}
.fc-img{
  height:100px;
  display:flex;align-items:center;justify-content:center;
  font-size:48px;
  background:var(--sage-pale);
  position:relative;
}
.fc-tag{
  position:absolute;top:8px;left:8px;
  background:var(--sage);color:white;
  font-size:9px;font-weight:700;letter-spacing:1px;
  padding:3px 8px;border-radius:20px;
  text-transform:uppercase;
}
.fc-body{padding:10px 12px}
.fc-name{font-size:12px;font-weight:700;color:var(--text);margin-bottom:4px;line-height:1.3}
.fc-cal{font-size:11px;color:var(--dim)}
.fc-cal span{font-weight:700;color:var(--sage);font-size:14px}
.fc-macros{display:flex;gap:8px;margin-top:8px}
.fc-macro{
  flex:1;text-align:center;
  background:var(--bg);border-radius:var(--r-xs);padding:4px;
}
.fc-macro-val{font-size:11px;font-weight:700;color:var(--text)}
.fc-macro-lbl{font-size:9px;color:var(--dim);margin-top:1px}

/* ── NUTRITION RING ── */
.nut-card{
  margin:0 20px;background:var(--card);
  border-radius:var(--r);padding:20px;
  border:1px solid var(--border);
  box-shadow:0 4px 14px var(--shadow);
}
.nut-top{display:flex;align-items:center;gap:20px}
.ring-wrap{position:relative;flex-shrink:0}
.ring-label{
  position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
  text-align:center;
}
.ring-kcal{font-size:22px;font-weight:800;color:var(--text)}
.ring-unit{font-size:10px;color:var(--dim);font-weight:500}
.nut-bars{flex:1;display:flex;flex-direction:column;gap:10px}
.nb-row{display:flex;align-items:center;gap:8px}
.nb-lbl{font-size:11px;color:var(--mid);font-weight:600;width:55px}
.nb-track{flex:1;height:6px;background:var(--bg);border-radius:3px;overflow:hidden}
.nb-fill{height:100%;border-radius:3px;transition:width 1s ease}
.nb-val{font-size:11px;font-weight:700;color:var(--text);min-width:32px;text-align:right}

/* ── MEALS LOG ── */
.meal-section{padding:0 20px}
.meal-row{
  display:flex;align-items:center;justify-content:space-between;
  padding:14px 0;border-bottom:1px solid var(--border);
}
.mr-left{display:flex;align-items:center;gap:12px}
.mr-emoji{
  width:44px;height:44px;background:var(--sage-pale);
  border-radius:var(--r-xs);display:flex;align-items:center;
  justify-content:center;font-size:22px;
}
.mr-name{font-size:14px;font-weight:600;color:var(--text)}
.mr-time{font-size:12px;color:var(--dim);margin-top:2px}
.mr-cal{font-size:14px;font-weight:700;color:var(--sage)}
.add-btn{
  width:36px;height:36px;border-radius:50%;
  background:var(--sage-light);
  display:flex;align-items:center;justify-content:center;
  font-size:20px;color:var(--sage);cursor:pointer;
  border:none;font-weight:300;transition:all .2s;
}
.add-btn:hover{background:var(--sage);color:white}

/* ── WEEKLY CALENDAR ── */
.week-cal{
  display:flex;gap:6px;padding:0 20px;
  justify-content:space-between;
}
.wc-day{
  flex:1;display:flex;flex-direction:column;align-items:center;
  gap:6px;padding:10px 0;
  border-radius:var(--r-sm);cursor:pointer;transition:all .2s;
}
.wc-day.active{background:var(--sage);color:white}
.wc-dname{font-size:10px;font-weight:600;color:var(--dim);text-transform:uppercase;letter-spacing:.5px}
.wc-day.active .wc-dname{color:rgba(255,255,255,.8)}
.wc-dnum{font-size:16px;font-weight:700;color:var(--text)}
.wc-day.active .wc-dnum{color:white}
.wc-dot{width:5px;height:5px;border-radius:50%;background:var(--sage)}
.wc-day.active .wc-dot{background:white}
.wc-day.done .wc-dnum{color:var(--sage)}

/* ── PROGRESS SCREEN ── */
.progress-ring-card{
  margin:0 20px;background:var(--card);
  border-radius:var(--r);padding:24px;
  border:1px solid var(--border);
  box-shadow:0 4px 14px var(--shadow);
  text-align:center;
}
.prc-title{font-size:16px;font-weight:700;color:var(--text);margin-bottom:4px}
.prc-sub{font-size:12px;color:var(--dim);margin-bottom:20px}
.prc-stats{display:flex;gap:0;margin-top:20px}
.prc-stat{flex:1;padding:12px 0;border-right:1px solid var(--border)}
.prc-stat:last-child{border:none}
.prc-stat-val{font-size:20px;font-weight:800;color:var(--text)}
.prc-stat-lbl{font-size:11px;color:var(--dim);margin-top:2px}

/* ── LEADERBOARD ── */
.lb-card{
  margin:0 20px;background:var(--card);
  border-radius:var(--r);overflow:hidden;
  border:1px solid var(--border);
  box-shadow:0 4px 14px var(--shadow);
}
.lb-header{
  background:linear-gradient(135deg,var(--sage-dark),var(--sage));
  padding:16px 20px;color:white;
  display:flex;align-items:center;justify-content:space-between;
}
.lb-title{font-size:15px;font-weight:700}
.lb-subtitle{font-size:11px;opacity:.8;margin-top:2px}
.lb-tabs{display:flex;gap:8px}
.lb-tab{
  font-size:11px;font-weight:600;padding:4px 12px;
  border-radius:20px;cursor:pointer;
  background:rgba(255,255,255,.2);color:white;
  border:none;transition:all .2s;
}
.lb-tab.active{background:white;color:var(--sage-dark)}
.lb-row{
  display:flex;align-items:center;gap:14px;
  padding:14px 20px;border-bottom:1px solid var(--border);
  transition:background .15s;
}
.lb-row:last-child{border:none}
.lb-row:hover{background:var(--bg)}
.lb-row.me{background:var(--sage-pale)}
.lb-rank-num{
  font-size:13px;font-weight:800;
  width:26px;text-align:center;color:var(--dim);
}
.lb-rank-num.g1{color:#C9A84C;font-size:18px}
.lb-rank-num.g2{color:#9B9B9B}
.lb-rank-num.g3{color:#B87333}
.lb-av{
  width:38px;height:38px;border-radius:50%;
  background:var(--sage-light);
  display:flex;align-items:center;justify-content:center;
  font-size:18px;flex-shrink:0;
}
.lb-row.me .lb-av{background:var(--sage);box-shadow:0 4px 12px var(--sage-glow)}
.lb-info{flex:1}
.lb-name{font-size:14px;font-weight:700;color:var(--text)}
.lb-lvl{font-size:11px;color:var(--dim);margin-top:1px}
.lb-right{text-align:right}
.lb-xp{font-size:14px;font-weight:700;color:var(--sage)}
.lb-streak{font-size:11px;color:var(--dim);margin-top:2px}

/* ── AI COACH BUBBLE ── */
.ai-bubble{
  margin:0 20px;
  background:var(--card);border-radius:var(--r);
  padding:16px 18px;
  border:1px solid var(--border);
  box-shadow:0 4px 14px var(--shadow);
  display:flex;gap:14px;align-items:flex-start;
}
.ai-icon{
  width:40px;height:40px;border-radius:50%;flex-shrink:0;
  background:linear-gradient(135deg,var(--sage-dark),var(--sage));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;box-shadow:0 4px 12px var(--sage-glow);
}
.ai-label{font-size:10px;font-weight:700;letter-spacing:1px;color:var(--sage);text-transform:uppercase;margin-bottom:4px}
.ai-text{font-size:13px;color:var(--mid);line-height:1.6}
.ai-text strong{color:var(--text)}

/* ── BOTTOM TAB BAR ── */
.tab-bar{
  position:absolute;bottom:0;left:0;right:0;
  background:rgba(255,255,255,0.95);
  backdrop-filter:blur(16px);
  border-top:1px solid var(--border);
  display:flex;padding:10px 0 20px;
  box-shadow:0 -4px 20px var(--shadow);
  z-index:50;
}
.tab-item{
  flex:1;display:flex;flex-direction:column;align-items:center;
  gap:4px;cursor:pointer;transition:all .2s;padding:2px 0;
}
.tab-icon{font-size:22px;transition:transform .2s}
.tab-item.active .tab-icon{transform:scale(1.1)}
.tab-lbl{font-size:9px;font-weight:600;letter-spacing:.5px;color:var(--dim);text-transform:uppercase}
.tab-item.active .tab-lbl{color:var(--sage);font-weight:700}
.tab-center-btn{
  width:52px;height:52px;border-radius:50%;
  background:linear-gradient(135deg,var(--sage-dark),var(--sage));
  display:flex;align-items:center;justify-content:center;
  font-size:24px;cursor:pointer;margin-top:-14px;
  box-shadow:0 6px 20px var(--sage-glow),0 2px 8px rgba(0,0,0,0.12);
  transition:all .2s;border:3px solid white;
}
.tab-center-btn:hover{transform:scale(1.05)}

/* ── ANIMATIONS ── */
@keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.anim-0{animation:slideUp .4s ease both}
.anim-1{animation:slideUp .4s .06s ease both}
.anim-2{animation:slideUp .4s .12s ease both}
.anim-3{animation:slideUp .4s .18s ease both}
.anim-4{animation:slideUp .4s .24s ease both}
.anim-5{animation:slideUp .4s .30s ease both}

/* ── SEARCH BAR ── */
.search-bar{
  margin:0 20px;
  display:flex;align-items:center;gap:10px;
  background:var(--card);border:1px solid var(--border);
  border-radius:var(--r-sm);padding:12px 16px;
  box-shadow:0 2px 8px var(--shadow);cursor:text;
}
.search-icon{font-size:16px;color:var(--dim)}
.search-ph{font-size:14px;color:var(--dim);font-weight:400}
.search-magic{
  margin-left:auto;font-size:16px;
  background:var(--sage-light);border-radius:8px;padding:4px;
}

/* ── CHIP FILTER ── */
.chip-row{
  display:flex;gap:8px;padding:0 20px;
  overflow-x:auto;scrollbar-width:none;
}
.chip-row::-webkit-scrollbar{display:none}
.chip{
  flex-shrink:0;padding:8px 16px;border-radius:20px;
  font-size:12px;font-weight:600;cursor:pointer;
  border:1.5px solid var(--border);background:var(--card);color:var(--mid);
  transition:all .2s;
}
.chip.active{background:var(--sage);border-color:var(--sage);color:white}

/* ── DIVIDER ── */
.div{height:1px;background:var(--border);margin:4px 20px}

/* ── BADGE ── */
.badge{
  display:inline-flex;align-items:center;gap:4px;
  background:var(--gold-light);color:var(--gold);
  font-size:10px;font-weight:700;letter-spacing:.5px;
  padding:3px 10px;border-radius:20px;
  text-transform:uppercase;
}

/* ── SHADOW CARD ── */
.s-card{
  margin:0 20px;background:var(--card);border-radius:var(--r);
  padding:18px;border:1px solid var(--border);
  box-shadow:0 4px 14px var(--shadow);
}
`;

/* ── SVG RING ─────────────────────────────────────────────────────────────── */
function Ring({ pct, r = 54, stroke = 9, color = C.sage, bg = C.sageLight, children }) {
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  const size = (r + stroke) * 2;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color}
          strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 1s ease" }} />
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        {children}
      </div>
    </div>
  );
}

/* ── HOME SCREEN ─────────────────────────────────────────────────────────── */
function HomeScreen() {
  const [missions, setMissions] = useState(MISSIONS_TODAY);
  const toggle = id => setMissions(ms => ms.map(m => m.id===id ? {...m, done:!m.done} : m));
  const doneCount = missions.filter(m=>m.done).length;
  const xpEarned = missions.filter(m=>m.done).reduce((a,m)=>a+m.xp,0);

  const days = ["S","M","T","W","T","F","S"];
  const today = 3; // Wednesday

  return (
    <>
      {/* TOP NAV */}
      <div className="top-nav anim-0">
        <div>
          <div className="greeting-small">Good morning 🌿</div>
          <div className="greeting-name">Obada</div>
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <div className="notif-btn">🔔<div className="notif-dot"/></div>
          <div className="avatar-btn">⚡</div>
        </div>
      </div>

      {/* LEVEL CARD */}
      <div className="level-hero anim-1">
        <div className="lh-top">
          <div>
            <div className="lh-tag">Level 4 · Hunter</div>
            <div className="lh-lvl">3,200 XP</div>
            <div className="lh-name">The Hunter</div>
          </div>
          <div className="lh-streak">🔥 14 days</div>
        </div>
        <div className="lh-xp-row">
          <span className="lh-xp-num">3,200 / 7,000 XP</span>
          <span className="lh-xp-pct">45% to Spartan</span>
        </div>
        <div className="xp-track"><div className="xp-fill" style={{width:"45%"}}/></div>
        <div className="lh-next" style={{marginTop:8}}>+{xpEarned} XP earned today · {doneCount}/{missions.length} missions</div>
      </div>

      {/* QUICK STATS */}
      <div className="sec-label anim-2">Today's Stats</div>
      <div className="quick-stats anim-2">
        <div className="qs-card">
          <div className="qs-icon">🥾</div>
          <div className="qs-val">6,240</div>
          <div className="qs-unit">steps</div>
        </div>
        <div className="qs-card">
          <div className="qs-icon">💧</div>
          <div className="qs-val">1.8</div>
          <div className="qs-unit">liters</div>
        </div>
        <div className="qs-card">
          <div className="qs-icon">🔥</div>
          <div className="qs-val">420</div>
          <div className="qs-unit">kcal burned</div>
        </div>
      </div>

      {/* AI COACH */}
      <div className="sec-label anim-3">AI Coach</div>
      <div className="ai-bubble anim-3">
        <div className="ai-icon">⚡</div>
        <div>
          <div className="ai-label">FLHOS Coach</div>
          <div className="ai-text"><strong>Movement Strike</strong> is still open. You have 4 hours. You've done this before — you'll do it again.</div>
        </div>
      </div>

      {/* MISSIONS */}
      <div className="sec-label anim-4">Today's Missions</div>
      <div className="mission-list anim-4">
        {missions.map(m => (
          <div key={m.id} className={`mission-item${m.done?" done":""}`} onClick={()=>toggle(m.id)}>
            <div className="mission-check">{m.done ? "✓" : ""}</div>
            <div className="mission-cat">{m.cat}</div>
            <div className="mi-text">
              <div className="mi-label">{m.label}</div>
              <div className="mi-sub">{m.sub}</div>
            </div>
            <div className="mi-xp">+{m.xp} XP</div>
          </div>
        ))}
      </div>

      <div style={{ height:16 }} />
    </>
  );
}

/* ── NUTRITION SCREEN ─────────────────────────────────────────────────────── */
function NutritionScreen() {
  const [chip, setChip] = useState("All");
  const chips = ["All","Protein","Vegan","Low Carb","Snacks"];

  return (
    <>
      <div className="top-nav anim-0">
        <div>
          <div className="greeting-small">Thursday, May 28</div>
          <div className="greeting-name">Nutrition</div>
        </div>
        <div className="badge">🍽️ 1,640 kcal left</div>
      </div>

      {/* NUTRITION RING */}
      <div className="nut-card anim-1">
        <div className="nut-top">
          <Ring pct={52} r={52} stroke={10} color={C.sage} bg={C.sageLight}>
            <div style={{ textAlign:"center" }}>
              <div className="ring-kcal">1,060</div>
              <div className="ring-unit">consumed</div>
            </div>
          </Ring>
          <div className="nut-bars">
            {[
              {lbl:"Protein", val:86,  target:160, pct:54, color:C.sage},
              {lbl:"Fat",     val:38,  target:65,  pct:58, color:"#C9A84C"},
              {lbl:"Carbs",   val:124, target:200, pct:62, color:"#7DA882"},
            ].map(n => (
              <div key={n.lbl} className="nb-row">
                <span className="nb-lbl">{n.lbl}</span>
                <div className="nb-track"><div className="nb-fill" style={{width:`${n.pct}%`,background:n.color}}/></div>
                <span className="nb-val">{n.val}g</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="sec-label anim-2">What are you eating?</div>
      <div className="search-bar anim-2">
        <span className="search-icon">🔍</span>
        <span className="search-ph">Search foods, scan barcode…</span>
        <span className="search-magic">✨</span>
      </div>

      {/* CHIPS */}
      <div className="chip-row anim-3" style={{ marginTop:14, marginBottom:4 }}>
        {chips.map(c => (
          <div key={c} className={`chip${chip===c?" active":""}`} onClick={()=>setChip(c)}>{c}</div>
        ))}
      </div>

      {/* SMART PICKS */}
      <div className="sec-label anim-3">Smart Meal Picks</div>
      <div className="food-scroll anim-3">
        {FOOD_ITEMS.map(f => (
          <div key={f.name} className="food-card">
            <div className="fc-img">
              {f.emoji}
              <span className="fc-tag">{f.tag}</span>
            </div>
            <div className="fc-body">
              <div className="fc-name">{f.name}</div>
              <div className="fc-cal"><span>{f.cal}</span> kcal</div>
              <div className="fc-macros">
                {[["P",f.p,"g"],["F",f.f,"g"],["C",f.c,"g"]].map(([l,v,u]) => (
                  <div key={l} className="fc-macro">
                    <div className="fc-macro-val">{v}{u}</div>
                    <div className="fc-macro-lbl">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TODAY'S LOG */}
      <div className="sec-label anim-4">Today's Log</div>
      <div className="meal-section anim-4">
        {[
          {e:"🥙", name:"Tuna Brown Toast", time:"7:30 AM — Breakfast", cal:310},
          {e:"🌰", name:"Date & Nut Mix",   time:"10:00 AM — Snack",   cal:220},
          {e:"🐟", name:"Salmon & Greens",  time:"1:00 PM — Lunch",    cal:380},
        ].map(m => (
          <div key={m.name} className="meal-row">
            <div className="mr-left">
              <div className="mr-emoji">{m.e}</div>
              <div>
                <div className="mr-name">{m.name}</div>
                <div className="mr-time">{m.time}</div>
              </div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div className="mr-cal">{m.cal} kcal</div>
            </div>
          </div>
        ))}
        <div className="meal-row" style={{ justifyContent:"center", border:"none" }}>
          <button className="add-btn" style={{ width:"auto", height:"auto", borderRadius:8, padding:"10px 24px", gap:8, display:"flex" }}>
            + Add meal
          </button>
        </div>
      </div>
      <div style={{ height:16 }} />
    </>
  );
}

/* ── PROGRESS SCREEN ─────────────────────────────────────────────────────── */
function ProgressScreen() {
  const days2 = [
    {d:"Sun",n:7,done:true},{d:"Mon",n:8,done:true},{d:"Tue",n:9,done:true},
    {d:"Wed",n:10,done:false,active:true},{d:"Thu",n:11},{d:"Fri",n:12},{d:"Sat",n:13}
  ];

  return (
    <>
      <div className="top-nav anim-0">
        <div>
          <div className="greeting-small">Week 3 of 12</div>
          <div className="greeting-name">Your Progress</div>
        </div>
        <div className="badge">🏆 On Track</div>
      </div>

      {/* WEEKLY RING */}
      <div className="progress-ring-card anim-1">
        <div className="prc-title">Weekly Completion</div>
        <div className="prc-sub">3 of 7 days complete</div>
        <div style={{ display:"flex", justifyContent:"center" }}>
          <Ring pct={43} r={62} stroke={12} color={C.sage} bg={C.sageLight}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:28, fontWeight:800, color:C.text }}>43%</div>
              <div style={{ fontSize:11, color:C.textDim, fontWeight:500 }}>this week</div>
            </div>
          </Ring>
        </div>
        <div className="prc-stats">
          {[
            {val:"14🔥", lbl:"Day Streak"},
            {val:"3,200", lbl:"Total XP"},
            {val:"-1.2kg", lbl:"This Month"},
          ].map(s => (
            <div key={s.lbl} className="prc-stat">
              <div className="prc-stat-val">{s.val}</div>
              <div className="prc-stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* WEEK CALENDAR */}
      <div className="sec-label anim-2">August 2025</div>
      <div className="week-cal anim-2">
        {days2.map(d => (
          <div key={d.n} className={`wc-day${d.active?" active":d.done?" done":""}`}>
            <span className="wc-dname">{d.d}</span>
            <span className="wc-dnum">{d.n}</span>
            <div className="wc-dot" style={{ opacity: d.done||d.active ? 1 : 0.2 }} />
          </div>
        ))}
      </div>

      {/* BODY METRICS */}
      <div className="sec-label anim-3">Body Metrics</div>
      <div className="s-card anim-3">
        {[
          {label:"Current Weight", val:"83.2 kg", delta:"−1.2 kg", good:true},
          {label:"Body Fat (Navy)", val:"21.0%",  delta:"−0.4%",  good:true},
          {label:"Waist",          val:"88 cm",   delta:"−2 cm",  good:true},
          {label:"Chest",          val:"102 cm",  delta:"+0 cm",  good:false},
        ].map(m => (
          <div key={m.label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${C.border}` }}>
            <span style={{ fontSize:14, color:C.textMid, fontWeight:500 }}>{m.label}</span>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:16, fontWeight:700, color:C.text }}>{m.val}</div>
              <div style={{ fontSize:11, color:m.good?C.sage:C.red, fontWeight:600 }}>{m.delta}</div>
            </div>
          </div>
        ))}
      </div>

      {/* LEVEL PROGRESS */}
      <div className="sec-label anim-4">Level Progress</div>
      <div className="s-card anim-4">
        {LEVELS.map((l,i) => {
          const active = l.n === 4;
          const done = l.n < 4;
          const pct = active ? 45 : done ? 100 : 0;
          return (
            <div key={l.n} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom: i<4?`1px solid ${C.border}`:"none" }}>
              <span style={{ fontSize:18, width:28, textAlign:"center" }}>
                {done ? "✅" : active ? "⚡" : "⬜"}
              </span>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ fontSize:13, fontWeight:700, color: active?C.sage:done?C.text:C.textDim }}>{l.name}</span>
                  <span style={{ fontSize:11, color:C.textDim }}>{l.xp.toLocaleString()} XP</span>
                </div>
                <div style={{ height:4, background:C.border, borderRadius:2, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${pct}%`, background:active?C.sage:done?"#B8D4BA":C.border, borderRadius:2, transition:"width 1s" }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ height:16 }} />
    </>
  );
}

/* ── LEADERBOARD SCREEN ─────────────────────────────────────────────────── */
function LeaderboardScreen() {
  const [tab, setTab] = useState("Global");
  return (
    <>
      <div className="top-nav anim-0">
        <div>
          <div className="greeting-small">Week 21 · May 2025</div>
          <div className="greeting-name">Leaderboard</div>
        </div>
      </div>

      <div className="lb-card anim-1">
        <div className="lb-header">
          <div>
            <div className="lb-title">FLHOS Rankings</div>
            <div className="lb-subtitle">Top performers this week</div>
          </div>
          <div className="lb-tabs">
            {["Global","Friends"].map(t=>(
              <button key={t} className={`lb-tab${tab===t?" active":""}`} onClick={()=>setTab(t)}>{t}</button>
            ))}
          </div>
        </div>
        {LEADERBOARD.map(p => {
          const rankCls = p.rank===1?"g1":p.rank===2?"g2":p.rank===3?"g3":"";
          const rankLabel = p.rank===1?"🥇":p.rank===2?"🥈":p.rank===3?"🥉":`#${p.rank}`;
          return (
            <div key={p.rank} className={`lb-row${p.isMe?" me":""}`}>
              <div className={`lb-rank-num ${rankCls}`}>{rankLabel}</div>
              <div className="lb-av">{p.avatar}</div>
              <div className="lb-info">
                <div className="lb-name">{p.name}{p.isMe && <span style={{fontSize:10,color:C.sage,marginLeft:6,fontWeight:700}}>YOU</span>}</div>
                <div className="lb-lvl">{p.lvl}</div>
              </div>
              <div className="lb-right">
                <div className="lb-xp">{p.xp.toLocaleString()} XP</div>
                <div className="lb-streak">🔥 {p.streak} days</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* my position callout */}
      <div className="s-card anim-2" style={{ marginTop:14 }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:48, height:48, borderRadius:"50%", background:C.sage, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>⚡</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:14, fontWeight:700, color:C.text }}>You're #4 globally</div>
            <div style={{ fontSize:12, color:C.textDim, marginTop:2 }}>+240 XP closes the gap to #3 (MarcoX)</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:20, fontWeight:800, color:C.sage }}>240</div>
            <div style={{ fontSize:10, color:C.textDim }}>XP needed</div>
          </div>
        </div>
        <div style={{ height:6, background:C.border, borderRadius:3, marginTop:14, overflow:"hidden" }}>
          <div style={{ height:"100%", width:"73%", background:`linear-gradient(to right,${C.sageDark},${C.sage})`, borderRadius:3 }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
          <span style={{ fontSize:11, color:C.textDim }}>You: 3,200</span>
          <span style={{ fontSize:11, color:C.textDim }}>MarcoX: 3,440</span>
        </div>
      </div>

      {/* WEEKLY CHALLENGE */}
      <div className="sec-label anim-3">Weekly Challenge</div>
      <div style={{ margin:"0 20px", background:`linear-gradient(135deg,${C.sageDark},${C.sage})`, borderRadius:18, padding:"20px", color:"white" }} className="anim-3">
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, opacity:.8, marginBottom:6, textTransform:"uppercase" }}>⚔️ Active Challenge</div>
        <div style={{ fontSize:18, fontWeight:800, marginBottom:6, lineHeight:1.3 }}>Iron Week — Train 5 Days</div>
        <div style={{ fontSize:13, opacity:.85, marginBottom:14 }}>3 of 5 days complete. 2 more to earn 500 XP + Iron Badge.</div>
        <div style={{ height:6, background:"rgba(255,255,255,.25)", borderRadius:3, overflow:"hidden" }}>
          <div style={{ height:"100%", width:"60%", background:"white", borderRadius:3 }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:6, fontSize:11, opacity:.75 }}>
          <span>3 / 5 days</span>
          <span>Ends Sunday</span>
        </div>
      </div>
      <div style={{ height:16 }} />
    </>
  );
}

/* ── MISSIONS SCREEN ─────────────────────────────────────────────────────── */
function MissionsScreen() {
  const [missions, setMissions] = useState(MISSIONS_TODAY);
  const toggle = id => setMissions(ms => ms.map(m => m.id===id ? {...m, done:!m.done} : m));
  const earned = missions.filter(m=>m.done).reduce((a,m)=>a+m.xp,0);
  const done = missions.filter(m=>m.done).length;

  return (
    <>
      <div className="top-nav anim-0">
        <div>
          <div className="greeting-small">Thursday — Day 14</div>
          <div className="greeting-name">Missions</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:18, fontWeight:800, color:C.sage }}>+{earned} XP</div>
          <div style={{ fontSize:11, color:C.textDim }}>{done}/{missions.length} done</div>
        </div>
      </div>

      {/* progress ring */}
      <div className="s-card anim-1" style={{ display:"flex", alignItems:"center", gap:20 }}>
        <Ring pct={Math.round((done/missions.length)*100)} r={38} stroke={8} color={C.sage} bg={C.sageLight}>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:16, fontWeight:800, color:C.text }}>{done}/{missions.length}</div>
          </div>
        </Ring>
        <div>
          <div style={{ fontSize:16, fontWeight:700, color:C.text }}>Today's Battle</div>
          <div style={{ fontSize:13, color:C.textMid, marginTop:4 }}>Complete all 5 for a bonus 🎁 crate</div>
          <div style={{ marginTop:8, display:"flex", gap:6 }}>
            {missions.map(m=>(
              <div key={m.id} style={{ width:24, height:6, borderRadius:3, background:m.done?C.sage:C.border, transition:"background .3s" }} />
            ))}
          </div>
        </div>
      </div>

      <div className="sec-label anim-2">Daily Missions</div>
      <div className="mission-list anim-2">
        {missions.map(m => (
          <div key={m.id} className={`mission-item${m.done?" done":""}`} onClick={()=>toggle(m.id)}>
            <div className="mission-check">{m.done ? "✓" : ""}</div>
            <div className="mission-cat">{m.cat}</div>
            <div className="mi-text">
              <div className="mi-label">{m.label}</div>
              <div className="mi-sub">{m.sub}</div>
            </div>
            <div className="mi-xp">+{m.xp} XP</div>
          </div>
        ))}
      </div>

      <div className="sec-label anim-3">Weekly Challenges</div>
      {[
        {icon:"🏋️", name:"Iron Week", desc:"Train 5 days this week", xp:500, pct:60},
        {icon:"🚫", name:"Sugar-Free Week", desc:"7 days no processed sugar", xp:750, pct:43},
        {icon:"📸", name:"Progress Photo", desc:"Submit weekly photo", xp:200, pct:0},
      ].map(c => (
        <div key={c.name} className="s-card anim-3" style={{ marginBottom:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
            <span style={{ fontSize:24 }}>{c.icon}</span>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:14, fontWeight:700, color:C.text }}>{c.name}</div>
              <div style={{ fontSize:12, color:C.textDim }}>{c.desc}</div>
            </div>
            <span style={{ fontSize:13, fontWeight:700, color:C.sage, background:C.sageLight, padding:"4px 10px", borderRadius:20 }}>+{c.xp} XP</span>
          </div>
          <div style={{ height:5, background:C.border, borderRadius:3, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${c.pct}%`, background:C.sage, borderRadius:3 }} />
          </div>
          <div style={{ fontSize:11, color:C.textDim, marginTop:5, textAlign:"right" }}>{c.pct}% complete</div>
        </div>
      ))}
      <div style={{ height:16 }} />
    </>
  );
}

/* ── MAIN APP ─────────────────────────────────────────────────────────────── */
export default function FlhosLight() {
  const [tab, setTab] = useState(0);

  const screens = [HomeScreen, MissionsScreen, NutritionScreen, ProgressScreen, LeaderboardScreen];
  const Screen = screens[tab];

  const tabDefs = [
    {icon:"🏠", label:"Home"},
    {icon:"⚔️", label:"Missions"},
    {icon:null, label:""},  // center FAB
    {icon:"📊", label:"Progress"},
    {icon:"🏆", label:"Rank"},
  ];

  return (
    <>
      <style>{css}</style>
      <div className="outer">
        <div className="shell">
          {/* NOTCH */}
          <div style={{ background:"var(--bg)", padding:"0 0 0" }}>
            <div style={{ display:"flex", justifyContent:"space-between", padding:"14px 24px 0", fontSize:13, fontWeight:600 }}>
              <span>9:41</span>
              <div style={{ display:"flex", gap:5, alignItems:"center", fontSize:12 }}>
                <span>●●●●</span><span>WiFi</span><span>🔋</span>
              </div>
            </div>
          </div>

          {/* SCREEN */}
          <div className="screen" key={tab}>
            <Screen />
          </div>

          {/* TAB BAR */}
          <div className="tab-bar">
            {tabDefs.map((t, i) => {
              if (t.icon === null) return (
                <div key={i} className="tab-item" style={{ justifyContent:"center" }}>
                  <div className="tab-center-btn" onClick={() => {}}>🌿</div>
                </div>
              );
              const actualTab = i < 2 ? i : i - 1; // offset for center button
              const isActive = tab === actualTab;
              return (
                <div key={i} className={`tab-item${isActive?" active":""}`} onClick={() => setTab(actualTab)}>
                  <span className="tab-icon">{t.icon}</span>
                  <span className="tab-lbl">{t.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
