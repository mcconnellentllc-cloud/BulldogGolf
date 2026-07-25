const HOLES=9, ROUNDS=2, HEADROWS=3, SQUAD=4;
let START=[];
const GLET=["","B","C","D"];
const PER_SLOT=2;
function buildStart(){
  START=[];
  for(let h=1;h<=HOLES;h++){
    const g=Math.min(Math.max(state.groups[h-1]||1,1),4);
    for(let k=0;k<g;k++) START.push(h+GLET[k]);
  }
  return START;
}
const slotCapacity = () => START.length*PER_SLOT;
const TEES={
  Blue:  [390,189,339,356,482,401,386,143,550],
  White: [378,170,328,347,471,381,370,138,538],
  Red:   [367,139,226,340,389,313,355,103,413]
};
const ROUND_TEE=["White","Blue"];
const teeClass = t => t==="Blue" ? "tee-b" : t==="Red" ? "tee-r" : "tee-w";
const MULL_FEE = 10;
const blankPlayers = () => Array.from({length:SQUAD},()=>({n:"",red:false,paid:false,mull:[false,false]}));

const state = {
  event:"F&H Scramble", date:"",
  fee:100, feeBasis:"player",
  prizes:[
    {prize:"Work stuff", sponsor:"Highway 6 Sports", contact:"Bryce Bivens"},
    {prize:"Bulldog Basket", sponsor:"Vine Print", contact:"Kendra Biesemier"},
    {prize:"Wine Basket", sponsor:"Prairie Winds Liquor", contact:""},
    {prize:"Pro V1x's", sponsor:"Don's Repair", contact:"Don and Amanda Mavis"},
    {prize:"Golf Watch", sponsor:"JKLM Farms", contact:"Jeff and Kortney Firme"},
    {prize:"Golf Speaker", sponsor:"Bamford Farms", contact:"Chad and Amy Bamford"},
    {prize:"Range Finder", sponsor:"Bamford Farms", contact:"Chad and Amy Bamford"},
    {prize:"Custom Ball Marker", sponsor:"", contact:"Jared and Sara Firme"},
    {prize:"Bridgestone e12 Golf Balls", sponsor:"", contact:"Jared and Sara Firme"},
    {prize:"Gift Basket", sponsor:"Alison Pantry", contact:"Brandi McConnell"}
  ],
  cards: Array.from({length:HOLES},(_,i)=>({hole:i+1, contest:"", prize:"", sponsor:"", contact:""})),
  par:[4,3,4,4,5,4,4,3,5],
  groups:[1,1,1,1,2,1,1,1,2],
  carts:2,
  teams: Array.from({length:22},(_,i)=>({
    players: blankPlayers(),
    carts:[false,false],
    scores:[Array(HOLES).fill(null),Array(HOLES).fill(null)]
  })),
  starts:[ [...Array(22).keys()], [...Array(22).keys()] ],
  auction:[],
  expenses:[
    {desc:"Course",     amount:1200},
    {desc:"Trophies",   amount:330},
    {desc:"Balls",      amount:600},
    {desc:"Auctioneer", amount:200},
    {desc:"Carts",      amount:300},
    {desc:"Food",       amount:110},
    {desc:"Flags",      amount:0},
    {desc:"Koozies",    amount:0}
  ],
  thanks:{
    sponsors:[
      "Points West Community Bank",
      "Highway 6 Sports",
      "Vine Print",
      "Prairie Winds Liquor",
      "Don's Repair",
      "JKLM Farms",
      "Bamford Farms",
      "Alison Pantry"
    ],
    donors:[
      "Dan Firme",
      "Bryce Bivens",
      "Kendra Biesemeier",
      "Don and Amanda Mavis",
      "Jeff and Kortney Firme",
      "Chad and Amy Bamford",
      "Jared and Sara Firme",
      "Brandi McConnell"
    ],
    organizers:[]
  },
  todos:[
    {text:"Confirm final team count with the pro shop", done:false},
    {text:"Collect all entry fees", done:false},
    {text:"Sell mulligans at check-in", done:false},
    {text:"Print the tee sheet", done:false},
    {text:"Print pin prize master list", done:false},
    {text:"Print pin prize cards (5″ x 5″, portrait)", done:false},
    {text:"Print scorecards", done:false},
    {text:"Circle on Hole 8 — flour, chalk marker, 10' string", done:false},
    {text:"Put out the flags", done:false},
    {text:"Put out the pin prizes", done:false},
    {text:"Bulldog stencil", done:false},
    {text:"Confirm auctioneer and set up auction table", done:false},
    {text:"Lunch servers", done:false, people:["","","","",""]},
    {text:"Announce winners and hand out prizes", done:false},
    {text:"Deliver funds to Bulldog Football", done:false}
  ]
};
const SEED = [
  ["Jared Firme","Kyle McConnell","Doug Carper","Jon Vance"],
  ["Steve Statz","Don Mavis","Marshall Davis","Grand Statz"],
  ["Dan Firme","Casey Goddard","Jason Koberstien","Brian Lock"],
  ["Coleman Firme","Chase Goddard","Kannin Koberstien","Carter Lock"],
  ["Cash Cochran","Weston Cochran","Jared Vandenbark"],
  ["Jeremy Kinzie","Mike Himes","Trent Scheele","Conrand"],
  ["Sara Firme","Amanda Mavis","Kylie Mavis","Jessie Cochran"],
  ["Ryan Horton","Jeff Stroyek"],
  ["Danyell Horten","Joleen Stroyek","Kortney Firme","Becca Ensminger"],
  ["Dean Michael","Jenny Michael","Aron Jones","Brandon Durbin"],
  ["Bryce Bivens","Seth Thompson","Wyatt Workman","Dillon Salyards"],
  ["Collyn Heinze","Trent Ham","Ryan Nolan","Brady Heinze"],
  ["Kendra Biesemeier","Kaytlyn Fetzer","Audree Edwards","Jess Beck"],
  ["Lindsey Goddard","Krystal Koberstien","Kinsley Koberstien","Stephany Firme"],
  ["Owen Knode","Joey Gerk"],
  ["Ryland Wolff","Cash Workman","Madden Larson","Bodhi"],
  ["Gus Harms","Adam Temple","Kevin Beck"],
  ["John Chapdelaine","Ken Pierce","Kyle Pierce","Lance Chapdelain"],
  ["Beau Starkebaum","Abe","Clinton Starkebaum","Morgan"],
  ["Dustin Mayhugh","Josh","Kirk","Sean"],
  ["Mike Davis","Dillan Buccelli","Tyler Mavis","Eli Molde"],
  ["Matt McCabe"]
];
SEED.forEach((names,i)=>{
  if(!state.teams[i]) return;
  while(state.teams[i].players.length < SQUAD) state.teams[i].players.push({n:"",red:false,paid:false,mull:[false,false]});
  names.forEach((n,pi)=>{ if(pi<SQUAD) state.teams[i].players[pi].n = n; });
});
state.teams.forEach(t=>{
  while(t.players.length < SQUAD) t.players.push({n:"",red:false,paid:false,mull:[false,false]});
  t.players.length = SQUAD;
});

buildStart();

/* ============================================================
   One-time seed of the paper scorecards from the 2025 event.
   Keyed by 0-based team index (Team 01 = 0, Team 22 = 21).
   ensureScores() applies these only when no team has any score
   AND state.scoresSeeded is still false. Once seeded (or once
   real scores exist), the flag flips true and this never runs
   again — so clearing scores by hand won't re-seed them.
   ============================================================ */
