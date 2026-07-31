/* ============================================================
   AI MATURITY ASSESSMENT — Fulcrum AI Labs
   Fully client-side (§5.9): no backend, no PII stored or sent.
   All content lives in the data objects below — editable
   without touching the engine (§5.6).
   ============================================================ */

const DIMENSIONS = [
  {key:"strategy",  name:"Strategy & Leadership"},
  {key:"data",      name:"Data Readiness"},
  {key:"tech",      name:"Technology & Platforms"},
  {key:"talent",    name:"Talent & Skills"},
  {key:"governance",name:"Governance & Risk"},
  {key:"process",   name:"Process Integration"},
  {key:"value",     name:"Value Measurement"}
];

const LEVELS = ["Nascent","Emerging","Operational","Leading"];

const QUESTIONS = [
  {type:"select", key:"industry", num:"CONTEXT · 01",
   q:"Which industry are you in?", sub:"This selects the benchmark set we compare you against.",
   options:["Consumer Goods & Retail","Financial Services","Manufacturing & Industrial","Healthcare & Life Sciences","Technology & Software","Education & Services","Other / Cross-industry"]},
  {type:"select", key:"size", num:"CONTEXT · 02",
   q:"How large is your organization?", sub:"Context for your report — size changes what 'good' looks like.",
   options:["Under 500 employees","500 – 2,500 employees","2,500 – 10,000 employees","10,000+ employees"]},
  {type:"scored", key:"strategy", num:"DIMENSION 1 OF 7 · STRATEGY & LEADERSHIP",
   q:"How does leadership treat AI today?", sub:"Be honest — this is diagnostic, not a scorecard.",
   options:["Watching from the sidelines; no stated position","Sponsoring scattered experiments without a roadmap","A funded roadmap tied to specific business goals","AI actively shapes strategy and the operating model"]},
  {type:"scored", key:"data", num:"DIMENSION 2 OF 7 · DATA READINESS",
   q:"How usable is the data behind your key workflows?", sub:"Think about the workflows you'd most want to automate.",
   options:["Fragmented across systems; manual pulls and spreadsheets","Centralized in places, but quality is inconsistent","Governed and reliable for core processes","Trusted, monitored, and already feeding automation"]},
  {type:"scored", key:"tech", num:"DIMENSION 3 OF 7 · TECHNOLOGY & PLATFORMS",
   q:"Where does AI actually run in your stack?", sub:"Licenses on laptops don't count as platform maturity.",
   options:["Individual tools and licenses only","Team-level pilots with no shared platform","An approved platform with real system integrations","Production AI embedded across core systems"]},
  {type:"scored", key:"talent", num:"DIMENSION 4 OF 7 · TALENT & SKILLS",
   q:"Who in the organization can build or run AI-enabled work?", sub:"Skills, not job titles.",
   options:["Nobody formally — a few ad-hoc enthusiasts","A handful of champions, but no program","Trained practitioner groups with defined roles","Broad fluency; hiring and career paths reflect AI"]},
  {type:"scored", key:"governance", num:"DIMENSION 5 OF 7 · GOVERNANCE & RISK",
   q:"How are AI decisions controlled today?", sub:"Who approves, who can override, what gets recorded.",
   options:["No policy — people use what they find","Draft guidelines exist; adoption is uneven","Named authorities, review gates, and an audit trail","Controls are designed in, with continuous assurance"]},
  {type:"scored", key:"process", num:"DIMENSION 6 OF 7 · PROCESS INTEGRATION",
   q:"Has AI changed how work actually flows?", sub:"The difference between assistance and integration.",
   options:["No — work runs the way it always has","It assists individuals; the process itself is unchanged","Specific steps in live workflows have been redesigned","End-to-end workflows run on AI with human gates"]},
  {type:"scored", key:"value", num:"DIMENSION 7 OF 7 · VALUE MEASUREMENT",
   q:"How do you know AI is paying off?", sub:"The question your CFO asks.",
   options:["We don't measure it","Anecdotes and impressive demos","KPIs tracked on selected initiatives","Portfolio-level ROI, baselined and reviewed"]}
];

