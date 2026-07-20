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
  auction:[]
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
  ["Kendra Biesemier","Kaytlyn Fetzer","Audree Edwards","Jess Beck"],
  ["Lindsey Goddard","Krystal Koberstien","Kinsley Koberstien","Stephany Firme"],
  ["Owen Knode","Joey Gerk"],
  ["Ryland Wolff","Cash Workman","Madden Larson","Bodhi"],
  ["Gus Harms","Adam Temple","Kevin Beck"],
  ["John Chapdelaine","Ken Pierce","Kyle Pierce","Lance Chapdelain"],
  ["Beau Starkebaum","Abe","Clinton Starkebaum","Morgan"],
  ["Dustin Mayhugh","Josh","Kirk","Sean"],
  ["Mike Davis","Dillan Buccelli","Tyler Mavis","Eli Molde"],
  []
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
const order = () => state.starts[teeRound];
const money = n => "$"+n.toLocaleString("en-US");

/* ---------- switches ---------- */
function renderSwitches(){
  [["teeRounds",teeRound],["cardRounds",cardRound]].forEach(([id,active])=>{
    document.getElementById(id).innerHTML = ROUND_TEE.map((tee,r)=>
      `<button data-r="${r}" data-sw="${id}" aria-pressed="${active===r}">Round ${r+1} · ${tee}</button>`).join("");
  });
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
      const rs = roster(t);
      const missing = SQUAD - rs.length;
      const owed = rs.filter(pl=>!pl.paid).length;
      const cartsNeeded = t.carts.filter(c=>!c).length;
      const plist = t.players.map((pl,pi)=>{
        const filled = !!pl.n.trim();
        const nameLabel = filled ? pl.n : `Player ${pi+1}`;
        return `<div class="tmc-row${filled?"":" blank"}">
          <input type="checkbox" class="pflag" data-f="paid" data-t="${ti}" data-p="${pi}" ${pl.paid?"checked":""} aria-label="${esc(nameLabel)} paid">
          <input class="tmc-pname pname${pl.paid?" ispaid":""}" data-t="${ti}" data-p="${pi}" value="${esc(pl.n)}" placeholder="Player ${pi+1} &mdash; TBD" aria-label="${esc(nameLabel)} name">
          ${pl.red?'<b class="tmc-red" title="Red tees">R</b>':''}
          <span class="mullset">
            ${[0,1].map(mi=>`<label class="mull${(pl.mull&&pl.mull[mi])?" on":""}" title="${mi===0?"Round 1":"Round 2"} mulligan &mdash; $${MULL_FEE}"><input type="checkbox" class="mullflag" data-t="${ti}" data-p="${pi}" data-m="${mi}" ${(pl.mull&&pl.mull[mi])?"checked":""} aria-label="${esc(nameLabel)} round ${mi+1} mulligan"><span>${mi===0?"R1":"R2"}</span></label>`).join("")}
          </span>
        </div>`;
      }).join("");
      cards.push(`<div class="tmc${picked===pos?" picked":""}" draggable="true" data-i="${pos}" tabindex="0" role="button" aria-label="${label(t)} on hole ${sLab}. Activate to pick up, then activate another card to swap.">
        <div class="tmc-head">
          <span class="tmc-no">${label(t)}</span>
          <span class="tmc-flags">
            <span class="tmc-chip ${missing?"bad":"good"}">${rs.length}/${SQUAD}</span>
            <span class="tmc-chip ${(rs.length&&owed)||!rs.length?"bad":"good"}">${!rs.length?"no roster":owed?owed+" owe":"paid"}</span>
            <span class="tmc-chip ${cartsNeeded?"bad":"good"}">${cartsNeeded?cartsNeeded+" rental"+(cartsNeeded>1?"s":""):"no rental"}</span>
            <span class="tmc-chip mull">${teamMulls(t)} mull</span>
          </span>
        </div>
        <div class="tmc-pls">${plist}</div>
        <div class="tmc-carts">
          <span class="cartq">Own carts</span>
          <span class="cartpick">
            ${[0,1,2].map(v=>`<button type="button" class="cartset${t.carts.filter(Boolean).length===v?" on":""}" data-t="${ti}" data-v="${v}" aria-pressed="${t.carts.filter(Boolean).length===v}">${v}</button>`).join("")}
          </span>
          <span class="cartneed ${cartsNeeded?"bad":"good"}">${cartsNeeded?cartsNeeded+" to rent":"no rental"}</span>
        </div>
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

/* ---------- scorecard ---------- */
window.renderCard = function renderCard(){
  const tee = ROUND_TEE[cardRound], yds = TEES[tee], red = TEES.Red;
  document.getElementById("cardTeeLine").innerHTML =
    `Round ${cardRound+1}: men play <b class="${teeClass(tee)}">${tee}</b>, ${yardTot(tee)} yds. Ladies play <b class="tee-r">Red</b>, ${yardTot("Red")} yds — both rounds. Scramble means one team score per hole regardless of tee.`;

  const head = `<thead><tr><th class="team">Team</th>${state.par.map((_,i)=>`<th>${i+1}</th>`).join("")}<th>Out</th><th>+/&minus;</th></tr></thead>`;
  const rowY = `<tr class="yardrow"><td class="team">${tee} yds</td>${yds.map(y=>`<td>${y}</td>`).join("")}<td>${yardTot(tee)}</td><td></td></tr>`;
  const rowR = `<tr class="yardrow redrow"><td class="team">Red yds</td>${red.map(y=>`<td>${y}</td>`).join("")}<td>${yardTot("Red")}</td><td></td></tr>`;
  const rowP = `<tr class="parrow"><td class="team">Par</td>${state.par.map((p,i)=>`<td><input class="par" data-h="${i}" inputmode="numeric" value="${p??""}" aria-label="Par hole ${i+1}"></td>`).join("")}<td class="tot">${parTotal()}</td><td></td></tr>`;
  const rows = state.teams.map((t,ti)=>{
    const p = played(t,cardRound), r = rel(t,cardRound);
    return `<tr><td class="team">${label(t)}</td>${t.scores[cardRound].map((s,hi)=>`<td><input class="score" data-t="${ti}" data-h="${hi}" inputmode="numeric" value="${s??""}" aria-label="${label(t)} round ${cardRound+1} hole ${hi+1}"></td>`).join("")}<td class="tot">${p?strokes(t,cardRound):"—"}</td><td class="rel ${relClass(r,p)}">${relText(r,p)}</td></tr>`;
  }).join("");
  document.getElementById("cardTable").innerHTML = head+"<tbody>"+rowY+rowR+rowP+rows+"</tbody>";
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
        <label class="tog red"><input type="checkbox" class="pflag" data-f="red" data-t="${i}" data-p="${pi}" ${p.red?"checked":""}> Red</label>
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
  ct.textContent = c.contest || "To be set";
  ct.className = "pc-contest" + (c.contest ? "" : " blank");
  const pz = q(".pc-prize");
  pz.textContent = c.prize || "To be set";
  pz.className = "pc-prize" + (c.prize ? "" : " blank");
  q(".pc-credit").innerHTML =
    [c.sponsor?esc(c.sponsor):"", c.contact?"Donated by "+esc(c.contact):""].filter(Boolean).join(" &nbsp;&middot;&nbsp; ");
  q(".pc-hole b").textContent = h;
  q(".pc-foot").innerHTML =
    `Par ${state.par[h-1]} &nbsp;&middot;&nbsp; Blue ${TEES.Blue[h-1]} &nbsp;&middot;&nbsp; White ${TEES.White[h-1]} &nbsp;&middot;&nbsp; Red ${TEES.Red[h-1]}`;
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
      <div class="pc-rail">${esc(ev)}${dt?" &middot; "+esc(dt):""} &middot; F&amp;H Golf Course, Fleming CO</div>

      <div class="pc-hole"><span>Hole</span><b>${h}</b></div>

      <div class="pc-block">
        <div class="pc-lab">Contest</div>
        <div class="pc-contest${c.contest?"":" blank"}">${c.contest?esc(c.contest):"To be set"}</div>
      </div>

      <div class="pc-block">
        <div class="pc-lab">Prize</div>
        <div class="pc-prize${c.prize?"":" blank"}">${c.prize?esc(c.prize):"To be set"}</div>
        <div class="pc-credit">${[c.sponsor?esc(c.sponsor):"", c.contact?"Donated by "+esc(c.contact):""].filter(Boolean).join(" &nbsp;&middot;&nbsp; ")}</div>
      </div>

      <div class="pc-lines">
        ${Array.from({length:8},()=>'<div class="pc-line"><i></i></div>').join("")}
      </div>

      <div class="pc-foot">Par ${par} &nbsp;&middot;&nbsp; Blue ${by} &nbsp;&middot;&nbsp; White ${wy} &nbsp;&middot;&nbsp; Red ${ry}</div>

      <div class="pc-tools">
        <div class="pt-field wide">
          <label for="pz${ci}">Prize on this hole</label>
          <select class="cprize" id="pz${ci}" data-c="${ci}">${opts}</select>
        </div>
        <div class="pt-field wide">
          <label for="ct${ci}">Contest</label>
          <input class="ccontest" id="ct${ci}" list="contestOpts" data-c="${ci}" value="${esc(c.contest)}" placeholder="Contest">
        </div>
        <div class="pt-field">
          <label for="hl${ci}">Hole</label>
          <select class="chole" id="hl${ci}" data-c="${ci}">
            ${Array.from({length:HOLES},(_,k)=>`<option value="${k+1}"${h===k+1?" selected":""}>${k+1}</option>`).join("")}
          </select>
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
    const who = t.carts.map((c,k)=>c?null:(k===0?"Pair 1":"Pair 2")).filter(Boolean).join(", ");
    const names = roster(t).map(p=>esc(p.n)).join(", ") || "—";
    return `<tr><td class="team">Team ${num2(i)}</td><td class="left">${names}</td><td class="owe">${n}</td><td class="left">${who}</td></tr>`;
  }).filter(Boolean).join("");
  document.getElementById("cartTable").innerHTML =
    `<thead><tr><th class="team">Team</th><th class="team">Players</th><th>Rentals</th><th class="team">Which pair</th></tr></thead><tbody>${
      rows || '<tr><td colspan="4" class="left" style="color:var(--green);font-weight:700">No rentals needed — every team is bringing their own.</td></tr>'}</tbody>`;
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

window.renderAll = function renderAll(){ renderSwitches(); renderTee(); renderCard(); renderBoard(); renderTeams(); renderFees(); renderPrizes(); renderMaster(); renderCards(); renderSplits(); renderCarts(); renderAuction(); }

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
    const r=+sw.dataset.r;
    if(sw.dataset.sw==="teeRounds"){ teeRound=r; picked=null; renderSwitches(); renderTee(); }
    else { cardRound=r; renderSwitches(); renderCard(); }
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
    renderTee(); renderTeams(); renderFees(); return;
  }
  const cb=e.target.closest(".pflag");
  if(cb){
    state.teams[+cb.dataset.t].players[+cb.dataset.p][cb.dataset.f]=cb.checked;
    renderTee(); renderTeams(); renderFees(); return;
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
    state.teams[+el.dataset.t].scores[cardRound][+el.dataset.h]=(n!==null&&!isNaN(n)&&n>0)?n:null;
    refreshTotals();
  } else if(el.classList.contains("par")){
    const n=parseInt(el.value,10);
    state.par[+el.dataset.h]=isNaN(n)?0:n;
    refreshTotals();
  } else if(el.classList.contains("pname")){
    state.teams[+el.dataset.t].players[+el.dataset.p].n=el.value;
    const fromTee = el.classList.contains("tmc-pname");
    if(!fromTee) renderTee();
    renderBoard(); updateChips(); renderFees();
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
    const n=parseFloat(el.value); state.fee=isNaN(n)?0:n; renderFees();
  } else if(el.id==="evtName"){
    state.event=el.textContent.trim();
    document.querySelectorAll(".pc-rail").forEach(r=>{
      r.innerHTML = esc(state.event||"F&H Scramble")+(state.date&&state.date!=="—"?" &middot; "+esc(state.date):"")+" &middot; F&amp;H Golf Course, Fleming CO";
    });
    renderMaster();
  }
  else if(el.id==="evtDate"){
    state.date=el.textContent.trim();
    document.querySelectorAll(".pc-rail").forEach(r=>{
      r.innerHTML = esc(state.event||"F&H Scramble")+(state.date&&state.date!=="—"?" &middot; "+esc(state.date):"")+" &middot; F&amp;H Golf Course, Fleming CO";
    });
  }
});
function refreshTotals(){
  const rows=document.querySelectorAll("#cardTable tbody tr");
  rows[2].querySelector(".tot").textContent=parTotal();
  state.teams.forEach((t,i)=>{
    const tr=rows[i+HEADROWS]; if(!tr) return;
    const p=played(t,cardRound), r=rel(t,cardRound);
    tr.querySelector(".tot").textContent=p?strokes(t,cardRound):"—";
    const el=tr.querySelector(".rel");
    el.textContent=relText(r,p); el.className="rel "+relClass(r,p);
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
document.getElementById("btnShuffle").addEventListener("click",()=>{
  const o=order();
  for(let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; }
  picked=null; renderTee(); flash("Round "+(teeRound+1)+" starting holes redrawn.");
});
document.getElementById("btnCopyR1").addEventListener("click",()=>{
  state.starts[1]=[...state.starts[0]]; picked=null; renderTee(); flash("Round 2 now matches round 1.");
});
document.getElementById("btnReverse").addEventListener("click",()=>{
  state.starts[1]=[...state.starts[0]].reverse(); picked=null; renderTee(); flash("Round 2 order reversed from round 1.");
});
document.getElementById("btnClear").addEventListener("click",()=>{
  state.teams.forEach(t=>t.scores[cardRound]=Array(HOLES).fill(null));
  renderCard(); renderBoard(); flash("Round "+(cardRound+1)+" scores cleared.");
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
  const off=()=>{ document.body.classList.remove("printcards"); window.removeEventListener("afterprint",off); };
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
      renderAll(); cacheLocal();
      lastSaved = j.updatedAt || new Date().toISOString();
      setStatus("Loaded from Airtable", "ok");
      return;
    }
    setStatus("New tournament — nothing saved yet", "warn");
  } catch(err){
    const local = readLocal();
    if(local && hydrate(local)){
      renderAll();
      setStatus("Offline — using this device's copy", "warn");
    } else {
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
["renderTee","renderCard","renderBoard","renderTeams","renderFees","renderMaster","renderCarts","paintCard","renderSplits","renderAuction"]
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

loadState();