const SEEDED_SCORES = {
  0:  { r1:[3,3,3,4,4,4,4,3,4], r2:[4,4,4,4,4,4,4,3,4] },  // K. McConnell — 67
  1:  { r1:[4,4,5,4,4,5,4,3,4], r2:[4,4,5,4,6,4,4,3,5] },  // S. Statz — 76
  2:  { r1:[4,3,4,4,4,4,4,2,4], r2:[4,3,3,4,4,4,3,3,5] },  // D. Firme — 66
  3:  { r1:[3,4,3,4,4,3,3,3,4], r2:[5,3,4,4,5,4,5,3,5] },  // C. Firme — 69
  4:  { r1:[4,4,4,5,6,4,4,3,4], r2:[4,2,4,4,4,5,4,3,6] },  // C. Cochran — 74
  5:  { r1:[4,4,3,5,4,5,4,4,5], r2:[4,3,4,5,4,4,4,3,6] },  // J. Kinzie — 75
  6:  { r1:[5,3,3,6,5,5,7,3,6], r2:[5,5,4,5,5,5,5,3,5] },  // S. Firme — 85
  7:  { r1:[4,3,4,5,5,3,4,3,5], r2:[4,4,3,3,5,5,4,3,5] },  // R. Horton — 72
  8:  { r1:[4,4,3,5,6,5,7,4,6], r2:[5,4,5,null,null,null,null,null,null] }, // D. Horton — DNF R2
  9:  { r1:[4,3,4,3,4,4,4,3,4], r2:[4,3,3,4,4,4,4,3,5] },  // D. Michael — 67
  10: { r1:[4,3,3,4,3,4,4,3,4], r2:[4,3,4,4,4,4,3,3,4] },  // B. Bivins — 65
  11: { r1:[4,3,4,4,5,4,3,3,5], r2:[3,3,4,4,4,4,4,3,5] },  // B. Heinz — 69
  12: { r1:[3,4,4,5,4,5,4,4,4], r2:[4,4,4,5,5,5,4,4,5] },  // Bressemeier — 77
  13: { r1:[5,4,3,4,5,5,4,3,5], r2:[4,3,4,5,5,4,5,4,5] },  // L. Goddard — 77
  14: { r1:[3,3,3,3,4,4,4,3,4], r2:[4,3,3,3,4,4,4,3,4] },  // D. Knode — 63
  15: { r1:[3,3,3,3,4,3,4,2,4], r2:[3,2,3,4,4,4,4,4,4] },  // R. Wolff — 61 (leader)
  16: { r1:[4,3,4,4,4,4,3,4,5], r2:[4,4,3,3,5,6,5,4,5] },  // G. Harms — 74
  17: { r1:[3,3,3,3,4,3,4,3,4], r2:[4,4,3,4,4,4,3,3,4] },  // J. Chapdelaine — 63
  18: { r1:[4,4,5,4,5,5,4,4,4], r2:[4,3,4,5,4,4,4,3,5] },  // B. Starkebaum — 75
  19: { r1:[3,3,3,3,4,4,3,4,4], r2:[3,3,3,4,4,4,3,4,4] },  // D. Mayhugh — 63
  20: { r1:[5,3,3,4,4,5,5,4,5], r2:[4,4,4,4,4,4,5,3,5] },  // M. Davis — 75
  21: { r1:[4,3,2,4,5,4,3,3,5], r2:[4,4,4,4,4,4,4,4,5] }   // M. McCabe — 70 (Team 22 seat)
};
function ensureScores(){
  if(state.scoresSeeded) return false;
  const anyScored = state.teams.some(t => t.scores.some(round => round.some(s => s !== null)));
  if(anyScored){ state.scoresSeeded = true; return true; }
  const pad = arr => { const out = arr.slice(0, HOLES); while(out.length < HOLES) out.push(null); return out; };
  Object.entries(SEEDED_SCORES).forEach(([idx, sc]) => {
    const i = +idx, team = state.teams[i];
    if(!team) return;
    team.scores[0] = pad(sc.r1);
    team.scores[1] = pad(sc.r2);
  });
  // Roster nudges to match the actual card names when we seed scores:
  //   Team 13 spelling correction (Biesemier → Biesemeier)
  //   Team 22 first player Matt McCabe if seat is empty
  if(state.teams[12] && state.teams[12].players[0] && state.teams[12].players[0].n === "Kendra Biesemier"){
    state.teams[12].players[0].n = "Kendra Biesemeier";
  }
  if(state.teams[21] && state.teams[21].players[0] && !state.teams[21].players[0].n.trim()){
    state.teams[21].players[0].n = "Matt McCabe";
  }
  state.scoresSeeded = true;
  return true;
}

state.cards[0].contest = "Closest in 2";
state.cards[1].contest = "Closest in 1";
state.cards[4].contest = "Longest men's drive in fairway";
state.cards[8].contest = "Longest women's drive in fairway";
state.cards[7].contest = "Longest ladies putt";
state.cards[5].contest = "Closest in 3 that is not a birdie";
state.cards[6].contest = "Shot used closest to the bridge";
state.cards[2].contest = "Longest putt";
state.cards[3].contest = "Closest in 2";

let teeRound=0, cardRound=0, picked=null;

const num2 = i => String(i+1).padStart(2,"0");
const teamName = (t,i) => "Team "+num2(i);
const idxOf = t => state.teams.indexOf(t);
const label = t => teamName(t, idxOf(t));
const roster = t => t.players.filter(p=>p.n.trim());
const paidCount = t => t.players.filter(p=>p.n.trim() && p.paid).length;
const teamPaid = t => { const r=roster(t); return r.length>0 && r.every(p=>p.paid); };
const mullOf = p => (p.mull||[]).filter(Boolean).length;
const teamMulls = t => roster(t).reduce((a,p)=>a+mullOf(p),0);
const fieldMulls = () => state.teams.reduce((a,t)=>a+teamMulls(t),0);
const teamTake = t => paidCount(t) * state.fee + teamMulls(t) * MULL_FEE;

const parTotal = () => state.par.reduce((s,n)=>s+(n||0),0);
const played = (t,r) => t.scores[r].filter(s=>s!==null).length;
const played18 = t => played(t,0)+played(t,1);
const strokes = (t,r) => t.scores[r].reduce((s,n)=>s+(n||0),0);
const strokes18 = t => strokes(t,0)+strokes(t,1);
const parThru = (t,r) => state.par.reduce((s,p,i)=> t.scores[r][i]!==null ? s+p : s, 0);
const rel = (t,r) => strokes(t,r)-parThru(t,r);
const rel18 = t => rel(t,0)+rel(t,1);
const relText = (n,p) => !p ? "—" : n===0 ? "E" : (n>0?"+"+n:String(n));
const relClass = (n,p) => (!p||n===0) ? "even" : (n<0?"under":"over");
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const prevHole = n => Number(n)===1 ? 9 : Number(n)-1;
const yardTot = t => TEES[t].reduce((a,b)=>a+b,0);
const order = () => state.starts[0];
const money = n => "$"+n.toLocaleString("en-US");

/* ---------- switches ---------- */
function renderSwitches(){
  const el = document.getElementById("cardRounds");
  if(!el) return;
  el.innerHTML = ROUND_TEE.map((tee,r)=>
    `<button data-r="${r}" data-sw="cardRounds" aria-pressed="${cardRound===r}">Round ${r+1} · ${tee}</button>`).join("");
}

/* ---------- tee sheet ---------- */
function rosterLine(t){
  const r = roster(t);
  if(!r.length) return '<span class="owe">Roster not set</span>';
  return r.map(p => esc(p.n)
    + (p.red ? ' <span class="tee-r" title="Red tees">R</span>' : '')
    + (p.paid ? '' : ' <span class="owe" title="Entry fee outstanding">$</span>')).join(" · ");
}
window.renderSplits = function renderSplits(){
  document.getElementById("splitToggles").innerHTML =
    Array.from({length:HOLES},(_,i)=>{
      const h=i+1, g=state.groups[h-1]||1;
      return `<button data-split="${h}" data-g="${g}" aria-pressed="${g>1}" aria-label="Hole ${h}, ${g} group${g>1?"s":""}. Tap to change."><b>${h}</b><i>${g>1?GLET.slice(0,g).join(""):"—"}</i></button>`;
    }).join("");
  const cap=slotCapacity(), n=state.teams.length;
  const el=document.getElementById("splitCount");
  el.textContent = cap===n
    ? `${START.length} tees × ${PER_SLOT} teams = ${cap} · ${n} teams`
    : `${START.length} tees × ${PER_SLOT} = ${cap} spots · ${n} teams — ${cap>n?(cap-n)+" open":(n-cap)+" with no spot"}`;
  el.className = "splitcount " + (cap===n ? "ok" : "bad");
}
window.renderTee = function renderTee(){
  const o = order();
  const rows = START.map((sLab,slot)=>{
    const num = sLab.replace(/[A-D]$/,"");
    const isB = /[A-D]$/.test(sLab);
    const cards = [];
    for(let k=0;k<PER_SLOT;k++){
      const pos = slot*PER_SLOT + k;
      const ti = o[pos];
      const t = ti==null ? null : state.teams[ti];
      if(!t){
        cards.push(`<div class="tmc empty" draggable="true" data-i="${pos}" tabindex="0" role="button" aria-label="Open spot on hole ${sLab}">
          <div class="tmc-head"><span class="tmc-no">Open spot</span></div></div>`);
        continue;
      }
      const plist = t.players.map((pl,pi)=>{
        const filled = !!pl.n.trim();
        const nameLabel = filled ? pl.n : `Player ${pi+1}`;
        return `<div class="tmc-row${filled?"":" blank"}">
          <input class="tmc-pname pname" data-t="${ti}" data-p="${pi}" value="${esc(pl.n)}" placeholder="Player ${pi+1} &mdash; TBD" aria-label="${esc(nameLabel)} name">
          ${pl.red?'<b class="tmc-red" title="Red tees">R</b>':''}
        </div>`;
      }).join("");
      cards.push(`<div class="tmc${picked===pos?" picked":""}" draggable="true" data-i="${pos}" tabindex="0" role="button" aria-label="${label(t)} on hole ${sLab}. Activate to pick up, then activate another card to swap.">
        <div class="tmc-head">
          <span class="tmc-no">${label(t)}</span>
        </div>
        <div class="tmc-pls">${plist}</div>
      </div>`);
    }
    return `<div class="teeline${isB?" split":""}">
      <div class="tl-hole"><small>Hole</small><b>${esc(sLab)}</b><i>thru ${prevHole(num)}</i></div>
      <div class="tl-cards">${cards.join("")}</div>
    </div>`;
  });
  document.getElementById("teeSheet").innerHTML = rows.join("");
  document.getElementById("mTeams").textContent = state.teams.length;
  renderTeeTotals();
}

