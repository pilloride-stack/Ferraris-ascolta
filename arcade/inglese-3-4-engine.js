(() => {
  const cfg = window.ARCADE_CONFIG;
  if (!cfg) return;
  const css = document.createElement("style");
  css.textContent = `:root{color-scheme:dark;--navy:#063063;--blue:#0b478c;--yellow:#ffd21c;--white:#f7fbff;--muted:#bad0e9}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% -18%,#19599a 0,#0a3971 40%,#041b36 100%);color:var(--white);font:16px/1.5 Lexend,system-ui,sans-serif;min-height:100vh}button{font:inherit}.shell{max-width:980px;margin:auto;padding:20px 20px 30px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0 20px}.brand{font:22px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:2px;color:#fff;text-decoration:none}.brand b{color:var(--yellow)}.grade{border:1px solid rgba(255,210,28,.65);border-radius:24px;padding:6px 13px;color:var(--yellow);font-size:13px;font-weight:700;letter-spacing:.08em}.hero{padding:42px 38px 35px;border:1px solid rgba(255,210,28,.56);border-radius:28px;background:linear-gradient(135deg,rgba(13,79,146,.92),rgba(4,36,73,.92));box-shadow:0 12px 35px #00132655}.eyebrow{color:var(--yellow);font-size:12px;font-weight:800;letter-spacing:.17em}.hero h1,.question-card h1,.result-card h1{font:clamp(38px,7vw,68px)/.98 'Bebas Neue',Impact,sans-serif;letter-spacing:1.6px;margin:12px 0}.hero p{font-size:18px;color:#e3effb;max-width:700px;margin:16px 0 22px}.topics{display:flex;gap:8px;flex-wrap:wrap}.topics span{border:1px solid #ffffff3b;background:#ffffff12;border-radius:20px;padding:6px 11px;font-size:13px}.section{padding:30px 0 10px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:15px;margin-bottom:14px}.section-head h2{font:32px/1 'Bebas Neue',Impact,sans-serif;letter-spacing:1px;margin:7px 0 0}.count{color:var(--muted);font-size:13px}.modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.mode{display:flex;align-items:center;text-align:left;gap:14px;padding:16px;border:1px solid rgba(255,210,28,.65);border-radius:18px;background:linear-gradient(120deg,#0b478c,#063063);color:white;cursor:pointer;min-height:88px;transition:transform .15s,box-shadow .15s}.mode:hover{transform:translateY(-2px);box-shadow:0 8px 22px #00172c99}.mode:focus-visible,.answer:focus-visible,.next:focus-visible,.secondary:focus-visible,.back:focus-visible{outline:3px solid var(--yellow);outline-offset:3px}.mode-icon{display:grid;place-items:center;flex:none;width:48px;height:48px;border-radius:50%;border:2px solid var(--yellow);background:#04284e;color:var(--yellow);font-size:24px}.mode-copy{display:grid;gap:3px;flex:1}.mode-copy b{font-size:16px}.mode-copy small{color:#d1e2f5;font-size:13px}.play{color:var(--yellow);font:18px 'Bebas Neue',Impact,sans-serif;letter-spacing:1px}.back{border:0;background:none;color:var(--yellow);font-weight:800;cursor:pointer;padding:9px 0}.progress-meta{display:flex;justify-content:space-between;align-items:center;color:#e5eff9;font-size:14px;margin:20px 0 8px}.timer{display:inline-block;margin-left:12px;color:var(--yellow);font-size:16px}.progress{height:8px;background:#ffffff28;border-radius:9px;overflow:hidden}.progress i{display:block;height:100%;background:var(--yellow);border-radius:9px;transition:width .2s}.question-card{margin:26px auto 16px;padding:clamp(22px,5vw,40px);max-width:850px;border-radius:24px;background:#f7fbff;color:#092c51;box-shadow:0 14px 40px #00172c99}.question-card .eyebrow{color:var(--blue)}.question-card h1{font-size:clamp(30px,5vw,47px);line-height:1.07;letter-spacing:.4px;margin:18px 0 25px}.answers{display:grid;gap:10px}.answer{display:flex;align-items:center;gap:12px;text-align:left;width:100%;border:2px solid #d6e1eb;border-radius:14px;padding:12px 14px;background:white;color:#0a2e53;min-height:56px;cursor:pointer;transition:background .12s,border .12s}.answer:hover:not(:disabled){border-color:var(--blue);background:#eff6fc}.answer span{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;background:#e8f0f8;color:var(--blue);font-weight:800}.answer.correct{border-color:#16834a;background:#e8f7ee}.answer.correct span{background:#16834a;color:white}.answer.wrong{border-color:#bb3b38;background:#fff0ee}.answer.wrong span{background:#bb3b38;color:white}.answer:disabled{cursor:default}.feedback{margin:15px 0 0;min-height:0;border-radius:12px}.feedback:not(:empty){padding:13px 15px}.feedback.good{background:#e8f7ee;color:#145b36}.feedback.bad{background:#fff0ee;color:#7a2825}.feedback b{margin-right:5px}.next,.secondary{border:0;border-radius:30px;padding:12px 20px;font-weight:900;letter-spacing:.05em;cursor:pointer}.next{background:var(--yellow);color:#082d53}.secondary{background:#e7eef6;color:#0b478c}.question-card .next{margin-top:16px}.scoreline{display:flex;justify-content:center;gap:30px;color:var(--muted);font-size:12px;letter-spacing:.08em}.scoreline b{color:var(--yellow);font-size:15px;margin-left:5px}.result-card{max-width:700px;margin:42px auto;padding:38px;border:1px solid rgba(255,210,28,.65);border-radius:26px;background:linear-gradient(140deg,#0c4d91,#052c57);text-align:center}.trophy{font-size:54px;color:var(--yellow);line-height:1}.result-card h1{font-size:clamp(38px,7vw,58px)}.result-card p{color:#e0edf9}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:30px 0}.stats div{padding:15px 8px;border-radius:15px;background:#ffffff12}.stats b,.stats small{display:block}.stats b{font:34px 'Bebas Neue',Impact,sans-serif;color:var(--yellow)}.stats small{font-size:11px;letter-spacing:.1em;color:#d2e3f5}.result-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:10px}footer{padding:28px 4px 4px;text-align:center;color:#9eb9d5;font-size:12px}footer span{color:var(--yellow);padding:0 5px}@media(max-width:620px){.shell{padding:12px 14px 22px}.hero{padding:30px 22px 24px}.hero p{font-size:16px}.modes{grid-template-columns:1fr}.section-head{align-items:flex-start;flex-direction:column}.question-card{margin-top:18px}.scoreline{gap:15px;font-size:11px}.result-card{padding:30px 18px}.topics span{font-size:12px}}`;
  document.head.append(css);
  const $ = (s, root = document) => root.querySelector(s);
  const root = $("#app");
  const modes = [
    { id: "all", icon: "✦", name: "Missione completa", text: "Un percorso misto su tutti gli argomenti." },
    { id: "vocab", icon: "⌁", name: "Word Attack", text: "Lessico, definizioni e collocazioni." },
    { id: "grammar", icon: "⌘", name: cfg.focusModeName || "Grammar Lab", text: cfg.focusModeText || "Strutture, trasformazioni e uso della lingua." },
    { id: "culture", icon: "▣", name: cfg.cultureMode || "Culture Quest", text: "Storia, letteratura e contenuti d’indirizzo." },
    { id: "boss", icon: "★", name: "Boss Challenge", text: "Dieci domande miste con conto alla rovescia." }
  ];
  let state = null;

  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function shuffle(arr) { return [...arr].sort(() => Math.random() - .5); }
  function renderHome() {
    root.innerHTML = `<main class="shell"><header class="top"><a class="brand" href="/arcade/">FERRARIS <b>ARCADE</b></a><span class="grade">${esc(cfg.grade)}</span></header>
      <section class="hero"><div class="eyebrow">ENGLISH · ${esc(cfg.track)}</div><h1>${esc(cfg.title)}</h1><p>${esc(cfg.subtitle)}</p>
      <div class="topics">${cfg.topics.map(t=>`<span>${esc(t)}</span>`).join("")}</div></section>
      <section class="section"><div class="section-head"><div><div class="eyebrow">SCEGLI LA MODALITÀ</div><h2>Entra in gioco</h2></div><span class="count">${cfg.questions.length} carte di sfida</span></div>
      <div class="modes">${modes.map(m=>`<button class="mode" data-mode="${m.id}"><span class="mode-icon">${m.icon}</span><span class="mode-copy"><b>${esc(m.name)}</b><small>${esc(m.text)}</small></span><span class="play">GIOCA</span></button>`).join("")}</div></section>
      <footer>Centro Studi Galileo Ferraris <span>·</span> Learn it. Play it. Own it.</footer></main>`;
    root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>start(b.dataset.mode)));
  }
  function start(mode) {
    const filterType = mode === "grammar" ? (cfg.focusModeType || "grammar") : mode;
    let pool = cfg.questions.filter(q => mode === "all" || mode === "boss" || q.type === filterType);
    if (pool.length < 5) pool = cfg.questions;
    const round = shuffle(pool).slice(0, Math.min(10, pool.length));
    state = { mode, round, at: 0, score: 0, hits: 0, locked: false, seconds: mode === "boss" ? 60 : null };
    renderQuestion();
    if (mode === "boss") state.timer = setInterval(() => { state.seconds--; const t=$("#timer"); if(t) t.textContent=`00:${String(Math.max(0,state.seconds)).padStart(2,"0")}`; if(state.seconds<=0) finish(); },1000);
  }
  function renderQuestion() {
    if (!state || state.at >= state.round.length) return finish();
    const q=state.round[state.at], pct=Math.round(state.at/state.round.length*100);
    root.innerHTML=`<main class="shell game"><header class="top"><button class="back" id="quit">← MENU</button><span class="grade">${esc(cfg.grade)}</span></header>
      <div class="progress-meta"><span>${esc(q.topic)}</span><span>${state.at+1} / ${state.round.length}${state.seconds!==null?` <b class="timer" id="timer">00:${String(state.seconds).padStart(2,"0")}</b>`:""}</span></div><div class="progress"><i style="width:${pct}%"></i></div>
      <section class="question-card"><div class="eyebrow">${esc(cfg.track)} · ${state.mode === "boss" ? "BOSS CHALLENGE" : esc(modes.find(m=>m.id===state.mode)?.name || "MISSIONE")}</div><h1>${esc(q.prompt)}</h1>
      <div class="answers">${q.options.map((a,i)=>`<button class="answer" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${esc(a)}</button>`).join("")}</div>
      <div class="feedback" id="feedback" aria-live="polite"></div><button id="next" class="next" hidden>CONTINUA</button></section>
      <div class="scoreline"><span>PUNTI <b>${state.score}</b></span><span>RISPOSTE GIUSTE <b>${state.hits}</b></span></div><footer>Centro Studi Galileo Ferraris <span>·</span> Learn it. Play it. Own it.</footer></main>`;
    $("#quit").addEventListener("click",()=>{clearInterval(state?.timer);renderHome();});
    root.querySelectorAll("[data-answer]").forEach(b=>b.addEventListener("click",()=>answer(Number(b.dataset.answer))));
    $("#next").addEventListener("click",()=>{state.at++;renderQuestion();});
  }
  function answer(choice) {
    if (state.locked) return;
    state.locked=true;
    const q=state.round[state.at], correct=choice===q.answer;
    root.querySelectorAll("[data-answer]").forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});
    if(correct){state.score+=100;state.hits++;}
    const f=$("#feedback");f.className=`feedback ${correct?"good":"bad"}`;f.innerHTML=`<b>${correct?"ESATTO!":"NON PROPRIO."}</b> ${esc(q.explanation)}`;
    $("#next").hidden=false;
    const score=$(".scoreline span:nth-child(1) b"); if(score) score.textContent=state.score;
    const hits=$(".scoreline span:nth-child(2) b"); if(hits) hits.textContent=state.hits;
  }
  function finish() {
    if (!state) return;
    clearInterval(state.timer);
    const total=state.round.length, percent=Math.round(state.hits/total*100), badge=percent>=80?"MISSIONE COMPLETATA":percent>=50?"BUON LAVORO":"RIPROVA E MIGLIORA";
    root.innerHTML=`<main class="shell result"><header class="top"><span class="brand">FERRARIS <b>ARCADE</b></span><span class="grade">${esc(cfg.grade)}</span></header><section class="result-card"><div class="trophy">${percent>=80?"★":"✦"}</div><div class="eyebrow">${esc(cfg.track)}</div><h1>${badge}</h1><p>Hai completato la sfida <b>${esc(modes.find(m=>m.id===state.mode)?.name || "")}</b>.</p><div class="stats"><div><b>${state.score}</b><small>PUNTI</small></div><div><b>${state.hits}/${total}</b><small>RISPOSTE GIUSTE</small></div><div><b>${percent}%</b><small>PRECISIONE</small></div></div><div class="result-actions"><button class="next" id="again">RIGIOCA</button><button class="secondary" id="home">TORNA AL MENU</button></div></section><footer>Centro Studi Galileo Ferraris <span>·</span> Learn it. Play it. Own it.</footer></main>`;
    $("#again").addEventListener("click",()=>start(state.mode));$("#home").addEventListener("click",renderHome);
  }
  renderHome();
})();