/* Illustrative, directional industry benchmarks (level 1–4 per dimension).
   [PLACEHOLDER #7 — RJ/Dushan]: validate against chosen published sources
   (e.g., McKinsey State of AI, Cisco AI Readiness Index) before launch. */
const BENCHMARKS = {
  "Consumer Goods & Retail":        {strategy:2.4,data:2.2,tech:2.3,talent:2.0,governance:1.9,process:2.1,value:1.9},
  "Financial Services":             {strategy:2.9,data:2.7,tech:2.8,talent:2.4,governance:2.9,process:2.4,value:2.4},
  "Manufacturing & Industrial":     {strategy:2.3,data:2.1,tech:2.2,talent:1.9,governance:2.0,process:2.2,value:2.0},
  "Healthcare & Life Sciences":     {strategy:2.4,data:2.3,tech:2.2,talent:2.0,governance:2.6,process:1.9,value:1.9},
  "Technology & Software":          {strategy:3.2,data:2.9,tech:3.3,talent:3.0,governance:2.5,process:2.9,value:2.6},
  "Education & Services":           {strategy:2.1,data:1.9,tech:2.0,talent:1.9,governance:1.8,process:1.8,value:1.7},
  "Other / Cross-industry":         {strategy:2.5,data:2.3,tech:2.4,talent:2.2,governance:2.2,process:2.2,value:2.1}
};

/* Stage bands per §5.3, each with a stage-aware next step (board
   amendment: the assessment routes into the scoping funnel). */
const STAGES = [
  {min:1.00,max:1.75,name:"Nascent",
   desc:"AI is present as individual tools and curiosity, not capability. The good news: organizations at this stage that start with one bounded workflow — instead of an enterprise program — routinely leapfrog peers still writing strategy decks.",
   cta:"At Nascent, the highest-leverage move is Discovery: find the one workflow worth proving and build the case before anyone writes code."},
  {min:1.76,max:2.50,name:"Emerging",
   desc:"Experiments exist, champions exist, and so does frustration: pilots that never reach production. The constraint is rarely the technology — it's the absence of a governed path from experiment to owned, operated system.",
   cta:"At Emerging, the highest-leverage move is one bounded workflow shipped to governed production — proof that the path from pilot to owned system exists."},
  {min:2.51,max:3.25,name:"Operational",
   desc:"AI runs in real workflows and leadership funds it. The next frontier is compounding: measuring value at portfolio level, hardening governance, and turning isolated wins into a repeatable delivery capability your teams own.",
   cta:"At Operational, you're ready to compound: portfolio-level intake and governance, plus the next workflows shipping faster on the patterns from the first."},
  {min:3.26,max:4.00,name:"Leading",
   desc:"You're ahead of most of your industry. The risks now are drift and concentration — capability held by too few people, controls lagging autonomy. The play is disciplined scale: reuse with evidence, ownership with training.",
   cta:"At Leading, the play is disciplined scale — capability transfer, continuous assurance, and evidence-led reuse. Worth a working session, not a pitch."}
];

/* Gap copy per dimension (rendered when you trail the industry) */
const GAP_COPY = {
  strategy:"Without a funded, goal-tied roadmap, AI spend stays reactive — and competitors with executive alignment are already choosing which workflows compound first.",
  data:"Automation built on unreliable data fails loudly. Peers with governed data are shipping systems you'd still be cleaning inputs for.",
  tech:"Individual licenses don't compound. Organizations with an approved, integrated platform are converting the same tools into production systems.",
  talent:"A few champions can't carry adoption. Industry peers are running structured enablement — turning licenses into working practice across teams.",
  governance:"Without named authorities and audit trails, every AI initiative eventually hits a security or compliance wall — usually right before production.",
  process:"AI that assists individuals but leaves the process unchanged caps out fast. Competitors redesigning workflow steps are capturing the structural gains.",
  value:"What isn't measured doesn't get funded twice. Peers baselining ROI are winning the internal budget battles for the next wave of AI investment."
};

/* Fulcrum recommendation mapping per dimension (§5.6: dimensions map
   to the three pillars; keep in sync with the What-we-do section). */