function renderTeeTotals(){
  const el = document.getElementById("teeTotals");
  if(!el) return;
  const totalCarts = state.teams.length * state.carts;
  const here = state.teams.reduce((a,t)=>a+t.carts.filter(Boolean).length,0);
  const cartsNeeded = totalCarts - here;
  const players = state.teams.reduce((a,t)=>a+roster(t).length,0);
  const unpaid = state.teams.reduce((a,t)=>a+roster(t).filter(p=>!p.paid).length,0);
  const owed = (state.feeBasis==="player" ? unpaid : state.teams.filter(t=>!teamPaid(t)).length) * state.fee;
  el.innerHTML = `
    <div class="tt ${cartsNeeded?"bad":"good"}"><div class="k">Rental carts needed</div><div class="v">${cartsNeeded}</div></div>
    <div class="tt"><div class="k">Own carts</div><div class="v">${here}</div></div>
    <div class="tt ${unpaid?"bad":"good"}"><div class="k">Players unpaid</div><div class="v">${unpaid}</div></div>
    <div class="tt ${owed?"bad":"good"}"><div class="k">Fees outstanding</div><div class="v">${money(owed)}</div></div>
    <div class="tt"><div class="k">Players entered</div><div class="v">${players}</div></div>
    <div class="tt ${(state.teams.length*SQUAD-players)?"bad":"good"}"><div class="k">Open seats</div><div class="v">${state.teams.length*SQUAD-players}</div></div>
    <div class="tt"><div class="k">Mulligans sold</div><div class="v">${fieldMulls()}</div></div>
    <div class="tt good"><div class="k">Mulligan money</div><div class="v">${money(fieldMulls()*MULL_FEE)}</div></div>`;
}

/* ---------- scorecard — both rounds on one page ---------- */
window.renderCard = function renderCard(){
  document.getElementById("cardTeeLine").innerHTML =
    `R1 men play <b class="tee-w">White</b> ${yardTot("White")} yds &middot; R2 men play <b class="tee-b">Blue</b> ${yardTot("Blue")} yds &middot; Ladies play <b class="tee-r">Red</b> ${yardTot("Red")} yds, both rounds.`;

  const holeTh = round => state.par.map((_,i)=>`<th class="h${i+1} ${round}">${i+1}</th>`).join("");
  const groupHead = `<tr class="grouphead">
    <th class="team" rowspan="2">Team</th>
    <th class="r1grp" colspan="10">Round 1 &middot; White</th>
    <th class="r2grp" colspan="10">Round 2 &middot; Blue</th>
    <th class="grandhd" colspan="2" rowspan="2">18</th>
  </tr>`;
  const holeHead = `<tr class="holehead">
    ${holeTh("r1")}<th class="sub r1">Out</th>
    ${holeTh("r2")}<th class="sub r2">In</th>
  </tr>`;

  const parRow = `<tr class="parrow" data-role="par">
    <td class="team">Par</td>
    ${state.par.map((p,i)=>`<td class="h${i+1} r1"><input class="par" data-h="${i}" inputmode="numeric" value="${p??""}" aria-label="Par hole ${i+1}"></td>`).join("")}
    <td class="sub r1">${parTotal()}</td>
    ${state.par.map((p,i)=>`<td class="h${i+1} r2"><input class="par" data-h="${i}" inputmode="numeric" value="${p??""}" aria-label="Par hole ${i+1} R2"></td>`).join("")}
    <td class="sub r2">${parTotal()}</td>
    <td class="grand" colspan="2">${parTotal()*2}</td>
  </tr>`;

  const teamRows = state.teams.map((t,ti)=>{
    const p1=played(t,0), s1=strokes(t,0);
    const p2=played(t,1), s2=strokes(t,1);
    const pAll=p1+p2, sAll=s1+s2, rAll=rel18(t);
    return `<tr data-role="team" data-t="${ti}">
      <td class="team">${label(t)}</td>
      ${t.scores[0].map((s,hi)=>`<td class="h${hi+1} r1"><input class="score" data-t="${ti}" data-r="0" data-h="${hi}" inputmode="numeric" value="${s??""}" aria-label="${label(t)} R1 hole ${hi+1}"></td>`).join("")}
      <td class="sub r1">${p1?s1:"—"}</td>
      ${t.scores[1].map((s,hi)=>`<td class="h${hi+1} r2"><input class="score" data-t="${ti}" data-r="1" data-h="${hi}" inputmode="numeric" value="${s??""}" aria-label="${label(t)} R2 hole ${hi+1}"></td>`).join("")}
      <td class="sub r2">${p2?s2:"—"}</td>
      <td class="grand">${pAll?sAll:"—"}</td>
      <td class="rel ${relClass(rAll,pAll)}">${relText(rAll,pAll)}</td>
    </tr>`;
  }).join("");

  document.getElementById("cardTable").innerHTML =
    "<thead>"+groupHead+holeHead+"</thead><tbody>"+parRow+teamRows+"</tbody>";
}

/* ---------- leaderboard ---------- */
window.renderBoard = function renderBoard(){
  const ranked = state.teams.map(t=>({
    t, p:played18(t), r:rel18(t), g:strokes18(t),
    p1:played(t,0), r1:rel(t,0), p2:played(t,1), r2:rel(t,1)
  })).sort((x,y)=>{
    if(!x.p && !y.p) return 0;
    if(!x.p) return 1; if(!y.p) return -1;
    return x.r-y.r || y.p-x.p;
  });
  let pos=0,lastR=null,lastP=null;
  const rows = ranked.map((r,i)=>{
    let lab;
    if(!r.p) lab="—";
    else if(r.r===lastR && r.p===lastP) lab="T"+pos;
    else { pos=i+1; lab=String(pos); lastR=r.r; lastP=r.p; }
    return `<tr class="${(r.p && lab!=="—" && pos===1)?"lead":""}">
      <td class="pos">${lab}</td>
      <td class="team">${label(r.t)}</td>
      <td class="left">${roster(r.t).map(p=>esc(p.n)).join(", ")||"—"}</td>
      <td class="rel ${relClass(r.r,r.p)}">${relText(r.r,r.p)}</td>
      <td class="tot">${r.p?r.g:"—"}</td>
      <td class="sub">${relText(r.r1,r.p1)}</td>
      <td class="sub">${relText(r.r2,r.p2)}</td>
      <td class="thru">${r.p?(r.p===18?"F":r.p):"—"}</td></tr>`;
  }).join("");
  document.getElementById("lbTable").innerHTML =
    `<thead><tr><th>Pos</th><th class="team">Team</th><th class="team">Players</th><th>Total</th><th>Gross</th><th>R1</th><th>R2</th><th>Thru</th></tr></thead><tbody>${rows}</tbody>`;
}

/* ---------- teams ---------- */
window.renderTeams = function renderTeams(){
  document.getElementById("teamList").innerHTML = state.teams.map((t,i)=>{
    const n = roster(t).length, pd = paidCount(t);
    const pls = t.players.map((p,pi)=>`
      <div class="prow">
        <input class="name pname" data-t="${i}" data-p="${pi}" value="${esc(p.n)}" placeholder="Player ${pi+1} — TBD" aria-label="Team ${num2(i)} player ${pi+1}">
        <label class="tog paid"><input type="checkbox" class="pflag" data-f="paid" data-t="${i}" data-p="${pi}" ${p.paid?"checked":""}> Paid</label>
        <span class="mullset">
          ${[0,1].map(mi=>`<label class="mull${(p.mull&&p.mull[mi])?" on":""}"><input type="checkbox" class="mullflag" data-t="${i}" data-p="${pi}" data-m="${mi}" ${(p.mull&&p.mull[mi])?"checked":""} aria-label="Team ${num2(i)} player ${pi+1} round ${mi+1} mulligan"><span>${mi===0?"R1":"R2"}</span></label>`).join("")}
        </span>
      </div>`).join("");
    return `<div class="tcard">
      <div class="thead">
        <span class="tnum"><small>Team</small>${num2(i)}</span>
        <span class="chips">
          <span class="chip ${n===SQUAD?"ok":"short"}" data-role="cnt">${n}/${SQUAD}</span>
          <span class="chip" data-role="ml" style="color:var(--marker-soft);background:#F2F4F2">${teamMulls(t)} mull</span>
        </span>
      </div>
      <div class="plist">${pls}</div>
      <div class="cartrow">
        <span class="cartneed ${(2-t.carts.filter(Boolean).length)?"bad":"good"}">${(2-t.carts.filter(Boolean).length)?(2-t.carts.filter(Boolean).length)+" to rent":"no rental"}</span>
        <span class="cartlab">Own carts</span>
        <span class="cartpick">
          ${[0,1,2].map(v=>`<button type="button" class="cartset${t.carts.filter(Boolean).length===v?" on":""}" data-t="${i}" data-v="${v}" aria-pressed="${t.carts.filter(Boolean).length===v}">${v}</button>`).join("")}
        </span>
        <span class="teamtake" data-role="take" title="Entry fees + mulligans">${money(teamTake(t))}</span>
      </div>
    </div>`;
  }).join("");
}
function updateChips(){
  document.querySelectorAll("#teamList .tcard").forEach((c,i)=>{
    const t = state.teams[i], n = roster(t).length;
    const a = c.querySelector('[data-role="cnt"]');
    if(a){ a.textContent = n+"/"+SQUAD; a.className = "chip "+(n===SQUAD?"ok":"short"); }
    const ml = c.querySelector('[data-role="ml"]');
    if(ml) ml.textContent = teamMulls(t)+" mull";
    const take = c.querySelector('[data-role="take"]');
    if(take) take.textContent = money(teamTake(t));
  });
}

