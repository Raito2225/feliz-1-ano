(() => {
  const $ = s => document.querySelector(s);
  const C = CONFIG;
  const inicio = new Date(C.inicio.ano, C.inicio.mes - 1, C.inicio.dia, 0, 0, 0);
  const aniversario = new Date(C.inicio.ano + 1, C.inicio.mes - 1, C.inicio.dia, 0, 0, 0);
  const pad = n => String(n).padStart(2, "0");
  const fmt = n => n.toLocaleString("pt-BR");

  /* ---------- Textos básicos ---------- */
  $("#n1").textContent = C.nomeDele;
  $("#n2").textContent = C.nomeDela;
  $("#data-inicio").textContent = `${pad(C.inicio.dia)} · ${pad(C.inicio.mes)} · ${C.inicio.ano}`;
  $("#saudacao").textContent = `Para você, ${C.apelido}`;
  $("#assinatura").textContent = C.assinatura;
  document.querySelectorAll(".apelido").forEach(e => e.textContent = C.apelido);

  const params = new URLSearchParams(location.search);
  const previa = params.has("previa");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  /* ---------- Fogos de artifício ---------- */
  const fc = $("#fogos"), fx = fc.getContext("2d");
  let particulas = [], foguetes = [], fogosAte = 0, fogosRodando = false;
  const coresFogos = ["#ff4d7e", "#ffb3c8", "#f6c56f", "#ffffff", "#ff8fab", "#ff3d71", "#ffd1dc"];
  const G = 0.06;
  function tamanhoFogos() {
    fc.width = innerWidth * dpr; fc.height = innerHeight * dpr;
    fx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", tamanhoFogos); tamanhoFogos();
  const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
  function lancar() {
    const alvo = innerHeight * (0.12 + Math.random() * 0.35);
    foguetes.push({ x: innerWidth * (0.12 + Math.random() * 0.76), y: innerHeight,
      vy: -Math.sqrt(2 * G * (innerHeight - alvo)), cor: sorteia(coresFogos) });
  }
  function explodir(x, y, cor) {
    const coracao = Math.random() < 0.45, n = coracao ? 90 : 75;
    const escala = Math.min(innerWidth, 700) / 700;
    for (let i = 0; i < n; i++) {
      let vx, vy;
      if (coracao) {
        const t = (i / n) * Math.PI * 2;
        vx = 16 * Math.pow(Math.sin(t), 3) * 0.3 * escala;
        vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.3 * escala;
      } else {
        const a = Math.random() * Math.PI * 2, v = (1 + Math.random() * 4) * escala;
        vx = Math.cos(a) * v; vy = Math.sin(a) * v;
      }
      particulas.push({ x, y, vx, vy, vida: 1, cor: Math.random() < 0.25 ? sorteia(coresFogos) : cor });
    }
  }
  function loopFogos() {
    fx.globalCompositeOperation = "destination-out";
    fx.fillStyle = "rgba(0,0,0,0.22)";
    fx.fillRect(0, 0, innerWidth, innerHeight);
    fx.globalCompositeOperation = "lighter";
    foguetes = foguetes.filter(f => {
      f.y += f.vy; f.vy += G;
      fx.fillStyle = f.cor; fx.beginPath(); fx.arc(f.x, f.y, 2.5, 0, 7); fx.fill();
      if (f.vy >= 0) { explodir(f.x, f.y, f.cor); return false; }
      return true;
    });
    particulas = particulas.filter(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.vx *= 0.985; p.vy *= 0.985; p.vida -= 0.011;
      fx.globalAlpha = Math.max(p.vida, 0);
      fx.fillStyle = p.cor; fx.beginPath(); fx.arc(p.x, p.y, 2.3, 0, 7); fx.fill();
      fx.globalAlpha = 1;
      return p.vida > 0;
    });
    if (Date.now() < fogosAte && Math.random() < 0.07) lancar();
    if (particulas.length || foguetes.length || Date.now() < fogosAte) requestAnimationFrame(loopFogos);
    else { fogosRodando = false; fx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function fogos(ms = 5000) {
    fogosAte = Date.now() + ms;
    for (let i = 0; i < 4; i++) setTimeout(lancar, i * 220);
    if (!fogosRodando) { fogosRodando = true; requestAnimationFrame(loopFogos); }
  }

  /* ---------- Trava até o dia ---------- */
  const trava = $("#trava");
  const T = C.travarAte;
  const liberaEm = T ? new Date(T.ano, T.mes - 1, T.dia, T.hora || 0, 0, 0) : null;
  const normaliza = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  function abrirTrava(comFogos) {
    trava.classList.add("aberta");
    if (comFogos) fogos(3500);
    setTimeout(() => trava.remove(), 1300);
  }
  function pedirSenhaOuAbrir(comFogos) {
    if (C.senha && localStorage.getItem("senha-ok") !== "1") {
      $("#trava-espera").style.display = "none";
      $("#trava-senha").style.display = "flex";
      $(".balao-fixo").textContent = "Agora sim! Só falta a senha 🔑";
      $("#dica-senha").textContent = C.dicaSenha || "";
      if (comFogos) fogos(2500);
    } else {
      abrirTrava(comFogos);
    }
  }
  $("#senha-btn").onclick = () => {
    const inp = $("#senha-input");
    if (normaliza(inp.value) === normaliza(C.senha)) {
      localStorage.setItem("senha-ok", "1");
      abrirTrava(true);
    } else {
      $("#senha-erro").textContent = "Hmm, não é essa 😅 Tenta de novo!";
      inp.classList.remove("tremer"); void inp.offsetWidth; inp.classList.add("tremer");
    }
  };
  $("#senha-input").addEventListener("keydown", e => { if (e.key === "Enter") $("#senha-btn").click(); });

  if (previa || !liberaEm) {
    trava.remove();
    if (previa) {
      const tag = document.createElement("div");
      tag.className = "tag-previa"; tag.textContent = "👀 modo prévia (só você vê)";
      document.body.appendChild(tag);
    }
  } else {
    $("#trava-data").textContent = `${pad(T.dia)}/${pad(T.mes)}`;
    let travaIntervalo = null, primeira = true;
    const tickTrava = () => {
      const falta = liberaEm - new Date();
      if (falta <= 0) {
        clearInterval(travaIntervalo);
        pedirSenhaOuAbrir(!primeira);
        return true;
      }
      $("#t-dias").textContent = Math.floor(falta / 86400000);
      $("#t-horas").textContent = pad(Math.floor(falta / 3600000) % 24);
      $("#t-min").textContent = pad(Math.floor(falta / 60000) % 60);
      $("#t-seg").textContent = pad(Math.floor(falta / 1000) % 60);
      return false;
    };
    if (!tickTrava()) { primeira = false; travaIntervalo = setInterval(tickTrava, 1000); }
  }

  /* ---------- Modal ---------- */
  const modal = $("#modal");
  function abrirModal(html) { $("#modal-conteudo").innerHTML = html; modal.classList.add("aberto"); }
  function fecharModal() { modal.classList.remove("aberto"); }
  $("#modal-x").onclick = fecharModal;
  modal.addEventListener("click", e => { if (e.target === modal) fecharModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") fecharModal(); });

  /* ---------- Abra quando... ---------- */
  $("#envelopes").innerHTML = C.abraQuando.map((a, i) => `
    <div class="env" data-i="${i}">
      <span class="selo-env">${a.emoji}</span>
      <small>Abra quando</small>
      <b>${a.titulo}</b>
    </div>`).join("");
  document.querySelectorAll(".env").forEach(env => env.onclick = () => {
    const a = C.abraQuando[env.dataset.i];
    env.classList.add("lida");
    abrirModal(`<div class="modal-emoji">${a.emoji}</div><small>Abra quando</small><h3>${a.titulo}</h3>
      <p class="msg">${a.mensagem}</p><p class="assin">${C.nomeDele} ❤</p>`);
  });

  /* ---------- Vales ---------- */
  const CHAVE_VALES = "vales-resgatados";
  if (params.has("zerar")) localStorage.removeItem(CHAVE_VALES);
  let resgatados = previa ? [] : JSON.parse(localStorage.getItem(CHAVE_VALES) || "[]");
  if (C.whatsapp) $("#vales-dica").textContent = "Toque num vale para resgatar. Quando você resgatar, eu recebo o aviso na hora 😉";
  $("#vales").innerHTML = C.vales.map((v, i) => `
    <div class="vale${resgatados.includes(i) ? " resgatado" : ""}" data-i="${i}">
      <span class="ico">${v.emoji}</span>
      <div class="txt"><b>${v.titulo}</b><small>${v.detalhe}</small></div>
      <span class="carimbo">RESGATADO</span>
    </div>`).join("");
  document.querySelectorAll(".vale").forEach(el => el.onclick = () => {
    if (el.classList.contains("resgatado")) return;
    const i = Number(el.dataset.i), v = C.vales[i];
    abrirModal(`<div class="modal-emoji">${v.emoji}</div><small>Vale-presente</small><h3>${v.titulo}</h3>
      <p>${v.detalhe}</p><button class="botao" id="confirma-vale">Resgatar agora 💕</button>`);
    $("#confirma-vale").onclick = () => {
      fecharModal();
      el.classList.add("resgatado");
      resgatados.push(i);
      if (!previa) localStorage.setItem(CHAVE_VALES, JSON.stringify(resgatados));
      chuva(40);
      if (C.whatsapp) {
        const txt = `Oi, amor! Quero resgatar meu vale: ${v.emoji} ${v.titulo} 💕`;
        window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`, "_blank");
      }
    };
  });

  /* ---------- Raspadinha ---------- */
  $("#premio").textContent = C.raspadinha;
  const rc = $("#raspa-canvas"), rx = rc.getContext("2d");
  let raspando = false, raspou = false, ultimo = null, movimentos = 0, raspaPronta = false;
  function prepararRaspa() {
    const r = rc.getBoundingClientRect();
    if (!r.width) return;
    rc.width = r.width * dpr; rc.height = r.height * dpr;
    rx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rx.globalCompositeOperation = "source-over";
    const g = rx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#d9a441"); g.addColorStop(0.5, "#f6d891"); g.addColorStop(1, "#c98f2e");
    rx.fillStyle = g; rx.fillRect(0, 0, r.width, r.height);
    rx.fillStyle = "rgba(255,255,255,.35)"; rx.font = "18px serif";
    for (let y = 22; y < r.height; y += 34) for (let x = (y / 34 % 2) * 20 + 10; x < r.width; x += 40) rx.fillText("♥", x, y);
    rx.fillStyle = "#7a1238"; rx.font = "600 22px Poppins, sans-serif"; rx.textAlign = "center";
    rx.fillText("Raspe aqui ✨", r.width / 2, r.height / 2 + 8);
    raspaPronta = true;
  }
  function pontoRaspa(e) {
    const r = rc.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function raspar(p) {
    rx.globalCompositeOperation = "destination-out";
    rx.lineWidth = 44; rx.lineCap = "round"; rx.lineJoin = "round";
    rx.beginPath();
    rx.moveTo((ultimo || p).x, (ultimo || p).y); rx.lineTo(p.x + 0.1, p.y);
    rx.stroke();
    ultimo = p;
    if (++movimentos % 15 === 0) conferirRaspa();
  }
  function conferirRaspa() {
    if (raspou) return;
    const d = rx.getImageData(0, 0, rc.width, rc.height).data;
    let limpos = 0, total = 0;
    for (let i = 3; i < d.length; i += 4 * 24) { total++; if (d[i] < 50) limpos++; }
    if (limpos / total > 0.5) {
      raspou = true;
      rc.style.opacity = 0;
      setTimeout(() => rc.remove(), 900);
      chuva(70); fogos(2500);
    }
  }
  rc.addEventListener("pointerdown", e => {
    if (!raspaPronta) prepararRaspa();
    raspando = true; ultimo = null; rc.setPointerCapture(e.pointerId); raspar(pontoRaspa(e));
  });
  rc.addEventListener("pointermove", e => { if (raspando) raspar(pontoRaspa(e)); });
  const pararRaspa = () => { raspando = false; ultimo = null; conferirRaspa(); };
  rc.addEventListener("pointerup", pararRaspa);
  rc.addEventListener("pointercancel", pararRaspa);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(prepararRaspa);
  addEventListener("resize", () => { if (!movimentos && !raspou) prepararRaspa(); });

  /* ---------- Pote de mensagens diárias ---------- */
  const vidro = $("#vidro");
  const coresPapel = ["#fff6f0", "#ffd1dc", "#ffb3c8", "#fbe3a6", "#e7d4ff", "#c9f0e0"];
  for (let i = 0; i < 26; i++) {
    const p = document.createElement("div");
    p.className = "papel";
    p.style.background = coresPapel[i % coresPapel.length];
    p.style.left = (6 + Math.random() * 62) + "%";
    p.style.bottom = (4 + Math.floor(i / 5) * 15 + Math.random() * 8) + "px";
    p.style.transform = `rotate(${Math.random() * 70 - 35}deg)`;
    vidro.appendChild(p);
  }
  const meiaNoite = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  function bilheteDeHoje() {
    const hoje = meiaNoite(new Date());
    const n = Math.round((hoje - meiaNoite(aniversario)) / 86400000);
    const idx = ((Math.max(n, 0) % C.pote.length) + C.pote.length) % C.pote.length;
    return { texto: C.pote[idx], hoje };
  }
  function contagemPote() {
    const agora = new Date();
    const amanha = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1);
    const f = amanha - agora;
    $("#pote-volta").innerHTML = `Novo bilhetinho em <b>${pad(Math.floor(f / 3600000))}:${pad(Math.floor(f / 60000) % 60)}:${pad(Math.floor(f / 1000) % 60)}</b> 💕`;
  }
  let poteAberto = false;
  $("#pote").onclick = () => {
    const pote = $("#pote");
    pote.classList.remove("chacoalha"); void pote.offsetWidth; pote.classList.add("chacoalha");
    const voa = document.createElement("div");
    voa.className = "papel-voando";
    pote.appendChild(voa);
    setTimeout(() => voa.remove(), 950);
    const { texto, hoje } = bilheteDeHoje();
    setTimeout(() => {
      const b = $("#bilhete");
      $("#bilhete-data").textContent = "Bilhetinho de " + hoje.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" });
      $("#bilhete-texto").textContent = texto;
      $("#bilhete-assin").textContent = C.nomeDele + " ❤";
      b.classList.remove("visivel"); void b.offsetWidth; b.classList.add("visivel");
      $("#pote-volta").style.display = "block";
      if (!poteAberto) { poteAberto = true; contagemPote(); setInterval(contagemPote, 1000); }
    }, 550);
  };

  /* ---------- Junta a gente (arrastar carrapatinhos) ---------- */
  const arena = $("#arena");
  const tkEle = arena.querySelector(".tk-drag.ele"), tkEla = arena.querySelector(".tk-drag.ela");
  let juntos = false;
  let abracos = Number(localStorage.getItem("abracos") || 0);
  const mostrarAbracos = () => {
    $("#abracos-contagem").innerHTML = abracos ? `Abraços dados até agora: <b>${abracos}</b> 🫂` : "";
  };
  mostrarAbracos();
  function posicionarInicio() {
    const W = arena.clientWidth, H = arena.clientHeight;
    const y = H - 92 - 30;
    tkEle.style.left = Math.round(W * 0.08) + "px"; tkEle.style.top = y + "px";
    tkEla.style.left = Math.round(W * 0.92 - 110) + "px"; tkEla.style.top = y + "px";
  }
  posicionarInicio();
  addEventListener("resize", () => { if (!juntos) posicionarInicio(); });
  function juntar() {
    juntos = true;
    const W = arena.clientWidth, H = arena.clientHeight, y = H - 92 - 30;
    tkEle.style.left = (W / 2 - 98) + "px"; tkEle.style.top = y + "px";
    tkEla.style.left = (W / 2 - 12) + "px"; tkEla.style.top = y + "px";
    arena.classList.add("juntos");
    for (let i = 0; i < 14; i++) {
      setTimeout(() => {
        const c = document.createElement("span");
        c.className = "coracao-pop";
        c.textContent = sorteia(["❤", "💕", "💖", "💗"]);
        c.style.left = (W / 2 + (Math.random() * 60 - 30)) + "px";
        c.style.top = (y + 10) + "px";
        c.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
        arena.appendChild(c);
        setTimeout(() => c.remove(), 1700);
      }, 350 + i * 90);
    }
    abracos++;
    if (!previa) localStorage.setItem("abracos", abracos);
    mostrarAbracos();
    setTimeout(() => { $("#btn-separar").style.display = "inline-block"; }, 1500);
  }
  $("#btn-separar").onclick = () => {
    arena.classList.remove("juntos");
    juntos = false;
    $("#btn-separar").style.display = "none";
    posicionarInicio();
  };
  [tkEle, tkEla].forEach(tk => {
    let dx = 0, dy = 0, ativo = false;
    tk.addEventListener("pointerdown", e => {
      if (juntos) return;
      ativo = true;
      try { tk.setPointerCapture(e.pointerId); } catch (_) {}
      tk.classList.add("arrastando");
      const r = tk.getBoundingClientRect();
      dx = e.clientX - r.left; dy = e.clientY - r.top;
    });
    tk.addEventListener("pointermove", e => {
      if (!ativo) return;
      const a = arena.getBoundingClientRect();
      const x = Math.min(Math.max(e.clientX - a.left - dx, 0), a.width - 110);
      const y = Math.min(Math.max(e.clientY - a.top - dy, 0), a.height - 92);
      tk.style.left = x + "px"; tk.style.top = y + "px";
      const outro = tk === tkEle ? tkEla : tkEle;
      const dist = Math.hypot(x - outro.offsetLeft, y - outro.offsetTop);
      if (dist < 95) { ativo = false; tk.classList.remove("arrastando"); juntar(); }
    });
    const soltar = () => { ativo = false; tk.classList.remove("arrastando"); };
    tk.addEventListener("pointerup", soltar);
    tk.addEventListener("pointercancel", soltar);
  });

  /* ---------- Certificado (desenhado em canvas) ---------- */
  function desenharCarrapato(c, cx, cy, s, ela) {
    c.save(); c.translate(cx, cy); c.scale(s, s);
    c.strokeStyle = ela ? "#8c4a64" : "#5a3a2a"; c.lineWidth = 4; c.lineCap = "round";
    [[-30,-8,-48,-16],[-33,6,-52,8],[-28,20,-44,32],[30,-8,48,-16],[33,6,52,8],[28,20,44,32]].forEach(([a,b,d,e]) => {
      c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke();
    });
    const elip = (x, y, rx, ry, cor) => { c.fillStyle = cor; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };
    if (ela) { elip(0, 0, 34, 31, "#f48fb1"); elip(0, -27, 13, 8, "#e06a95"); }
    else { elip(0, 0, 38, 34, "#a7826b"); elip(0, -30, 14, 9, "#7d5b48"); }
    if (ela) {
      c.fillStyle = "#ff3d71";
      c.beginPath(); c.moveTo(14, -34); c.lineTo(2, -42); c.lineTo(2, -26); c.fill();
      c.beginPath(); c.moveTo(14, -34); c.lineTo(26, -42); c.lineTo(26, -26); c.fill();
      elip(14, -34, 4, 4, "#ff3d71");
    }
    elip(-12, -6, 8, 8, "#fff"); elip(12, -6, 8, 8, "#fff");
    elip(-11, -5, 4.8, 4.8, "#2a0a1c"); elip(13, -5, 4.8, 4.8, "#2a0a1c");
    elip(-9.5, -7, 1.6, 1.6, "#fff"); elip(14.5, -7, 1.6, 1.6, "#fff");
    elip(-22, 8, 6, 3.5, "rgba(255,92,138,.55)"); elip(22, 8, 6, 3.5, "rgba(255,92,138,.55)");
    c.strokeStyle = "#2a0a1c"; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-5, 9); c.quadraticCurveTo(0, 14, 5, 9); c.stroke();
    c.restore();
  }
  let certURL = "";
  async function gerarCertificado() {
    try {
      await Promise.all([
        document.fonts.load('120px "Great Vibes"'),
        document.fonts.load('400 30px Poppins'), document.fonts.load('600 30px Poppins'),
        document.fonts.load('700 40px "Playfair Display"'), document.fonts.load('italic 500 26px "Playfair Display"'),
      ]);
    } catch (e) {}
    const W = 1080, H = 1580;
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d");
    // fundo
    c.fillStyle = "#fff8f2"; c.fillRect(0, 0, W, H);
    const rg = c.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 900);
    rg.addColorStop(0, "rgba(255,209,220,0)"); rg.addColorStop(1, "rgba(255,179,200,.45)");
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
    // bordas
    c.strokeStyle = "#d9a441"; c.lineWidth = 8; c.strokeRect(40, 40, W - 80, H - 80);
    c.strokeStyle = "#f48fb1"; c.lineWidth = 2; c.strokeRect(62, 62, W - 124, H - 124);
    c.fillStyle = "#e0447a"; c.font = "34px serif"; c.textAlign = "center";
    [[90, 102], [W - 90, 102], [90, H - 78], [W - 90, H - 78]].forEach(([x, y]) => c.fillText("❤", x, y));
    // títulos
    c.fillStyle = "#b0476d"; c.font = "600 28px Poppins, sans-serif";
    c.fillText("C E R T I F I C A D O   O F I C I A L", W / 2, 175);
    c.fillStyle = "#7a1238"; c.font = '130px "Great Vibes", cursive';
    c.fillText(C.certificado.titulo, W / 2, 315);
    // selo
    c.save(); c.translate(905, 200); c.rotate(-0.25);
    const sg = c.createLinearGradient(-80, -80, 80, 80); sg.addColorStop(0, "#f6d891"); sg.addColorStop(1, "#c98f2e");
    c.fillStyle = sg; c.beginPath(); c.arc(0, 0, 70, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 57, 0, Math.PI * 2); c.stroke();
    c.fillStyle = "#fff"; c.font = '700 34px "Playfair Display", serif'; c.fillText("1 ANO", 0, 6);
    c.font = "22px serif"; c.fillText("❤", 0, 38);
    c.restore();
    // texto
    c.fillStyle = "#5c1239"; c.font = "400 30px Poppins, sans-serif";
    c.fillText("Certificamos, para os devidos fins amorosos, que", W / 2, 430);
    c.fillStyle = "#e0447a"; c.font = '160px "Great Vibes", cursive';
    c.fillText(C.nomeDela, W / 2, 590);
    c.fillStyle = "#5c1239"; c.font = "400 30px Poppins, sans-serif";
    c.fillText(`é oficialmente a carrapatinha do ${C.nomeDele} há 1 ano,`, W / 2, 680);
    c.fillText("tendo cumprido com louvor os seguintes requisitos:", W / 2, 725);
    c.font = '500 28px "Playfair Display", serif'; c.fillStyle = "#7a1238";
    C.certificado.requisitos.forEach((r, i) => c.fillText("♥  " + r, W / 2, 810 + i * 52));
    // carrapatinhos
    const yTk = 810 + C.certificado.requisitos.length * 52 + 75;
    desenharCarrapato(c, W / 2 - 95, yTk, 1.5, false);
    desenharCarrapato(c, W / 2 + 95, yTk, 1.5, true);
    c.fillStyle = "#ff3d71"; c.font = "46px serif"; c.fillText("❤", W / 2, yTk - 20);
    c.fillStyle = "#b0476d"; c.font = 'italic 500 24px "Playfair Display", serif';
    c.fillText("Válido por tempo indeterminado · renovação automática", W / 2, yTk + 110);
    // assinaturas
    const yA = H - 165;
    c.fillStyle = "#7a1238"; c.font = '70px "Great Vibes", cursive'; c.fillText(C.nomeDele, 300, yA);
    c.font = '700 36px "Playfair Display", serif';
    c.fillText(`${pad(aniversario.getDate())}/${pad(aniversario.getMonth() + 1)}/${aniversario.getFullYear()}`, 780, yA - 4);
    c.strokeStyle = "#7a1238"; c.lineWidth = 2;
    [[170, 430], [650, 910]].forEach(([a, b]) => { c.beginPath(); c.moveTo(a, yA + 22); c.lineTo(b, yA + 22); c.stroke(); });
    c.fillStyle = "#b0476d"; c.font = "400 22px Poppins, sans-serif";
    c.fillText("Namorado oficial", 300, yA + 58); c.fillText("Data", 780, yA + 58);
    certURL = cv.toDataURL("image/png");
    $("#cert-img").src = certURL;
  }
  gerarCertificado();
  $("#btn-cert").onclick = () => {
    if (!certURL) return;
    const a = document.createElement("a");
    a.href = certURL; a.download = "certificado-carrapatinha.png";
    document.body.appendChild(a); a.click(); a.remove();
  };

  /* ---------- Carrapatinhos: falam quando tocados ---------- */
  const falas = ["Te amo! ❤", "Oi, carrapatinha! 👋", "Rola mais pra baixo 👇", "Psiu... você é linda 😳",
                 "Grudadinhos pra sempre!", "Cadê meu beijo? 😘", "Feliz 1 ano! 🎉", "Você é minha pessoa 💕"];
  document.querySelectorAll(".mascote").forEach(m => m.addEventListener("click", e => {
    e.stopPropagation();
    m.querySelectorAll(".balao").forEach(b => b.remove());
    const b = document.createElement("span");
    b.className = "balao"; b.textContent = sorteia(falas);
    m.appendChild(b);
    setTimeout(() => b.remove(), 2400);
  }));

  /* ---------- Corações subindo no fundo ---------- */
  const ceu = $("#ceu");
  const simbolos = ["❤", "💕", "💖", "💗", "✨", "🌹"];
  function coracaoFundo() {
    const el = document.createElement("span");
    el.className = "coracao-bg";
    el.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = 12 + Math.random() * 22 + "px";
    el.style.setProperty("--desvio", (Math.random() * 160 - 80) + "px");
    el.style.setProperty("--giro", (Math.random() * 120 - 60) + "deg");
    el.style.animationDuration = 8 + Math.random() * 8 + "s";
    el.style.color = "#ff7aa2";
    ceu.appendChild(el);
    setTimeout(() => el.remove(), 17000);
  }
  setInterval(coracaoFundo, 550);

  /* ---------- Chuva de corações ---------- */
  function chuva(qtd = 80) {
    for (let i = 0; i < qtd; i++) {
      setTimeout(() => {
        const el = document.createElement("span");
        el.className = "confete";
        el.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
        el.style.left = Math.random() * 100 + "vw";
        el.style.fontSize = 16 + Math.random() * 26 + "px";
        el.style.animationDuration = 3 + Math.random() * 3 + "s";
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 6500);
      }, i * 40);
    }
  }

  /* ---------- Música ---------- */
  const audio = $("#audio"), btnMusica = $("#musica-btn");
  if (C.musica) {
    audio.src = C.musica;
    audio.addEventListener("canplay", () => btnMusica.style.display = "block", { once: true });
  }
  btnMusica.onclick = () => audio.paused ? audio.play() : audio.pause();
  audio.onplay = () => btnMusica.classList.add("tocando");
  audio.onpause = () => btnMusica.classList.remove("tocando");

  /* ---------- Abertura ---------- */
  $("#abertura").addEventListener("click", () => {
    $("#abertura").classList.add("fechada");
    if (C.musica) audio.play().catch(() => {});
    chuva(60);
  });

  /* ---------- Contador ---------- */
  function atualizar() {
    const agora = new Date();
    let s = Math.max(0, Math.floor((agora - inicio) / 1000));
    const total = s;
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    $("#c-dias").textContent = fmt(d);
    $("#c-horas").textContent = pad(h);
    $("#c-min").textContent = pad(m);
    $("#c-seg").textContent = pad(s);
    $("#q-beijos").textContent = fmt(total);
    $("#q-batidas").textContent = fmt(Math.floor(total * 1.2));
    $("#q-semanas").textContent = fmt(Math.floor(d / 7));

    const falta = aniversario - agora;
    if (falta > 0) {
      const fd = Math.floor(falta / 86400000), fh = Math.floor(falta / 3600000) % 24;
      const fm = Math.floor(falta / 60000) % 60, fs = Math.floor(falta / 1000) % 60;
      $("#faltam").innerHTML = `Faltam <b>${fd}d ${pad(fh)}h ${pad(fm)}m ${pad(fs)}s</b> para o nosso 1 ano 💍`;
    } else {
      $("#faltam").innerHTML = `<b>🎉 Feliz 1 ano de namoro! 🎉</b>`;
    }
  }
  atualizar();
  setInterval(atualizar, 1000);

  /* ---------- Carta (efeito de digitação) ---------- */
  let cartaIniciada = false;
  function digitarCarta() {
    if (cartaIniciada) return;
    cartaIniciada = true;
    const alvo = $("#texto-carta"), texto = C.carta;
    let i = 0;
    (function passo() {
      alvo.textContent = texto.slice(0, ++i);
      if (i < texto.length) {
        const c = texto[i - 1];
        setTimeout(passo, c === "\n" ? 350 : /[.,!?]/.test(c) ? 220 : 35);
      } else {
        alvo.classList.add("fim");
        $("#assinatura").classList.add("visivel");
      }
    })();
  }

  /* ---------- Linha do tempo ---------- */
  $("#linha").innerHTML = C.momentos.map(m => `
    <div class="momento revelar">
      <div class="quando">${m.quando}</div>
      <h4>${m.titulo}</h4>
      <p>${m.texto}</p>
    </div>`).join("");

  /* ---------- Galeria ---------- */
  const galeria = $("#galeria");
  const fotosOk = [];
  C.fotos.forEach((f, idx) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid revelar";
    fig.style.setProperty("--rot", (Math.random() * 10 - 5).toFixed(1) + "deg");
    const img = new Image();
    img.className = "foto";
    img.alt = f.legenda;
    img.loading = "lazy";
    img.src = f.arquivo;
    img.onerror = () => {
      const ph = document.createElement("div");
      ph.className = "sem-foto";
      ph.innerHTML = `<span>📷</span>coloque a foto<br><small>${f.arquivo}</small>`;
      img.replaceWith(ph);
      fig.dataset.semFoto = "1";
    };
    const cap = document.createElement("figcaption");
    cap.textContent = f.legenda;
    if (f.data) { const dt = document.createElement("span"); dt.className = "data-foto"; dt.textContent = f.data; fig.append(dt); }
    fig.prepend(img); fig.append(cap);
    fig.onclick = () => { if (!fig.dataset.semFoto) abrirLightbox(idx); };
    galeria.appendChild(fig);
  });

  let lbIdx = 0;
  const lb = $("#lightbox");
  const validas = () => C.fotos.map((f, i) => i).filter(i => !galeria.children[i].dataset.semFoto);
  function abrirLightbox(i) {
    lbIdx = i;
    $("#lb-img").src = C.fotos[i].arquivo;
    $("#lb-leg").textContent = C.fotos[i].legenda + (C.fotos[i].data ? `  ·  ${C.fotos[i].data}` : "");
    lb.classList.add("aberto");
  }
  function mover(dir) {
    const v = validas(); if (!v.length) return;
    let pos = v.indexOf(lbIdx);
    pos = (pos + dir + v.length) % v.length;
    abrirLightbox(v[pos]);
  }
  $("#lb-fechar").onclick = () => lb.classList.remove("aberto");
  $("#lb-ant").onclick = e => { e.stopPropagation(); mover(-1); };
  $("#lb-prox").onclick = e => { e.stopPropagation(); mover(1); };
  lb.onclick = e => { if (e.target === lb) lb.classList.remove("aberto"); };
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("aberto")) return;
    if (e.key === "Escape") lb.classList.remove("aberto");
    if (e.key === "ArrowRight") mover(1);
    if (e.key === "ArrowLeft") mover(-1);
  });
  let toqueX = null;
  lb.addEventListener("touchstart", e => toqueX = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => {
    if (toqueX === null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
    toqueX = null;
  });

  /* ---------- GIFs + cena animada ---------- */
  const cena = $("#cena");
  for (let i = 0; i < 25; i++) {
    const e = document.createElement("div");
    e.className = "estrela";
    e.style.left = Math.random() * 100 + "%";
    e.style.top = Math.random() * 55 + "%";
    e.style.animationDelay = Math.random() * 2 + "s";
    cena.appendChild(e);
  }
  for (let i = 0; i < 6; i++) {
    const e = document.createElement("div");
    e.className = "mini";
    e.textContent = ["❤", "💕", "💗"][i % 3];
    e.style.left = 38 + Math.random() * 24 + "%";
    e.style.bottom = "80px";
    e.style.animationDelay = i * 0.5 + "s";
    cena.appendChild(e);
  }
  $("#svg-nome-ele").textContent = C.nomeDele;
  $("#svg-nome-ela").textContent = C.nomeDela;

  // Barra "carregando amor": enche até 100%, mostra ∞ e recomeça
  let pct = 0;
  const barra = $("#barra-cheia"), txtPct = $("#porcentagem");
  (function carregar() {
    if (pct <= 100) {
      barra.style.width = pct + "%";
      txtPct.textContent = pct + "%";
      pct += 2;
      setTimeout(carregar, pct > 90 ? 120 : 45);
    } else {
      txtPct.textContent = "∞ %";
      setTimeout(() => { pct = 0; carregar(); }, 2200);
    }
  })();

  C.gifs.forEach(src => {
    const img = new Image();
    img.src = src; img.alt = "gif romântico";
    img.onerror = () => img.remove();
    $("#gifs").appendChild(img);
  });

  /* ---------- Razões ---------- */
  $("#cartas-razoes").innerHTML = C.razoes.map((r, i) => `
    <div class="razao">
      <div class="gira">
        <div class="lado frente">${i + 1}<small>TOQUE</small></div>
        <div class="lado verso">${r}</div>
      </div>
    </div>`).join("");
  document.querySelectorAll(".razao").forEach(c => c.onclick = () => c.classList.toggle("virada"));

  /* ---------- Frases ---------- */
  let ultimaFrase = -1;
  function novaFrase() {
    let i;
    do { i = Math.floor(Math.random() * C.frases.length); } while (i === ultimaFrase && C.frases.length > 1);
    ultimaFrase = i;
    const el = $("#frase");
    el.style.opacity = 0;
    setTimeout(() => { el.textContent = `“${C.frases[i]}”`; el.style.opacity = 1; }, 400);
  }
  novaFrase();
  $("#btn-frase").onclick = novaFrase;

  /* ---------- Promessas ---------- */
  $("#promessas").innerHTML = C.promessas.map(p => `<li class="revelar">${p}</li>`).join("");

  /* ---------- Pergunta final ---------- */
  const btnNao = $("#btn-nao");
  const fugir = () => {
    const x = Math.random() * 240 - 120, y = Math.random() * 160 - 80;
    btnNao.style.transform = `translate(${x}px, ${y}px)`;
  };
  btnNao.addEventListener("mouseenter", fugir);
  btnNao.addEventListener("touchstart", e => { e.preventDefault(); fugir(); }, { passive: false });
  btnNao.addEventListener("click", fugir);
  $("#btn-sim").onclick = () => {
    $("#perguntando").style.display = "none";
    $("#resposta").style.display = "block";
    ["#m-ele-final", "#m-ela-final"].forEach(s => $(s).style.display = "none");
    chuva(150);
    fogos(8000);
  };

  /* ---------- Revelar ao rolar ---------- */
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visivel");
      if (e.target.classList.contains("carta")) setTimeout(digitarCarta, 600);
      obs.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".revelar").forEach(el => obs.observe(el));
})();