const HELP_MAP = {
  strategy:  {pillar:"DISCOVERY", title:"Process discovery & business case", copy:"Structured discovery sessions that find the workflows worth automating and produce business case documents leadership can fund — owners, numbers, and sequence."},
  data:      {pillar:"AGENTIC PODS", title:"Governed delivery on your data reality", copy:"A Pod engagement starts from observed data reality, builds validation and controls into the release, and leaves your team a system they can trust and audit."},
  tech:      {pillar:"AGENTIC PODS", title:"One workflow to governed production", copy:"Instead of a platform program, a Forward Deployed Pod ships one bounded workflow to production on your stack — proving the pattern before you scale it."},
  talent:    {pillar:"EMPLOYEE AI ENGINE", title:"Structured practitioner enablement", copy:"101/201 training tracks, team workflow design, and 90-day capability roadmaps that turn tool access into working practice — and make ownership transfer real."},
  governance:{pillar:"AGENTIC PODS", title:"Controls designed in, not bolted on", copy:"Every Pod release ships with named human authority, access boundaries, audit trails, and a runbook — the governance model your security team will actually approve."},
  process:   {pillar:"DISCOVERY", title:"Observed-state process discovery", copy:"We map the workflow as operators actually run it — exceptions included — so redesign targets the real process, not the documented one."},
  value:     {pillar:"DISCOVERY", title:"Baselined business cases", copy:"Every Fulcrum engagement starts with a measurable baseline and exit condition, so the ROI conversation is settled by evidence, not anecdote."}
};

/* ---------------- state & engine ---------------- */
const answers = {};       // key -> option index (0-based)
let step = 0;
let started = false;

const qCard = document.getElementById('qCard');
const btnNext = document.getElementById('btnNext');
const btnBack = document.getElementById('btnBack');
const progBar = document.getElementById('progBar');
const stepLabel = document.getElementById('stepLabel');
const stepPct = document.getElementById('stepPct');

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function renderStep(){
  const Q = QUESTIONS[step];
  const total = QUESTIONS.length;
  stepLabel.textContent = `AI MATURITY DIAGNOSTIC · QUESTION ${step+1} OF ${total}`;
  const pct = Math.round((step/total)*100);
  progBar.style.width = pct + '%';
  stepPct.textContent = pct + '%';
  btnBack.style.visibility = step===0 ? 'hidden' : 'visible';
  btnNext.disabled = answers[Q.key]===undefined;
  btnNext.textContent = step===total-1 ? 'See my results →' : 'Continue →';

  let html = `<span class="qnum">${Q.num}</span><h3>${Q.q}</h3><p class="qsub">${Q.sub}</p>`;
  html += `<div role="radiogroup" aria-label="${escapeHtml(Q.q)}">`;
  Q.options.forEach((opt,i)=>{
    const sel = answers[Q.key]===i ? ' sel' : '';
    const lvl = Q.type==='scored' ? `<span class="lvl">LEVEL ${i+1} · ${LEVELS[i].toUpperCase()}</span>` : '';
    html += `<button type="button" role="radio" class="opt${sel}" data-i="${i}" aria-checked="${answers[Q.key]===i}">${lvl}${opt}</button>`;
  });
  html += `</div>`;
  qCard.innerHTML = html;
  qCard.querySelectorAll('.opt').forEach(b=>{
    b.addEventListener('click',()=>{
      if(!started){ started = true; if(window.fulcrumTrack) window.fulcrumTrack('assessment_start',{}); }
      answers[Q.key] = parseInt(b.dataset.i,10);
      qCard.querySelectorAll('.opt').forEach(x=>{x.classList.remove('sel');x.setAttribute('aria-checked','false');});
      b.classList.add('sel'); b.setAttribute('aria-checked','true');
      btnNext.disabled = false;
    });
  });
}

btnNext.addEventListener('click',()=>{
  if(step < QUESTIONS.length-1){ step++; renderStep(); }
  else { showResults(); }
});
btnBack.addEventListener('click',()=>{ if(step>0){ step--; renderStep(); } });

/* ---------------- results ---------------- */
let R = null; // computed results cache for report