/* ---------- fees ---------- */
window.renderFees = function renderFees(){
  const perPlayer = state.feeBasis === "player";
  const all = state.teams.flatMap((t,i)=>t.players.map((p,pi)=>({p,ti:i,pi})))
                         .filter(x=>x.p.n.trim());
  const paidPlayers = all.filter(x=>x.p.paid).length;
  const teamsPaid = state.teams.filter(teamPaid).length;
  const teamsWithRoster = state.teams.filter(t=>roster(t).length).length;

  const unit = perPlayer ? all.length : teamsWithRoster;
  const unitPaid = perPlayer ? paidPlayers : teamsPaid;
  const collected = unitPaid * state.fee;
  const expected = unit * state.fee;

  const mulls = fieldMulls(), mullCash = mulls*MULL_FEE;
  document.getElementById("moneyStats").innerHTML = `
    <div class="stat in"><div class="k">Entry collected</div><div class="v">${money(collected)}</div></div>
    <div class="stat owed"><div class="k">Entry outstanding</div><div class="v">${money(expected-collected)}</div></div>
    <div class="stat"><div class="k">Expected entry</div><div class="v">${money(expected)}</div></div>
    <div class="stat"><div class="k">${perPlayer?"Players paid":"Teams paid"}</div><div class="v">${unitPaid}/${unit}</div></div>
    <div class="stat"><div class="k">Mulligans sold</div><div class="v">${mulls}</div></div>
    <div class="stat in"><div class="k">Mulligan money</div><div class="v">${money(mullCash)}</div></div>
    <div class="stat in"><div class="k">Total take</div><div class="v">${money(expected+mullCash)}</div></div>`;

  const owing = all.filter(x=>!x.p.paid);
  const rows = owing.length
    ? owing.map(x=>`<tr>
        <td class="team">Team ${num2(x.ti)}</td>
        <td class="left">${esc(x.p.n)}</td>
        <td class="owe">${money(state.fee)}</td>
        <td><label class="tog paid"><input type="checkbox" class="pflag" data-f="paid" data-t="${x.ti}" data-p="${x.pi}"> Mark paid</label></td></tr>`).join("")
    : `<tr><td colspan="4" class="left" style="color:var(--green);font-weight:700">Everyone on the roster has paid.</td></tr>`;
  document.getElementById("oweTable").innerHTML =
    `<thead><tr><th class="team">Team</th><th class="team">Player</th><th>Owes</th><th>&nbsp;</th></tr></thead><tbody>${rows}</tbody>`;
}


/* ---------- pin prizes ---------- */
function renderPrizes(){
  const el = document.getElementById("prizeList");
  el.innerHTML = state.prizes.length
    ? state.prizes.map((z,i)=>`<span class="prizetag" draggable="true" data-pz="${i}">
        <b>${esc(z.prize)}</b>
        ${z.sponsor?`<em>${esc(z.sponsor)}</em>`:""}
        ${z.contact?`<u>${esc(z.contact)}</u>`:""}
        <button data-rm="${i}" aria-label="Remove ${esc(z.prize)}">&times;</button></span>`).join("")
    : `<span class="prizeempty">No prizes listed yet. Add them above.</span>`;
}
window.renderMaster = function renderMaster(){
  const rows = Array.from({length:HOLES},(_,i)=>{
    const h=i+1;
    const cs = state.cards.filter(c=>c.hole===h);
    const par = state.par[i];
    const contest = cs.map(c=>c.contest).filter(Boolean).join(" + ") || "—";
    const prize   = cs.map(c=>c.prize).filter(Boolean).join(" + ") || "—";
    const credit  = cs.map(c=>[c.sponsor,c.contact].filter(Boolean).join(" — ")).filter(Boolean).join(" + ") || "—";
    const g = state.groups[i]||1;
    return `<tr>
      <td class="mh">${h}</td>
      <td>${par}</td>
      <td class="left"><b>${esc(contest)}</b></td>
      <td class="left">${esc(prize)}</td>
      <td class="left sub">${esc(credit)}</td>
      <td>${g>1?GLET.slice(0,g).join("/"):"—"}</td>
    </tr>`;
  }).join("");
  document.getElementById("masterTitle").textContent =
    (state.event||"F&H Scramble") + " — Pin prizes";
  document.getElementById("masterTable").innerHTML =
    `<thead><tr><th>Hole</th><th>Par</th><th class="team">Contest</th><th class="team">Prize</th><th class="team">Sponsor &amp; donor</th><th>Groups</th></tr></thead><tbody>${rows}</tbody>`;
}
window.paintCard = function paintCard(ci){
  const el = document.querySelector(`.pcard[data-card="${ci}"]`);
  if(!el) return;
  const c = state.cards[ci];
  const h = Math.min(Math.max(c.hole,1),HOLES);
  const q = sel => el.querySelector(sel);
  const ct = q(".pc-contest");
  if(ct){ ct.textContent = c.contest || "Contest TBD"; ct.className = "pc-contest" + (c.contest ? "" : " blank"); }
  const pz = q(".pc-prize");
  if(pz){ pz.textContent = c.prize || "Prize TBD"; pz.className = "pc-prize" + (c.prize ? "" : " blank"); }
  const sp = q(".pc-sponsor"); if(sp) sp.textContent = c.sponsor || "";
  const dn = q(".pc-donor"); if(dn) dn.textContent = c.contact ? "Donated by " + c.contact : "";
  const hb = q(".pc-hole b"); if(hb) hb.textContent = h;
  renderMaster();
}
function renderCards(){
  const ev = state.event || "F&H Scramble";
  const dt = state.date && state.date !== "—" ? state.date : "";
  document.getElementById("cardDeck").innerHTML = state.cards.map((c,ci)=>{
    const h = Math.min(Math.max(c.hole,1),HOLES);
    const par = state.par[h-1], wy = TEES.White[h-1], by = TEES.Blue[h-1], ry = TEES.Red[h-1];
    const opts = ['<option value="">&mdash; prize &mdash;</option>']
      .concat(state.prizes.map((z,zi)=>`<option value="${zi}"${c.prize===z.prize?" selected":""}>${esc(z.prize)}</option>`)).join("");
    return `<div class="pcard" draggable="true" data-card="${ci}">
      <img class="pc-logo" src="/images/R.png" alt="" onerror="this.style.display='none'">
      <div class="pc-rail">${esc(ev)}${dt?" &middot; "+esc(dt):""} &middot; F&amp;H Golf Course</div>

      <div class="pc-holeline">
        <div class="pc-hole"><span>Hole</span><b>${h}</b></div>
        <div class="pc-contest${c.contest?"":" blank"}">${c.contest?esc(c.contest):"Contest TBD"}</div>
      </div>

      <div class="pc-block">
        <div class="pc-prize${c.prize?"":" blank"}">${c.prize?esc(c.prize):"Prize TBD"}</div>
      </div>

      <div class="pc-thanks">Thank you</div>
      <div class="pc-sponsor">${c.sponsor?esc(c.sponsor):""}</div>
      <div class="pc-donor">${c.contact?"Donated by "+esc(c.contact):""}</div>

      <div class="pc-space" aria-hidden="true"></div>

      <div class="pc-tools">
        <div class="pt-field wide">
          <label for="pz${ci}">Prize on this hole</label>
          <select class="cprize" id="pz${ci}" data-c="${ci}">${opts}</select>
        </div>
        <div class="pt-field wide">
          <label for="sp${ci}">Sponsor</label>
          <input class="csponsor" id="sp${ci}" data-c="${ci}" value="${esc(c.sponsor)}" placeholder="Sponsor">
        </div>
      </div>
    </div>`;
  }).join("");
}

window.renderCarts = function renderCarts(){
  const per = state.carts;
  const total = state.teams.length * per;
  const have = state.teams.reduce((s,t)=>s+t.carts.filter(Boolean).length,0);
  const need = total - have;
  document.getElementById("cartStats").innerHTML = `
    <div class="stat owed"><div class="k">Rental carts needed</div><div class="v">${need}</div></div>
    <div class="stat in"><div class="k">Own carts</div><div class="v">${have}</div></div>
    <div class="stat"><div class="k">Carts required</div><div class="v">${total}</div></div>
    <div class="stat"><div class="k">Teams</div><div class="v">${state.teams.length}</div></div>`;

  const rows = state.teams.map((t,i)=>{
    const n = t.carts.filter(c=>!c).length;
    if(!n) return "";
    const names = roster(t).map(p=>esc(p.n)).join(", ") || "—";
    return `<tr><td class="team">Team ${num2(i)}</td><td class="left">${names}</td><td class="owe">${n}</td></tr>`;
  }).filter(Boolean).join("");
  document.getElementById("cartTable").innerHTML =
    `<thead><tr><th class="team">Team</th><th class="team">Players</th><th>Rentals</th></tr></thead><tbody>${
      rows || '<tr><td colspan="3" class="left" style="color:var(--green);font-weight:700">No rentals needed — every team is bringing their own.</td></tr>'}</tbody>`;
}
function plUpdateTotals(){
  const expTotal = state.expenses.reduce((a,e)=>a+(Number(e.amount)||0),0);
  const foot = document.querySelector("#expTable .expfoot .owe");
  if(foot) foot.textContent = money(expTotal);
  const netEl = document.getElementById("plNet");
  if(!netEl) return;
  const rosterCount = state.teams.reduce((a,t)=>a+roster(t).length,0);
  const paidPlayers = state.teams.reduce((a,t)=>a+paidCount(t),0);
  const mullRevenue = fieldMulls() * MULL_FEE;
  const revenueProjected = rosterCount * state.fee + mullRevenue;
  const revenueCollected = paidPlayers * state.fee + mullRevenue;
  const netProjected = revenueProjected - expTotal;
  const netCollected = revenueCollected - expTotal;
  const netClass = n => n >= 0 ? "in" : "owed";
  netEl.innerHTML = `
    <div class="stat ${netClass(netProjected)}"><div class="k">Net (projected)</div><div class="v">${money(netProjected)}</div></div>
    <div class="stat ${netClass(netCollected)}"><div class="k">Net (collected)</div><div class="v">${money(netCollected)}</div></div>
    <div class="stat owed"><div class="k">Total expenses</div><div class="v">${money(expTotal)}</div></div>`;
}

window.renderPL = function renderPL(){
  const wrap = document.getElementById("plRevenue");
  if(!wrap) return;
  const rosterCount = state.teams.reduce((a,t)=>a+roster(t).length,0);
  const paidPlayers = state.teams.reduce((a,t)=>a+paidCount(t),0);
  const entryProjected = rosterCount * state.fee;
  const entryCollected = paidPlayers * state.fee;
  const mullRevenue = fieldMulls() * MULL_FEE;
  const revenueProjected = entryProjected + mullRevenue;
  const revenueCollected = entryCollected + mullRevenue;
  const expenseTotal = state.expenses.reduce((a,e)=>a+(Number(e.amount)||0),0);
  const netProjected = revenueProjected - expenseTotal;
  const netCollected = revenueCollected - expenseTotal;

  wrap.innerHTML = `
    <div class="stat in"><div class="k">Entry projected</div><div class="v">${money(entryProjected)}</div></div>
    <div class="stat"><div class="k">Entry collected</div><div class="v">${money(entryCollected)}</div></div>
    <div class="stat in"><div class="k">Mulligan money</div><div class="v">${money(mullRevenue)}</div></div>
    <div class="stat in"><div class="k">Total revenue (projected)</div><div class="v">${money(revenueProjected)}</div></div>`;

  const rows = state.expenses.length
    ? state.expenses.map((e,i)=>`<tr>
        <td class="left"><input class="expname" data-eidx="${i}" value="${esc(e.desc||"")}" placeholder="Description"></td>
        <td class="owe" style="text-align:right;padding-right:14px"><input class="expamt" data-eidx="${i}" type="number" step="0.01" value="${Number(e.amount)||0}" aria-label="Amount"></td>
        <td><button class="expdel" data-erm="${i}" aria-label="Remove expense" title="Remove">&times;</button></td>
      </tr>`).join("")
    : `<tr><td colspan="3" class="left" style="color:var(--marker-soft);font-style:italic;padding:14px">No expenses logged yet.</td></tr>`;
  document.getElementById("expTable").innerHTML =
    `<thead><tr><th class="team">Description</th><th style="text-align:right;padding-right:14px">Amount</th><th style="width:44px"></th></tr></thead>
     <tbody>${rows}
       <tr class="expfoot"><td class="team" style="font-weight:800">Total expenses</td><td class="owe" style="text-align:right;padding-right:14px;font-weight:800">${money(expenseTotal)}</td><td></td></tr>
     </tbody>`;

  const netClass = n => n >= 0 ? "in" : "owed";
  document.getElementById("plNet").innerHTML = `
    <div class="stat ${netClass(netProjected)}"><div class="k">Net (projected)</div><div class="v">${money(netProjected)}</div></div>
    <div class="stat ${netClass(netCollected)}"><div class="k">Net (collected)</div><div class="v">${money(netCollected)}</div></div>
    <div class="stat owed"><div class="k">Total expenses</div><div class="v">${money(expenseTotal)}</div></div>`;
}

window.renderThanks = function renderThanks(){
  const paint = (id, list, kind) => {
    const el = document.getElementById(id);
    if(!el) return;
    el.innerHTML = list.length
      ? list.map((name,i)=>`<span class="thankchip">
          <b>${esc(name)}</b>
          <button class="thankrm admin-only" data-thanksrm="${kind}:${i}" aria-label="Remove ${esc(name)}" title="Remove">&times;</button>
        </span>`).join("")
      : `<span class="prizeempty">No entries yet.</span>`;
  };
  paint("sponsorsList", state.thanks.sponsors || [], "sponsors");
  paint("donorsList", state.thanks.donors || [], "donors");
  paint("organizersList", state.thanks.organizers || [], "organizers");
}

const MEALS = [
  {name:"Breakfast burritos", supplied:"Dan Firme"},
  {name:"Pork"},
  {name:"Buns"},
  {name:"Chips"},
  {name:"Brownies"},
  {name:"Water"}
];
const WORKER_MEALS = 10;
window.renderMeal = function renderMeal(){
  const el = document.getElementById("mealGrid");
  if(!el) return;
  const players = state.teams.reduce((a,t)=>a+roster(t).length,0);
  const total = players + WORKER_MEALS;
  const head = `
    <div class="mealstat"><div class="mealk">Players</div><div class="mealv">${players}</div></div>
    <div class="mealstat"><div class="mealk">Workers</div><div class="mealv">${WORKER_MEALS}</div></div>
    <div class="mealstat total"><div class="mealk">Meals total</div><div class="mealv">${total}</div></div>`;
  const items = MEALS.map(m => m.supplied
    ? `<div class="mealstat supplied"><div class="mealk">${esc(m.name)}</div><div class="mealv smpl">Supplied by ${esc(m.supplied)}</div></div>`
    : `<div class="mealstat"><div class="mealk">${esc(m.name)}</div><div class="mealv">${total}</div></div>`
  ).join("");
  el.innerHTML = head + items;
}

window.renderTodo = function renderTodo(){
  const el = document.getElementById("todoList");
  if(!el) return;
  el.innerHTML = state.todos.length
    ? state.todos.map((t,i)=>{
        const people = Array.isArray(t.people) ? t.people : null;
        const peopleHtml = people ? `<div class="todo-people">
          ${people.map((p,pi)=>`<input class="todo-person" data-tidx="${i}" data-pidx="${pi}" value="${esc(p||"")}" placeholder="Person ${pi+1}">`).join("")}
        </div>` : "";
        return `<div class="todo${t.done?" done":""}" data-todo="${i}">
          <label class="todo-check"><input type="checkbox" class="todocheck" data-tidx="${i}" ${t.done?"checked":""} aria-label="Done"></label>
          <input class="todotext" data-tidx="${i}" value="${esc(t.text||"")}" placeholder="Task">
          <button class="todo-rm" data-trm="${i}" aria-label="Remove task" title="Remove">&times;</button>
          ${peopleHtml}
        </div>`;
      }).join("")
    : `<p class="prizeempty">Nothing on the list yet.</p>`;
  const stats = document.getElementById("todoStats");
  if(stats){
    const done = state.todos.filter(t=>t.done).length;
    const total = state.todos.length;
    stats.textContent = total ? `${done} of ${total} done` : "";
  }
}

function renderAuction(){
  const el = document.getElementById("auctionList");
  if(!el) return;
  el.innerHTML = state.auction.length
    ? state.auction.map((a,i)=>`<div class="acard">
        <div class="ac-body">
          <div class="ac-item">${esc(a.item||"")}</div>
          ${a.sponsor?`<div class="ac-sponsor">${esc(a.sponsor)}</div>`:""}
          ${a.contact?`<div class="ac-contact">Donated by ${esc(a.contact)}</div>`:""}
        </div>
        <button class="ac-rm admin-only" data-arm="${i}" aria-label="Remove ${esc(a.item||'item')}" title="Remove">&times;</button>
      </div>`).join("")
    : `<p class="prizeempty">No auction items yet.</p>`;
}
window.renderAuction = renderAuction;

window.renderAll = function renderAll(){ renderSwitches(); renderTee(); renderCard(); renderBoard(); renderTeams(); renderFees(); renderPrizes(); renderMaster(); renderCards(); renderSplits(); renderCarts(); renderAuction(); renderPL(); renderTodo(); renderMeal(); renderThanks(); }

function swapSlots(i,j){
  if(!isAdmin()) return;
  if(i===j||i==null||j==null) return;
  const o = order(); [o[i],o[j]]=[o[j],o[i]]; renderTee();
}