function computeResults(){
  const industry = QUESTIONS[0].options[answers.industry];
  const size = QUESTIONS[1].options[answers.size];
  const bench = BENCHMARKS[industry] || BENCHMARKS["Other / Cross-industry"];
  const dims = DIMENSIONS.map(d=>{
    const you = answers[d.key]+1;
    const ind = bench[d.key];
    return {key:d.key, name:d.name, you, ind, delta: +(ind-you).toFixed(1)};
  });
  const overall = +(dims.reduce((s,d)=>s+d.you,0)/dims.length).toFixed(2);
  const stage = STAGES.find(s=>overall>=s.min && overall<=s.max) || STAGES[0];
  const gaps = dims.filter(d=>d.you < d.ind).sort((a,b)=>b.delta-a.delta).slice(0,3);
  const focus = gaps.length ? gaps : [...dims].sort((a,b)=>a.you-b.you).slice(0,3);
  return {industry,size,dims,overall,stage,gaps,focus};
}

function showResults(){
  progBar.style.width='100%'; stepPct.textContent='100%';
  stepLabel.textContent='AI MATURITY DIAGNOSTIC · RESULTS';
  R = computeResults();
  if(window.fulcrumTrack) window.fulcrumTrack('assessment_complete',{stage:R.stage.name,industry:R.industry});

  document.getElementById('quizBody').style.display='none';
  document.getElementById('resultsBody').style.display='block';

  // stage
  document.getElementById('scoreNum').textContent = R.overall.toFixed(1);
  document.getElementById('stageName').textContent = R.stage.name;
  document.getElementById('stageDesc').textContent = R.stage.desc;
  const arc = document.getElementById('gaugeArc');
  const C = 2*Math.PI*48;
  arc.style.transition='stroke-dashoffset .9s ease';
  requestAnimationFrame(()=>{ arc.setAttribute('stroke-dashoffset', String(C*(1 - R.overall/4))); });

  document.getElementById('matrixSub').textContent =
    `Seven capability dimensions, four maturity levels. Your position vs. what's typical in ${R.industry}.`;

  // matrix
  const mb = document.getElementById('matrixBody');
  mb.innerHTML = R.dims.map(d=>{
    const indLevel = Math.round(d.ind);
    const cls = d.you < d.ind ? 'gap' : (d.you > d.ind ? 'ahead' : '');
    let cells='';
    for(let L=1;L<=4;L++){
      let m='';
      if(L===d.you && L===indLevel) m='<span class="m-both" title="You and industry"></span>';
      else if(L===d.you) m='<span class="m-you" title="Your level"></span>';
      else if(L===indLevel) m='<span class="m-ind" title="Industry typical"></span>';
      cells += `<td>${m}</td>`;
    }
    return `<tr class="${cls}"><td class="dim">${d.name}</td>${cells}</tr>`;
  }).join('');

  // bars
  document.getElementById('barsWrap').innerHTML = R.dims.map(d=>`
    <div class="brow">
      <span class="blabel">${d.name}</span>
      <div class="btrack">
        <div class="bfill" style="width:${d.you/4*100}%"></div>
        <div class="bmark" style="left:calc(${d.ind/4*100}% - 1px)" title="Industry typical ${d.ind.toFixed(1)}"></div>
        <span class="bval">${d.you.toFixed(1)} vs ${d.ind.toFixed(1)}</span>
      </div>
    </div>`).join('');

  // gaps
  const gapsWrap = document.getElementById('gapsWrap');
  if(R.gaps.length===0){
    gapsWrap.innerHTML = `<div class="gap-card help-card"><span class="gk">NO INDUSTRY GAPS</span><b>You meet or exceed industry-typical maturity on every dimension.</b><p>The focus shifts from catching up to compounding — the recommendations below target your three lowest absolute dimensions.</p></div>`;
  } else {
    gapsWrap.innerHTML = R.gaps.map(d=>`
      <div class="gap-card">
        <span class="gk">GAP · ${d.delta.toFixed(1)} LEVELS BEHIND</span>
        <b>${d.name} — you're at L${d.you}, ${R.industry} typically runs at ${d.ind.toFixed(1)}</b>
        <p>${GAP_COPY[d.key]}</p>
      </div>`).join('');
  }

  // help
  document.getElementById('helpWrap').innerHTML = R.focus.map(d=>{
    const h = HELP_MAP[d.key];
    return `<div class="gap-card help-card">
      <span class="gk">FULCRUM · ${h.pillar}</span>
      <b>${h.title}</b>
      <p>${h.copy}</p>
    </div>`;
  }).join('');

  // stage-aware CTA (board amendment: the low-commitment funnel
  // routes into the high-intent funnel with context)
  document.getElementById('resCtaCopy').textContent = R.stage.cta;
  const subj = encodeURIComponent(`AI Maturity Assessment follow-up — ${R.stage.name} stage (${R.industry})`);
  document.getElementById('mailJeff').href = `mailto:jeff.czischke@fulcrumlabsinc.com?subject=${subj}`;

  document.getElementById('assessShell').scrollIntoView({behavior:'smooth',block:'start'});
}