/* ---------- drag & drop ---------- */
let dragFrom=null, pzFrom=null, cardFrom=null;
document.addEventListener("dragstart", e=>{
  const tag=e.target.closest(".prizetag");
  if(tag){ pzFrom=+tag.dataset.pz; cardFrom=null; tag.classList.add("dragging");
    e.dataTransfer.effectAllowed="copy"; e.dataTransfer.setData("text/plain","pz"+pzFrom); return; }
  const pc=e.target.closest(".pcard");
  if(pc){ cardFrom=+pc.dataset.card; pzFrom=null; pc.classList.add("dragging");
    e.dataTransfer.effectAllowed="move"; e.dataTransfer.setData("text/plain","card"+cardFrom); return; }
  const seat=e.target.closest(".tmc"); if(!seat) return;
  dragFrom=+seat.dataset.i; seat.classList.add("dragging");
  e.dataTransfer.effectAllowed="move";
  e.dataTransfer.setData("text/plain",String(dragFrom));
});
document.addEventListener("dragover", e=>{
  if(pzFrom!==null || cardFrom!==null){
    const pc=e.target.closest(".pcard");
    if(!pc) return;
    e.preventDefault(); e.dataTransfer.dropEffect = pzFrom!==null ? "copy" : "move";
    document.querySelectorAll(".pcard.over").forEach(el=>el.classList.remove("over"));
    if(cardFrom===null || +pc.dataset.card!==cardFrom) pc.classList.add("over");
    return;
  }
  const tgt=e.target.closest(".tmc"); if(!tgt||dragFrom===null) return;
  e.preventDefault(); e.dataTransfer.dropEffect="move";
  document.querySelectorAll(".over").forEach(el=>el.classList.remove("over"));
  if(+tgt.dataset.i!==dragFrom) tgt.classList.add("over");
});
document.addEventListener("drop", e=>{
  if(pzFrom!==null || cardFrom!==null){
    const pc=e.target.closest(".pcard");
    if(!pc) return;
    e.preventDefault();
    const to=+pc.dataset.card;
    if(pzFrom!==null){
      const z=state.prizes[pzFrom];
      const c=state.cards[to];
      c.prize=z.prize; c.sponsor=z.sponsor; c.contact=z.contact;
      flash(z.prize+" → hole "+c.hole+".");
    } else if(cardFrom!==null && cardFrom!==to){
      const a=state.cards[cardFrom], b=state.cards[to];
      [a.prize,b.prize]=[b.prize,a.prize];
      [a.sponsor,b.sponsor]=[b.sponsor,a.sponsor];
      [a.contact,b.contact]=[b.contact,a.contact];
      flash("Prizes swapped between hole "+a.hole+" and hole "+b.hole+".");
    }
    pzFrom=null; cardFrom=null;
    renderCards(); renderMaster();
    return;
  }
  const tgt=e.target.closest(".tmc"); if(!tgt||dragFrom===null) return;
  e.preventDefault(); swapSlots(dragFrom,+tgt.dataset.i); dragFrom=null;
});
document.addEventListener("dragend", ()=>{
  document.querySelectorAll(".dragging,.over").forEach(el=>el.classList.remove("dragging","over"));
  dragFrom=null; pzFrom=null; cardFrom=null;
});

/* ---------- clicks ---------- */
document.addEventListener("click", e=>{
  const sw=e.target.closest(".rsw button");
  if(sw){
    cardRound = +sw.dataset.r;
    renderSwitches(); renderCard();
    return;
  }
  if(e.target.closest(".slotpick")) return;
  const sp=e.target.closest("[data-split]");
  if(sp){
    const h=+sp.dataset.split;
    const cur=state.groups[h-1]||1;
    const next=cur>=4?1:cur+1;
    state.groups[h-1]=next;
    buildStart(); picked=null; renderSplits(); renderTee(); renderCards();
    flash("Hole "+h+(next===1?" is now a single tee.":" now runs "+GLET.slice(0,next).join("/")+"."));
    return;
  }
  const rm=e.target.closest("[data-rm]");
  if(rm){ state.prizes.splice(+rm.dataset.rm,1); renderPrizes(); renderCards(); return; }
  const arm=e.target.closest("[data-arm]");
  if(arm){ state.auction.splice(+arm.dataset.arm,1); renderAuction(); return; }
  const erm=e.target.closest("[data-erm]");
  if(erm){ state.expenses.splice(+erm.dataset.erm,1); renderPL(); return; }
  const trm=e.target.closest("[data-trm]");
  if(trm){ state.todos.splice(+trm.dataset.trm,1); renderTodo(); return; }
  const thrm=e.target.closest("[data-thanksrm]");
  if(thrm){
    const [kind, idx] = thrm.dataset.thanksrm.split(":");
    if(state.thanks[kind]){ state.thanks[kind].splice(+idx,1); renderThanks(); }
    return;
  }
  const cs=e.target.closest(".cartset");
  if(cs){
    const v=+cs.dataset.v;
    state.teams[+cs.dataset.t].carts = [v>=1, v>=2];
    renderTee(); renderTeams(); renderCarts(); return;
  }
  if(e.target.closest(".tmc-pl, .tmc-carts, .mull, .tmc-pname, .mullset, .tmc input")) return;
  const seat=e.target.closest(".tmc");
  if(seat){
    if(!isAdmin()) return;
    const i=+seat.dataset.i;
    const t=state.teams[order()[i]];
    if(picked===null){ picked=i; renderTee(); flash("Picked up "+(t?label(t):"open spot")+" — tap another spot to swap."); }
    else if(picked===i){ picked=null; renderTee(); flash("Put it back."); }
    else { const p=picked; picked=null; swapSlots(p,i); flash("Swapped."); }
  }
});
document.addEventListener("keydown", e=>{
  if(e.key!=="Enter" && e.key!==" ") return;
  const seat=e.target.closest(".tmc");
  if(seat){ e.preventDefault(); seat.click(); }
});

/* ---------- checkboxes ---------- */
document.addEventListener("change", e=>{
  const mf=e.target.closest(".mullflag");
  if(mf){
    const pl=state.teams[+mf.dataset.t].players[+mf.dataset.p];
    if(!pl.mull) pl.mull=[false,false];
    pl.mull[+mf.dataset.m]=mf.checked;
    renderTee(); renderTeams(); renderFees(); renderPL(); return;
  }
  const cb=e.target.closest(".pflag");
  if(cb){
    state.teams[+cb.dataset.t].players[+cb.dataset.p][cb.dataset.f]=cb.checked;
    renderTee(); renderTeams(); renderFees(); renderPL(); return;
  }
  const tc=e.target.closest(".todocheck");
  if(tc){
    state.todos[+tc.dataset.tidx].done = tc.checked;
    const row = tc.closest(".todo");
    if(row) row.classList.toggle("done", tc.checked);
    const stats = document.getElementById("todoStats");
    if(stats){
      const done = state.todos.filter(t=>t.done).length;
      stats.textContent = state.todos.length ? `${done} of ${state.todos.length} done` : "";
    }
    queueSave();
    return;
  }
  const cp=e.target.closest(".cprize");
  if(cp){
    const ci=+cp.dataset.c, c=state.cards[ci];
    if(cp.value===""){ c.prize=""; c.sponsor=""; c.contact=""; }
    else { const z=state.prizes[+cp.value]; c.prize=z.prize; c.sponsor=z.sponsor; c.contact=z.contact; }
    const sp=document.querySelector(`.csponsor[data-c="${ci}"]`);
    if(sp) sp.value=c.sponsor;
    paintCard(ci); return;
  }
  const ch=e.target.closest(".chole");
  if(ch){ state.cards[+ch.dataset.c].hole=+ch.value; paintCard(+ch.dataset.c); return; }
  if(e.target.id==="feeBasis"){ state.feeBasis=e.target.value; renderFees(); }
});

/* ---------- inputs ---------- */
document.addEventListener("input", e=>{
  const el=e.target;
  if(el.classList.contains("score")){
    const v=el.value.trim(), n=v===""?null:parseInt(v,10);
    const r = +(el.dataset.r || 0), h = +el.dataset.h;
    state.teams[+el.dataset.t].scores[r][h]=(n!==null&&!isNaN(n)&&n>0)?n:null;
    refreshTotals();
  } else if(el.classList.contains("par")){
    const n=parseInt(el.value,10);
    state.par[+el.dataset.h]=isNaN(n)?0:n;
    document.querySelectorAll(`#cardTable input.par[data-h="${el.dataset.h}"]`).forEach(inp=>{ if(inp!==el) inp.value = el.value; });
    refreshTotals();
  } else if(el.classList.contains("pname")){
    state.teams[+el.dataset.t].players[+el.dataset.p].n=el.value;
    const fromTee = el.classList.contains("tmc-pname");
    if(!fromTee) renderTee();
    renderBoard(); updateChips(); renderFees(); plUpdateTotals(); renderMeal();
  } else if(el.classList.contains("ccontest")){
    state.cards[+el.dataset.c].contest=el.value;
    const t=el.closest(".pcard").querySelector(".pc-contest");
    t.textContent = el.value || "Contest to be set";
    t.className = "pc-contest" + (el.value?"":" blank");
    renderMaster();
  } else if(el.classList.contains("csponsor")){
    state.cards[+el.dataset.c].sponsor=el.value;
    paintCard(+el.dataset.c);
  } else if(el.id==="feeAmt"){
    const n=parseFloat(el.value); state.fee=isNaN(n)?0:n; renderFees(); renderPL();
  } else if(el.classList.contains("todotext")){
    state.todos[+el.dataset.tidx].text = el.value;
    queueSave();
  } else if(el.classList.contains("todo-person")){
    const t = state.todos[+el.dataset.tidx];
    if(!Array.isArray(t.people)) t.people = [];
    t.people[+el.dataset.pidx] = el.value;
    queueSave();
  } else if(el.classList.contains("expname")){
    state.expenses[+el.dataset.eidx].desc = el.value;
    queueSave();
  } else if(el.classList.contains("expamt")){
    const n=parseFloat(el.value); state.expenses[+el.dataset.eidx].amount = isNaN(n)?0:n;
    plUpdateTotals();
    queueSave();
  } else if(el.id==="evtName"){
    state.event=el.textContent.trim();
    document.querySelectorAll(".pc-rail").forEach(r=>{
      r.innerHTML = esc(state.event||"F&H Scramble")+(state.date&&state.date!=="—"?" &middot; "+esc(state.date):"")+" &middot; F&amp;H Golf Course";
    });
    renderMaster();
  }
  else if(el.id==="evtDate"){
    state.date=el.textContent.trim();
    document.querySelectorAll(".pc-rail").forEach(r=>{
      r.innerHTML = esc(state.event||"F&H Scramble")+(state.date&&state.date!=="—"?" &middot; "+esc(state.date):"")+" &middot; F&amp;H Golf Course";
    });
  }
});
function refreshTotals(){
  const parRow = document.querySelector('#cardTable tr[data-role="par"]');
  if(parRow){
    const pt = parTotal();
    parRow.querySelectorAll('.sub').forEach(el => el.textContent = pt);
    const g = parRow.querySelector('.grand');
    if(g) g.textContent = pt * 2;
  }
  state.teams.forEach((t,i)=>{
    const tr = document.querySelector(`#cardTable tr[data-role="team"][data-t="${i}"]`);
    if(!tr) return;
    const p1=played(t,0), s1=strokes(t,0);
    const p2=played(t,1), s2=strokes(t,1);
    const pAll=p1+p2, sAll=s1+s2, rAll=rel18(t);
    const sub1=tr.querySelector('.sub.r1'), sub2=tr.querySelector('.sub.r2');
    const grand=tr.querySelector('.grand'), relCell=tr.querySelector('.rel');
    if(sub1) sub1.textContent = p1 ? s1 : "—";
    if(sub2) sub2.textContent = p2 ? s2 : "—";
    if(grand) grand.textContent = pAll ? sAll : "—";
    if(relCell){ relCell.textContent = relText(rAll, pAll); relCell.className = "rel "+relClass(rAll, pAll); }
  });
  renderBoard();
}

/* ---------- tabs ---------- */
document.querySelectorAll('[role="tab"]').forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll('[role="tab"]').forEach(b=>{
      const on=b===btn;
      b.setAttribute("aria-selected",on);
      document.getElementById(b.getAttribute("aria-controls")).hidden=!on;
    });
  });
});

/* ---------- actions ---------- */
document.getElementById("btnShuffle")?.addEventListener("click",()=>{
  const o=order();
  for(let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; }
  state.starts[1] = [...state.starts[0]];
  picked=null; renderTee(); flash("Starting positions redrawn.");
});
document.getElementById("btnClear")?.addEventListener("click",()=>{
  if(!confirm("Clear all scores for both rounds?")) return;
  state.teams.forEach(t=>{ t.scores[0]=Array(HOLES).fill(null); t.scores[1]=Array(HOLES).fill(null); });
  renderCard(); renderBoard(); flash("All scores cleared.");
});
function addPrize(){
  const pz=document.getElementById("prizeIn"), sp=document.getElementById("sponsorIn"), ct=document.getElementById("contactIn");
  const prize=pz.value.trim();
  if(!prize){ pz.focus(); return; }
  if(state.prizes.some(z=>z.prize===prize)){ flash("That prize is already on the list."); return; }
  state.prizes.push({prize, sponsor:sp.value.trim(), contact:ct.value.trim()});
  pz.value=""; sp.value=""; ct.value=""; pz.focus();
  renderPrizes(); renderCards();
}
document.getElementById("btnAddPrize").addEventListener("click",addPrize);
["prizeIn","sponsorIn","contactIn"].forEach(id=>
  document.getElementById(id).addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); addPrize(); }}));

function addAuction(){
  const it=document.getElementById("auctionItemIn"), sp=document.getElementById("auctionSponsorIn"), ct=document.getElementById("auctionContactIn");
  const item=it.value.trim();
  if(!item){ it.focus(); return; }
  state.auction.push({item, sponsor:sp.value.trim(), contact:ct.value.trim()});
  it.value=""; sp.value=""; ct.value=""; it.focus();
  renderAuction();
}
document.getElementById("btnAddAuction")?.addEventListener("click",addAuction);
["auctionItemIn","auctionSponsorIn","auctionContactIn"].forEach(id=>
  document.getElementById(id)?.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); addAuction(); }}));

function addExpense(){
  const d=document.getElementById("expDesc"), a=document.getElementById("expAmt");
  const desc=d.value.trim();
  const amt=parseFloat(a.value);
  if(!desc && isNaN(amt)){ d.focus(); return; }
  state.expenses.push({desc, amount:isNaN(amt)?0:amt});
  d.value=""; a.value=""; d.focus();
  renderPL();
}
document.getElementById("btnAddExpense")?.addEventListener("click",addExpense);
["expDesc","expAmt"].forEach(id=>
  document.getElementById(id)?.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); addExpense(); }}));

function addTodo(){
  const inp = document.getElementById("todoIn");
  const t = inp.value.trim();
  if(!t){ inp.focus(); return; }
  state.todos.push({text:t, done:false});
  inp.value = ""; inp.focus();
  renderTodo();
}
document.getElementById("btnAddTodo")?.addEventListener("click", addTodo);
document.getElementById("todoIn")?.addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); addTodo(); }});

function makeThankAdder(inputId, kind){
  return () => {
    const inp = document.getElementById(inputId);
    const v = inp.value.trim();
    if(!v){ inp.focus(); return; }
    if(!Array.isArray(state.thanks[kind])) state.thanks[kind] = [];
    state.thanks[kind].push(v);
    inp.value = ""; inp.focus();
    renderThanks();
  };
}
const addSponsor = makeThankAdder("thanksSponIn","sponsors");
const addDonor   = makeThankAdder("thanksDonIn","donors");
const addOrg     = makeThankAdder("thanksOrgIn","organizers");
document.getElementById("btnAddSpon")?.addEventListener("click", addSponsor);
document.getElementById("btnAddDon")?.addEventListener("click", addDonor);
document.getElementById("btnAddOrg")?.addEventListener("click", addOrg);
document.getElementById("thanksSponIn")?.addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); addSponsor(); }});
document.getElementById("thanksDonIn")?.addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); addDonor(); }});
document.getElementById("thanksOrgIn")?.addEventListener("keydown", e => { if(e.key==="Enter"){ e.preventDefault(); addOrg(); }});
document.getElementById("btnAddCard").addEventListener("click",()=>{
  state.cards.push({hole:1,contest:"",prize:"",sponsor:"",contact:""}); renderCards(); flash("Card added.");
});
document.getElementById("btnPrintList").addEventListener("click",()=>{
  document.body.classList.add("printlist");
  const off=()=>{ document.body.classList.remove("printlist"); window.removeEventListener("afterprint",off); };
  window.addEventListener("afterprint",off);
  window.print(); setTimeout(off,1500);
});
document.getElementById("btnPrintCards").addEventListener("click",()=>{
  document.body.classList.add("printcards");
  const styleEl = document.createElement("style");
  styleEl.id = "printcards-page";
  styleEl.textContent = "@page{size:letter portrait;margin:0.4in}";
  document.head.appendChild(styleEl);
  const off=()=>{
    document.body.classList.remove("printcards");
    styleEl.remove();
    window.removeEventListener("afterprint",off);
  };
  window.addEventListener("afterprint",off);
  window.print();
  setTimeout(off,1500);
});
document.getElementById("btnPrint").addEventListener("click",()=>window.print());

let flashTimer=null;
window.flash = function flash(msg){
  const el=document.getElementById("saveline");
  if(!el.dataset.base) el.dataset.base=el.textContent;
  el.textContent=msg;
  clearTimeout(flashTimer);
  flashTimer=setTimeout(()=>{el.textContent=el.dataset.base;},2600);
}

renderAll();


/* ============================================================
   PERSISTENCE — Airtable via /api/state, with local fallback
   ============================================================ */
const LS_KEY = "fh-scramble-state";
const ADMIN_PASSWORD = "BulldogGolf"; // change here — match Vercel EDIT_PASSWORD if you want server-side gating too
const ADMIN_KEY = "fh-scramble-admin";
let syncTimer = null, syncing = false, dirty = false, lastSaved = null;
const isAdmin = () => document.body.classList.contains("admin");

function setStatus(msg, kind){
  const el = document.getElementById("syncStatus");
  if(!el) return;
  el.textContent = msg;
  el.className = "syncstatus " + (kind || "");
}

function cacheLocal(){
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch(e){}
}
function readLocal(){
  try { const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : null; } catch(e){ return null; }
}