document.getElementById('btnRestart').addEventListener('click',()=>{
  Object.keys(answers).forEach(k=>delete answers[k]);
  step=0; R=null;
  document.getElementById('resultsBody').style.display='none';
  document.getElementById('quizBody').style.display='block';
  renderStep();
});

/* ---------------- report download (§5.7 — client-side HTML) ---------------- */
document.getElementById('btnDownload').addEventListener('click',()=>{
  if(!R) return;
  if(window.fulcrumTrack) window.fulcrumTrack('report_download',{stage:R.stage.name,industry:R.industry});
  const name = escapeHtml(document.getElementById('pName').value.trim());
  const company = escapeHtml(document.getElementById('pCompany').value.trim());
  const dt = new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  const who = [name, company].filter(Boolean).join(' · ');

  const rows = R.dims.map(d=>{
    const state = d.you < d.ind ? '<span style="color:#B98A2E;font-weight:600">Gap</span>' : (d.you > d.ind ? '<span style="color:#175E4C;font-weight:600">Ahead</span>' : 'At par');
    return `<tr>
      <td style="padding:10px 12px;border-bottom:1px solid #E1E7E4;font-weight:600;color:#0B1E33">${d.name}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #E1E7E4;text-align:center">L${d.you} · ${LEVELS[d.you-1]}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #E1E7E4;text-align:center">${d.ind.toFixed(1)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #E1E7E4;text-align:center">${state}</td>
    </tr>`;
  }).join('');

  const gapsHtml = (R.gaps.length ? R.gaps : R.focus).map(d=>`
    <div style="border:1px solid #E1E7E4;border-left:4px solid #D8A94E;border-radius:8px;padding:14px 16px;margin-bottom:10px">
      <div style="font-size:11px;letter-spacing:.08em;color:#B98A2E;font-weight:700">${d.you<d.ind?`GAP · ${(d.ind-d.you).toFixed(1)} LEVELS BEHIND INDUSTRY`:'DEVELOPMENT PRIORITY'}</div>
      <div style="font-weight:700;color:#0B1E33;margin:4px 0">${d.name}</div>
      <div style="color:#5C6B77;font-size:13px">${GAP_COPY[d.key]}</div>
    </div>`).join('');

  const helpHtml = R.focus.map(d=>{
    const h = HELP_MAP[d.key];
    return `<div style="border:1px solid #E1E7E4;border-left:4px solid #2BB39A;border-radius:8px;padding:14px 16px;margin-bottom:10px">
      <div style="font-size:11px;letter-spacing:.08em;color:#175E4C;font-weight:700">FULCRUM · ${h.pillar}</div>
      <div style="font-weight:700;color:#0B1E33;margin:4px 0">${h.title}</div>
      <div style="color:#5C6B77;font-size:13px">${h.copy}</div>
    </div>`;}).join('');

  const report = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<title>AI Maturity Report — Fulcrum AI Labs</title>
<style>@media print{.noprint{display:none}} body{margin:0;background:#F6F8F6}</style></head>
<body style="font-family:Georgia,'Times New Roman',serif;color:#16222E">
<div style="max-width:760px;margin:0 auto;background:#fff;padding:0 0 40px">
  <div style="background:#0B1E33;color:#fff;padding:36px 44px">
    <div style="font-family:Courier,monospace;font-size:11px;letter-spacing:.14em;color:#2BB39A">FULCRUM AI LABS · AI MATURITY REPORT</div>
    <div style="font-size:30px;font-weight:700;margin:10px 0 4px">AI Maturity Assessment</div>
    <div style="font-family:Arial,sans-serif;font-size:13px;color:#AFC0CF">${who ? who + ' · ' : ''}${R.industry} · ${R.size} · ${dt}</div>
  </div>
  <div style="padding:32px 44px;font-family:Arial,Helvetica,sans-serif">
    <div style="display:flex;gap:20px;align-items:center;background:#F6F8F6;border:1px solid #E1E7E4;border-radius:10px;padding:20px 24px;margin-bottom:26px">
      <div style="min-width:92px;text-align:center">
        <div style="font-family:Georgia,serif;font-size:38px;font-weight:700;color:#175E4C;line-height:1">${R.overall.toFixed(1)}</div>
        <div style="font-size:11px;color:#5C6B77">of 4.0</div>
      </div>
      <div>
        <div style="font-size:12px;letter-spacing:.1em;color:#175E4C;font-weight:700">OVERALL STAGE</div>
        <div style="font-family:Georgia,serif;font-size:24px;font-weight:700;color:#0B1E33">${R.stage.name}</div>
        <div style="font-size:13px;color:#5C6B77;margin-top:4px">${R.stage.desc}</div>
      </div>
    </div>

    <h2 style="font-family:Georgia,serif;color:#0B1E33;font-size:20px;margin:0 0 10px">Maturity matrix — you vs. industry typical</h2>
    <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:26px">
      <thead><tr style="background:#0B1E33;color:#fff">
        <th style="padding:10px 12px;text-align:left;font-size:11px;letter-spacing:.06em">DIMENSION</th>
        <th style="padding:10px 12px;font-size:11px;letter-spacing:.06em">YOUR LEVEL</th>
        <th style="padding:10px 12px;font-size:11px;letter-spacing:.06em">INDUSTRY TYPICAL</th>
        <th style="padding:10px 12px;font-size:11px;letter-spacing:.06em">POSITION</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>

    <h2 style="font-family:Georgia,serif;color:#0B1E33;font-size:20px;margin:0 0 10px">What you're missing today</h2>
    ${gapsHtml}

    <h2 style="font-family:Georgia,serif;color:#0B1E33;font-size:20px;margin:20px 0 10px">How Fulcrum can help you get there</h2>
    ${helpHtml}

    <div style="background:#0B1E33;border-radius:10px;padding:24px 28px;margin-top:28px;color:#fff">
      <div style="font-size:11px;letter-spacing:.12em;color:#2BB39A;font-weight:700">NEXT STEP</div>
      <div style="font-family:Georgia,serif;font-size:20px;font-weight:700;margin:6px 0">Ready to go deeper?</div>
      <div style="font-size:13.5px;color:#B9C8D6;line-height:1.6">${R.stage.cta}<br><br>
      A 30-minute conversation turns this report into a concrete first workflow, an owner, and a scoped path to production.<br><br>
      <b style="color:#fff">Contact Jeff Czischke</b> — Co-Founder &amp; Client Strategy, Fulcrum AI Labs<br>
      <a href="mailto:jeff.czischke@fulcrumlabsinc.com" style="color:#2BB39A;font-weight:700">jeff.czischke@fulcrumlabsinc.com</a></div>
    </div>

    <p style="font-size:11px;color:#8CA096;margin-top:24px;line-height:1.7">Benchmarks are directional, drawn from published industry research, and refined during a Fulcrum discovery engagement. This assessment is a conversation-starting diagnostic, not an audit. Generated in your browser — no answers were stored or transmitted.<br>© 2026 Fulcrum AI Labs Inc. · Los Angeles, CA</p>
    <p class="noprint" style="font-size:12px;color:#5C6B77">Tip: use your browser's Print → Save as PDF to create a PDF copy.</p>
  </div>
</div>
</body></html>`;

  const blob = new Blob([report], {type:'text/html'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Fulcrum-AI-Maturity-Report${company?'-'+company.replace(/[^a-z0-9]+/gi,'-'):''}.html`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 4000);
});

renderStep();