function hydrate(d){
  if(!d || !Array.isArray(d.teams)) return false;
  state.event = d.event ?? state.event;
  state.date = d.date ?? state.date;
  state.fee = typeof d.fee === "number" ? d.fee : state.fee;
  state.feeBasis = d.feeBasis === "team" ? "team" : "player";
  state.carts = typeof d.carts === "number" ? d.carts : state.carts;
  state.par = Array.isArray(d.par) && d.par.length === HOLES ? d.par : state.par;
  if(Array.isArray(d.groups) && d.groups.length === HOLES)
    state.groups = d.groups.map(g => Math.min(Math.max(Number(g)||1,1),4));
  buildStart();

  state.prizes = Array.isArray(d.prizes)
    ? d.prizes.map(z => typeof z === "string"
        ? {prize:z, sponsor:"", contact:""}
        : {prize:z.prize||"", sponsor:z.sponsor||"", contact:z.contact||""})
    : state.prizes;

  state.cards = Array.isArray(d.cards) && d.cards.length
    ? d.cards.map(c => ({hole:Number(c.hole)||1, contest:c.contest||"", prize:c.prize||"", sponsor:c.sponsor||"", contact:c.contact||""}))
    : state.cards;

  state.auction = Array.isArray(d.auction)
    ? d.auction.map(a => ({item:(a&&a.item)||"", sponsor:(a&&a.sponsor)||"", contact:(a&&a.contact)||""}))
    : [];

  // Only overwrite expenses if the loaded state actually has an expenses field;
  // otherwise keep whatever the initial state seeded so first-run doesn't blank the sheet.
  if(Array.isArray(d.expenses)){
    state.expenses = d.expenses.map(e => ({desc:(e&&e.desc)||"", amount:Number(e&&e.amount)||0}));
  }
  if(Array.isArray(d.todos)){
    state.todos = d.todos.map(t => ({
      text:(t&&t.text)||"",
      done:!!(t&&t.done),
      ...(Array.isArray(t&&t.people) ? {people: t.people.map(p => (p==null?"":String(p)))} : {})
    }));
  }
  if(d.thanks && typeof d.thanks === "object"){
    const clean = arr => Array.isArray(arr) ? arr.map(v => String(v||"")).filter(Boolean) : [];
    state.thanks = {
      sponsors:   clean(d.thanks.sponsors),
      donors:     clean(d.thanks.donors),
      organizers: clean(d.thanks.organizers)
    };
  }
  if(typeof d.scoresSeeded === "boolean") state.scoresSeeded = d.scoresSeeded;

  state.teams = d.teams.map(t => {
    let sc = t.scores;
    if(Array.isArray(sc) && sc.length && !Array.isArray(sc[0])) sc = [sc, Array(HOLES).fill(null)];
    if(!Array.isArray(sc)) sc = [Array(HOLES).fill(null), Array(HOLES).fill(null)];
    while(sc.length < ROUNDS) sc.push(Array(HOLES).fill(null));
    let pl = Array.isArray(t.players)
      ? t.players.map(p => ({
          n:(p&&p.n)||"", red:!!(p&&p.red), paid:!!(p&&p.paid),
          mull: Array.isArray(p&&p.mull) ? [!!p.mull[0], !!p.mull[1]] : [false,false]
        }))
      : [];
    while(pl.length < SQUAD) pl.push({n:"",red:false,paid:false,mull:[false,false]});
    let ct = Array.isArray(t.carts) ? t.carts.map(Boolean) : [];
    while(ct.length < 2) ct.push(false);
    return {players: pl.slice(0,SQUAD), carts: ct.slice(0,2), scores: sc.slice(0,ROUNDS)};
  });

  const n = state.teams.length;
  state.starts = (Array.isArray(d.starts) && d.starts.length === ROUNDS)
    ? d.starts.map(o => Array.isArray(o) && o.length === n ? o.slice() : [...Array(n).keys()])
    : [[...Array(n).keys()], [...Array(n).keys()]];

  const nm = document.getElementById("evtName"); if(nm) nm.textContent = state.event;
  const dt = document.getElementById("evtDate"); if(dt) dt.textContent = state.date || "—";
  const fa = document.getElementById("feeAmt"); if(fa) fa.value = state.fee;
  const fb = document.getElementById("feeBasis"); if(fb) fb.value = state.feeBasis;
  return true;
}

async function loadState(){
  setStatus("Loading…");
  try {
    const r = await fetch("/api/state", {cache:"no-store"});
    if(!r.ok) throw new Error("HTTP " + r.status);
    const j = await r.json();
    if(j && j.data && hydrate(j.data)){
      ensureScores();
      renderAll(); cacheLocal();
      lastSaved = j.updatedAt || new Date().toISOString();
      setStatus("Loaded from Airtable", "ok");
      return;
    }
    if(ensureScores()) renderAll();
    setStatus("New tournament — nothing saved yet", "warn");
  } catch(err){
    const local = readLocal();
    if(local && hydrate(local)){
      ensureScores();
      renderAll();
      setStatus("Offline — using this device's copy", "warn");
    } else {
      if(ensureScores()) renderAll();
      setStatus("Offline — starting fresh", "warn");
    }
  }
}

async function saveState(){
  if(!isAdmin()) return;
  if(syncing){ dirty = true; return; }
  syncing = true; dirty = false;
  setStatus("Saving…");
  cacheLocal();
  try {
    const r = await fetch("/api/state", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-edit-password": sessionStorage.getItem(ADMIN_KEY) || ""
      },
      body: JSON.stringify({data: state})
    });
    if(r.status === 401){
      exitAdmin();
      setStatus("Admin session rejected — signed out", "bad");
      return;
    }
    if(!r.ok) throw new Error("HTTP " + r.status);
    lastSaved = new Date();
    setStatus("Saved " + lastSaved.toLocaleTimeString([], {hour:"numeric", minute:"2-digit"}), "ok");
  } catch(err){
    setStatus("Not saved — kept on this device", "bad");
  } finally {
    syncing = false;
    if(dirty) queueSave();
  }
}

function queueSave(){
  if(!isAdmin()) return;
  cacheLocal();
  setStatus("Unsaved changes");
  clearTimeout(syncTimer);
  syncTimer = setTimeout(saveState, 1200);
}

/* every mutation funnels through the existing render calls, so hook those */
["renderTee","renderCard","renderBoard","renderTeams","renderFees","renderMaster","renderCarts","paintCard","renderSplits","renderAuction","renderPL","renderTodo","renderMeal","renderThanks"]
  .forEach(fn => {
    const orig = window[fn];
    if(typeof orig !== "function") return;
    window[fn] = function(){ const out = orig.apply(this, arguments); queueSave(); return out; };
  });

document.getElementById("btnSaveNow")?.addEventListener("click", () => { clearTimeout(syncTimer); saveState(); });
document.getElementById("btnReload")?.addEventListener("click", loadState);
window.addEventListener("beforeunload", cacheLocal);

/* ---- export / import stay available as a backup ---- */
document.getElementById("btnExport")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = (state.event || "tournament").replace(/[^\w-]+/g, "-").toLowerCase() + "-backup.json";
  a.click(); URL.revokeObjectURL(a.href);
});
document.getElementById("btnImport")?.addEventListener("click", () => document.getElementById("fileIn").click());
document.getElementById("fileIn")?.addEventListener("change", e => {
  const f = e.target.files[0]; if(!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const d = JSON.parse(rd.result);
      if(!hydrate(d)) throw 0;
      renderAll(); saveState(); flash("Backup loaded.");
    } catch(err){ flash("That file isn't a saved tournament."); }
  };
  rd.readAsText(f); e.target.value = "";
});

/* ============================================================
   ADMIN PORTAL — click the corner logo to sign in / out
   ============================================================ */
function applyAdminUI(){
  const admin = isAdmin();
  const nm = document.getElementById("evtName");
  const dt = document.getElementById("evtDate");
  if(nm) nm.contentEditable = admin ? "true" : "false";
  if(dt) dt.contentEditable = admin ? "true" : "false";
}
function enterAdmin(pw){
  document.body.classList.add("admin");
  sessionStorage.setItem(ADMIN_KEY, pw);
  applyAdminUI();
  renderTee();
  flash("Admin mode on.");
}
function exitAdmin(){
  document.body.classList.remove("admin");
  sessionStorage.removeItem(ADMIN_KEY);
  applyAdminUI();
  picked = null;
  const current = document.querySelector('[role="tab"][aria-selected="true"]');
  if(current && current.classList.contains("admin-only")){
    document.getElementById("tab-board")?.click();
  }
  renderTee();
  flash("Signed out.");
}
document.getElementById("adminGate")?.addEventListener("click", () => {
  if(isAdmin()){
    if(confirm("Sign out of admin?")) exitAdmin();
    return;
  }
  const pw = prompt("Admin password");
  if(pw == null) return;
  if(pw === ADMIN_PASSWORD){
    enterAdmin(pw);
  } else {
    alert("Wrong password.");
  }
});

// Restore admin mode from sessionStorage if the password matches.
if(sessionStorage.getItem(ADMIN_KEY) === ADMIN_PASSWORD){
  document.body.classList.add("admin");
}
applyAdminUI();
// Public visitors land on the leaderboard instead of the tee sheet by default.
if(!isAdmin()){
  document.getElementById("tab-board")?.click();
}

/* ---- Share this site + QR modal ---- */
function shareUrl(){ return location.origin + location.pathname; }
function openQR(){
  const url = shareUrl();
  const img = document.getElementById("qrImage");
  if(img) img.src = "https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=8&data=" + encodeURIComponent(url);
  const u = document.getElementById("qrUrl"); if(u) u.textContent = url;
  const m = document.getElementById("qrModal"); if(m){ m.hidden = false; }
}
function closeQR(){
  const m = document.getElementById("qrModal"); if(m){ m.hidden = true; }
}
document.getElementById("btnShare")?.addEventListener("click", openQR);
document.getElementById("qrClose")?.addEventListener("click", closeQR);
document.getElementById("qrModal")?.addEventListener("click", e => { if(e.target.id === "qrModal") closeQR(); });
document.addEventListener("keydown", e => {
  if(e.key === "Escape"){
    const m = document.getElementById("qrModal");
    if(m && !m.hidden) closeQR();
  }
});
document.getElementById("qrCopy")?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(shareUrl()); flash("Link copied to clipboard."); }
  catch(err){ flash("Copy failed — long-press the URL to select."); }
});
document.getElementById("qrShare")?.addEventListener("click", async () => {
  const url = shareUrl();
  const title = (state.event || "F&H Scramble") + " — Haxtun Bulldogs";
  if(navigator.share){
    try { await navigator.share({title, url}); } catch(err){}
  } else {
    try { await navigator.clipboard.writeText(url); flash("Link copied — paste to share."); }
    catch(err){ flash("Share not supported in this browser."); }
  }
});

loadState();
