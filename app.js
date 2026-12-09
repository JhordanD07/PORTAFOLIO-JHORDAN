(() => {
  const D = window.PORTAFOLIO, I = "assets/img/", V = "assets/video/";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nuevo = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const img = (src, alt = "", lazy = true) => { const i = new Image(); i.alt = alt; i.decoding = "async"; if (lazy) i.loading = "lazy"; i.src = I + src; return i; };
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, chico = () => innerWidth <= 860, fino = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Texto que se decodifica letra por letra */
  const SIG = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>*+";
  const descifra = (el, dur = .9) => {
    const fin = el.dataset.txt || el.textContent; el.dataset.txt = fin; if (quieto) { el.textContent = fin; return; }
    const t0 = performance.now();
    (function paso(t) {
      const p = Math.min(1, (t - t0) / (dur * 1000)), n = Math.floor(p * fin.length);
      el.textContent = fin.slice(0, n) + [...fin.slice(n)].map(c => c === " " ? " " : SIG[Math.random() * SIG.length | 0]).join("");
      if (p < 1) requestAnimationFrame(paso); else el.textContent = fin;
    })(t0);
  };

  /* ---------- Visor ---------- */
  const visor = $("[data-visor]"), caja = $("[data-caja]");
  const abrir = (el, t) => { caja.replaceChildren(el); $("figcaption", visor).textContent = t; visor.showModal(); };
  const abrirVideo = (v, t) => { const e = nuevo("video"); e.src = V + v + ".mp4"; e.poster = V + v + ".webp"; e.controls = e.playsInline = true; abrir(e, t); e.play().catch(() => {}); };
  visor.addEventListener("click", e => { if (!["VIDEO", "FIGCAPTION"].includes(e.target.tagName)) visor.close(); });
  visor.addEventListener("close", () => caja.replaceChildren());
  const pieza = (src, t, w, h) => { const b = nuevo("button", "pieza"), i = img(src, t); if (w) { i.width = w; i.height = h; } b.type = "button"; b.setAttribute("aria-label", "Ampliar: " + t); b.append(i); b.addEventListener("click", () => abrir(img(src, t, false), t)); return b; };
  const ojo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !quieto) v.play().catch(() => {}); else v.pause(); }), { threshold: .15 });
  const clip = (v, t) => { const b = nuevo("button", "clip"), e = nuevo("video"); e.muted = e.loop = e.playsInline = true; e.preload = "none"; e.src = V + v + "-mini.mp4"; e.poster = V + v + ".webp"; b.append(e, nuevo("span", "", t)); ojo.observe(e); b.type = "button"; b.setAttribute("aria-label", "Ver video: " + t); b.addEventListener("click", () => abrirVideo(v, t)); return b; };
  const tel = (v, t) => { const d = nuevo("div", "tel"); d.append(clip(v, t)); return d; };

  /* ---------- Persona ---------- */
  const P = D.persona, C = D.contacto;
  $("[data-nombre]").textContent = P.nombre; $("[data-apellido]").textContent = P.apellido; $("[data-completo]").textContent = P.completo;
  $("[data-sobre-p]").textContent = P.sobre;
  const fr = $("[data-frase]"); P.frase.split(" ").forEach(w => fr.append(nuevo("span", "w", w), " "));
  P.datos.forEach(([k, v]) => { const d = nuevo("div"); d.append(nuevo("dt", "", k), nuevo("dd", "", v)); $("[data-datos]").append(d); });
  [P.datos[0][1], P.datos[1][1], "Lic. en Comunicación", "Tnlgo. en Diseño Gráfico"].forEach(t => $("[data-chips-hero]").append(nuevo("li", "", t)));
  const wa = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(C.mensaje);
  const enlace = (a, u) => { a.href = u; a.target = "_blank"; a.rel = "noopener"; };
  $$("[data-wa]").forEach(a => enlace(a, wa)); enlace($("[data-ig]"), "https://www.instagram.com/" + C.instagram + "/"); enlace($("[data-web]"), C.web);
  const cop = $("[data-copiar]"); cop.textContent = C.correo;
  cop.addEventListener("click", async () => { try { await navigator.clipboard.writeText(C.correo); cop.textContent = "Correo copiado"; setTimeout(() => { cop.textContent = C.correo; }, 1600); } catch { location.href = "mailto:" + C.correo; } });

  /* Rol que se escribe solo */
  const rol = $("[data-rol]"); let ri = 0;
  const escribe = () => {
    const t = P.roles[ri++ % P.roles.length]; let k = 0;
    const id = setInterval(() => { rol.textContent = t.slice(0, ++k); if (k >= t.length) { clearInterval(id); setTimeout(borra, 1700); } }, 55);
    const borra = () => { const j = setInterval(() => { rol.textContent = rol.textContent.slice(0, -1); if (!rol.textContent) { clearInterval(j); escribe(); } }, 28); };
  };
  if (quieto) rol.textContent = P.roles.join(", "); else escribe();

  /* Visor de cámara: código de tiempo, foco y exposímetro */
  const tc = $("[data-tc]"), t0 = performance.now(), dos = n => String(n).padStart(2, "0");
  if (!quieto) (function reloj() { const s = (performance.now() - t0) / 1000; tc.textContent = `${dos(s / 3600 | 0)}:${dos(s / 60 % 60 | 0)}:${dos(s % 60 | 0)}:${dos(s * 24 % 24 | 0)}`; requestAnimationFrame(reloj); })();

  /* ---------- CV ---------- */
  D.titulos.forEach(t => {
    const m = nuevo("div", "marco"), mat = nuevo("div", "mat"), i = img(t.img, t.titulo); mat.append(i); m.append(mat); $("[data-pared]").append(m);
    m.addEventListener("click", () => abrir(img(t.img, t.titulo, false), t.titulo));
  });
  const ICO = {
    ps: '<rect width="64" height="64" rx="14" fill="#001e36"/><text x="32" y="42" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="27" fill="#31a8ff">Ps</text>',
    ai: '<rect width="64" height="64" rx="14" fill="#330000"/><text x="32" y="42" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="27" fill="#ff9a00">Ai</text>',
    pr: '<rect width="64" height="64" rx="14" fill="#00005b"/><text x="32" y="42" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="27" fill="#9999ff">Pr</text>',
    ae: '<rect width="64" height="64" rx="14" fill="#1f0040"/><text x="32" y="42" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="27" fill="#d8a6ff">Ae</text>',
    davinci: '<rect width="64" height="64" rx="14" fill="#1c1c22"/><g style="mix-blend-mode:screen"><circle cx="32" cy="24" r="12" fill="#ff4b3e"/><circle cx="24" cy="38" r="12" fill="#2f8fff"/><circle cx="40" cy="38" r="12" fill="#3fd24f"/></g>',
    meta: '<rect width="64" height="64" rx="14" fill="#fff"/><defs><linearGradient id="mg" x1="0" x2="1"><stop offset="0" stop-color="#0064e1"/><stop offset=".6" stop-color="#0082fb"/><stop offset="1" stop-color="#00a2ff"/></linearGradient></defs><path d="M11 39c0-9 5-16 10-16 6 0 9 6 11 10 2-4 5-10 11-10 5 0 10 7 10 16 0 5-2 8-6 8-5 0-8-5-15-16-7 11-10 16-15 16-4 0-6-3-6-8z" fill="none" stroke="url(#mg)" stroke-width="5" stroke-linejoin="round"/>',
    claude: '<rect width="64" height="64" rx="14" fill="#f4efe6"/><g stroke="#d97757" stroke-width="4.6" stroke-linecap="round">' + Array.from({ length: 11 }, (_, k) => { const a = k / 11 * Math.PI * 2, r = k % 2 ? 15 : 20; return `<line x1="32" y1="32" x2="${(32 + Math.cos(a) * r).toFixed(1)}" y2="${(32 + Math.sin(a) * r).toFixed(1)}"/>`; }).join("") + '</g>',
    chatgpt: '<rect width="64" height="64" rx="14" fill="#0d0d0d"/><g fill="none" stroke="#fff" stroke-width="3.2">' + [0, 60, 120, 180, 240, 300].map(r => `<rect x="25" y="14" width="14" height="24" rx="7" transform="rotate(${r} 32 32)"/>`).join("") + '</g>'
  };
  const PNG = ["ps", "ai", "pr", "ae", "davinci", "claude"];
  D.herramientas.forEach(h => { const li = nuevo("li"), d = nuevo("div"); li.innerHTML = PNG.includes(h.id) ? `<img src="${I}apps/${h.id}.webp" alt="" width="58" height="58">` : `<svg viewBox="0 0 64 64" aria-hidden="true">${ICO[h.id] || ""}</svg>`; d.append(nuevo("b", "", h.nombre), nuevo("span", "", h.uso)); li.append(d); $("[data-apps]").append(li); });
  D.habilidades.forEach(h => $("[data-skills]").append(nuevo("li", "", h)));
  D.niveles.forEach(([n, v]) => { const li = nuevo("li"), b = nuevo("div", "barra-exp"), i = nuevo("i"); i.style.setProperty("--w", v + "%"); b.append(i); li.append(nuevo("span", "", n), nuevo("b", "", v + "%"), b); li.dataset.v = v; $("[data-niveles]").append(li); });

  $("[data-emp-texto]").textContent = D.emprendedor;
  $$("[data-web]").forEach(x => enlace(x, C.web)); $$("[data-ig]").forEach(x => enlace(x, "https://www.instagram.com/" + C.instagram + "/"));

  /* ---------- Servicios ---------- */
  const tj = $("[data-tarjetas]"), tabs = $("[data-tabs]"), hoja = $("[data-hoja]"), carp = $("[data-carpeta]");
  D.servicios.forEach((s, k) => {
    const c = nuevo("div", "tarjeta"), h = nuevo("h3", "", s.nombre); c.style.setProperty("--c", s.color);
    c.append(img(s.foto, "", false), nuevo("div", "tinte"), h, nuevo("p", "n", `${dos(k + 1)} / ${dos(D.servicios.length)}`)); tj.append(c);
    const b = nuevo("button", "", s.nombre); b.type = "button"; b.setAttribute("role", "tab"); b.addEventListener("click", () => ver(k)); tabs.append(b);
  });
  const fondoS = nuevo("div", "serv-fondo"); fondoS.append(nuevo("img"), nuevo("div", "tinte")); carp.before(fondoS);
  const ver = k => {
    const s = D.servicios[k]; $$("button", tabs).forEach((b, j) => b.setAttribute("aria-selected", j === k));
    const a = nuevo("div"), u = nuevo("ul"), l = nuevo("a", "btn", "Cotizar " + s.nombre.toLowerCase());
    enlace(l, "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Hola Jhordan, quiero cotizar " + s.nombre.toLowerCase() + "."));
    a.append(nuevo("h3", "", s.nombre), nuevo("p", "", s.frase), l); s.incluye.forEach(t => u.append(nuevo("li", "", t))); hoja.replaceChildren(a, u);
    $("img", fondoS).src = I + s.foto; fondoS.style.setProperty("--c", s.color);
    if (window.gsap && !quieto) gsap.fromTo(hoja.children, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .32, stagger: .05, ease: "power2.out", overwrite: true });
  };
  ver(D.servicios.length - 1);

  /* ---------- Proyectos ---------- */
  const lista = $("[data-lista]"), vista = $("[data-vista]"), cont = $("[data-proyectos]"), orbitas = [], tiras = [];
  const B = {
    posts: b => { const d = nuevo("div", "b-posts" + (b.items.length === 3 ? " tres" : "")); d.style.setProperty("--n", Math.min(b.items.length, 5)); b.items.forEach(x => d.append(pieza(...x))); return d; },
    cine: b => { const d = nuevo("div", "b-cine"); d.append(clip(b.v, b.titulo)); return d; },
    clips: b => { const d = nuevo("div", "b-clips"); b.items.forEach(x => d.append(clip(...x))); return d; },
    reels: b => { const d = nuevo("div", "b-reels" + (b.items.length === 1 && !b.img ? " uno" : "")); b.items.forEach(x => d.append(tel(...x))); if (b.img) d.append(pieza(...b.img)); if (b.lado) d.append(nuevo("p", "lado", b.lado)); return d; },
    foto: b => { const d = nuevo("div", "b-foto" + (b.baja ? " baja" : "")); d.append(pieza(b.img, b.titulo)); return d; },
    muro: b => { const d = nuevo("div", "b-muro"); b.items.forEach(x => d.append(pieza(...x))); return d; },
    logos: b => { const d = nuevo("div", "b-logos"); b.items.forEach(l => { const e = pieza(l.img, l.titulo); e.className = "pieza logo" + (l.claro ? " claro" : ""); e.style.background = l.fondo; $("img", e).style.width = l.ancho + "%"; d.append(e); }); return d; },
    tira: b => {
      const d = nuevo("div", "b-tira"), m = nuevo("div", "mesa"), t = nuevo("div", "tira"), o = nuevo("div", "puntos"); o.setAttribute("aria-hidden", "true");
      b.items.forEach((x, k) => { const e = pieza(...x); e.style.left = k * 100 + "%"; e.style.width = "100%"; t.append(e); o.append(nuevo("i")); });
      m.append(t); d.append(m, o); tiras.push({ d, t, o }); return d;
    },
    orbita: (b, p) => {
      const d = nuevo("div", "b-orbita"), s = nuevo("p", "sabor"), cv = nuevo("canvas"); s.setAttribute("aria-hidden", "true");
      if (p.logo) { const l = img(p.logo, p.nombre, false); l.className = "centro"; d.append(l); }
      const el = b.items.map(([f, n]) => { const i = img(f + ".webp", n); i.className = "p"; i.draggable = false; d.append(i); return i; }); d.append(cv, s);
      orbitas.push({ d, el, s, cv, n: b.items.map(x => x[1]), a: .3, m: 0 }); return d;
    }
  };
  D.proyectos.forEach((p, k) => {
    const s = nuevo("section", "proy"); s.id = p.id; s.dataset.fondo = p.fondo; s.style.setProperty("--tinta", p.tinta); s.style.setProperty("--acento", p.acento);
    const c = nuevo("header", "proy-cab"), t = nuevo("p"), e = nuevo("div", "etq"), z = nuevo("div"), h = nuevo("h2", "", p.nombre);
    h.dataset.scr = ""; p.cats.forEach(x => e.append(nuevo("span", "", x))); t.append(nuevo("b", "", p.lugar), p.texto); z.append(e, t); c.append(h, z); s.append(c);
    p.bloques.forEach(b => { const x = B[b.tipo](b, p); x.classList.add("bloque"); s.append(x); });
    cont.append(s);
    const li = nuevo("li"), a = nuevo("a"); a.href = "#" + p.id; a.style.setProperty("--c", ["#15110e", "#1a1a1c", "#07060f", "#ffffff", "#00376b"].includes(p.fondo) ? p.acento : p.fondo);
    li.dataset.cats = p.cats.join("|"); a.append(nuevo("em", "", dos(k + 1)), nuevo("strong", "", p.nombre), nuevo("span", "", p.cats.join(", "))); li.append(a); lista.append(li);
    li.addEventListener("pointerenter", ev => { if (ev.pointerType !== "mouse" || li.classList.contains("no")) return; $("img", vista).src = (/^(utpl|banco|talo)/.test(p.portada) ? V : I) + p.portada; vista.classList.add("on"); });
    li.addEventListener("pointerleave", () => vista.classList.remove("on"));
  });
  const cats = ["Todos", ...new Set(D.proyectos.flatMap(p => p.cats))], chips = $("[data-chips]");
  cats.forEach((c, k) => { const b = nuevo("button", "", c); b.type = "button"; b.setAttribute("aria-pressed", !k); b.addEventListener("click", () => { $$("button", chips).forEach(x => x.setAttribute("aria-pressed", x === b)); $$("li", lista).forEach(l => l.classList.toggle("no", k > 0 && !l.dataset.cats.split("|").includes(c))); }); chips.append(b); });

  /* Anillo de marcas en 3D */
  const aro = $("[data-aro]"), nm = D.marcas.length;
  const nodos = D.marcas.map(m => { const s = nuevo("span"); if (m.img) { const i = img(m.img, m.nombre, false); i.style.height = m.alto * (chico() ? .5 : .9) + "px"; s.append(i); } else s.append(nuevo("b", "", m.nombre)); aro.append(s); return s; });
  const rodar = q => {
    const R = chico() ? innerWidth * .36 : Math.min(innerWidth * .34, 560), V = chico() ? 70 : 90;
    nodos.forEach((s, k) => { const f = q + k / nm * Math.PI * 2, x = Math.sin(f), c = Math.cos(f), d = (c + 1) / 2;
      s.style.transform = `translate(${x * R}px,${c * V}px) scale(${.5 + d * .5})`; s.style.opacity = .3 + d * .7; s.style.zIndex = Math.round(d * 100); s.style.filter = d < .35 ? "blur(1px)" : ""; });
  };
  rodar(.2); addEventListener("resize", () => rodar(.2));

  /* Órbita de helados con lluvia de chispas */
  const girar = o => {
    const ch = chico(), R = ch ? o.d.clientWidth * .56 : Math.min(o.d.clientWidth * .42, 780), al = ch ? o.d.clientHeight * .24 : 40; let mj = -2, q = 0;
    o.el.forEach((p, k) => { const f = o.a + o.m + k / o.el.length * Math.PI * 2, s = Math.sin(f), c = Math.cos(f), d = (c + 1) / 2; if (c > mj) { mj = c; q = k; } p.style.transform = `translate(-50%,-50%) translate3d(${s * R}px,${c * al}px,0) rotate(${s * 9}deg) scale(${.42 + d * .58})`; p.style.zIndex = c > 0 ? 51 + Math.round(c * 40) : 49 + Math.round(c * 40); });
    if (o.s.textContent !== o.n[q]) o.s.textContent = o.n[q];
  };
  const chispas = o => {
    const cv = o.cv, x = cv.getContext("2d"), col = ["#f05aa8", "#0aa3d9", "#ffd23f", "#7ad66b", "#ff8a3d", "#8a5cff"]; let W, H, L = [], vivo = false;
    const tam = () => { const r = devicePixelRatio || 1; W = o.d.clientWidth; H = o.d.clientHeight; cv.width = W * r; cv.height = H * r; x.setTransform(r, 0, 0, r, 0, 0); };
    const nace = y => ({ x: Math.random() * W, y: y ?? -20, v: 1 + Math.random() * 2.4, r: Math.random() * 6, w: (Math.random() - .5) * .08, l: 9 + Math.random() * 7, c: col[Math.random() * col.length | 0] });
    tam(); addEventListener("resize", tam); for (let k = 0; k < 90; k++) L.push(nace(Math.random() * H));
    const paso = () => { if (!vivo) return; x.clearRect(0, 0, W, H); x.lineCap = "round"; x.lineWidth = 4.2;
      L.forEach((p, k) => { p.y += p.v + Math.abs(o.vel || 0) * 30; p.x += (o.vel || 0) * 60; p.r += p.w; if (p.y > H + 20) L[k] = nace(); x.strokeStyle = p.c; x.beginPath(); x.moveTo(p.x - Math.cos(p.r) * p.l / 2, p.y - Math.sin(p.r) * p.l / 2); x.lineTo(p.x + Math.cos(p.r) * p.l / 2, p.y + Math.sin(p.r) * p.l / 2); x.stroke(); });
      requestAnimationFrame(paso); };
    new IntersectionObserver(([e]) => { const a = vivo; vivo = e.isIntersecting && !quieto; if (vivo && !a) paso(); }).observe(o.d);
  };
  orbitas.forEach(o => {
    girar(o); chispas(o); addEventListener("resize", () => girar(o)); let px = null;
    o.d.addEventListener("pointerdown", e => { px = e.clientX; o.vel = 0; o.d.setPointerCapture(e.pointerId); });
    o.d.addEventListener("pointermove", e => { if (px === null) return; o.vel = (e.clientX - px) / 260; o.m += o.vel; px = e.clientX; girar(o); });
    const fin = () => { if (px === null) return; px = null; (function f() { o.vel *= .95; o.m += o.vel; girar(o); if (Math.abs(o.vel) > .0006 && px === null) requestAnimationFrame(f); else o.vel = 0; })(); };
    o.d.addEventListener("pointerup", fin); o.d.addEventListener("pointercancel", fin);
  });
  $$("#menu a").forEach(a => a.addEventListener("click", () => $("#menu").hidePopover()));

  if (quieto || !window.gsap) { $$(".proy").forEach(s => { s.style.background = s.dataset.fondo; }); $$(".frase-txt .w").forEach(w => w.classList.add("on")); return; }

  /* ---------- Movimiento ---------- */
  document.documentElement.classList.add("viva");
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); gsap.ticker.lagSmoothing(0);
  const mm = gsap.matchMedia();

  // Cursor
  if (fino) {
    const cu = $(".cursor"), cx = gsap.quickTo(cu, "x", { duration: .25, ease: "power3" }), cy = gsap.quickTo(cu, "y", { duration: .25, ease: "power3" });
    addEventListener("pointermove", e => { cx(e.clientX); cy(e.clientY); cu.classList.toggle("sobre", !!e.target.closest("a,button,.b-orbita")); });
  }

  // Portada: entrada, nombre que se decodifica y visor que sigue al cursor
  const cam = $("[data-cam]"), foco = $("[data-foco]"), inicio = $("[data-inicio]");
  gsap.timeline()
    .from(cam, { clipPath: "inset(50% 50% 50% 50% round 22px)", duration: 1.2, ease: "expo.inOut" }, 0)
    .from(".inicio .kicker, .rol, .chips-hero li", { y: 24, opacity: 0, stagger: .06, duration: .8, ease: "expo.out" }, .35)
    .call(() => $$(".inicio h1 [data-scr]").forEach((e, k) => setTimeout(() => descifra(e, 1.1), k * 180)), null, .2);
  const casa = { x: 55, y: 23 }, fx = gsap.quickTo(foco, "left", { duration: .45, ease: "power3" }), fy = gsap.quickTo(foco, "top", { duration: .45, ease: "power3" });
  const fijar = () => { foco.classList.remove("fijo"); clearTimeout(foco._t); foco._t = setTimeout(() => foco.classList.add("fijo"), 550); };
  gsap.set(foco, { left: casa.x + "%", top: casa.y + "%" }); fijar();
  const rx = gsap.quickTo(cam, "rotationY", { duration: .8, ease: "power3" }), ry = gsap.quickTo(cam, "rotationX", { duration: .8, ease: "power3" });
  inicio.addEventListener("pointermove", e => {
    const r = cam.getBoundingClientRect(), b = inicio.getBoundingClientRect();
    inicio.style.setProperty("--mx", e.clientX - b.left + "px"); inicio.style.setProperty("--my", e.clientY - b.top + "px");
    if (!fino) return; rx((e.clientX / innerWidth - .5) * 10); ry((e.clientY / innerHeight - .5) * -8);
    const dentro = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    if (dentro) { fx((e.clientX - r.left) / r.width * 100 + "%"); fy((e.clientY - r.top) / r.height * 100 + "%"); fijar(); }
  });
  cam.addEventListener("pointerleave", () => { fx(casa.x + "%"); fy(casa.y + "%"); fijar(); });
  const aguja = $("[data-metro]"); gsap.to(aguja, { x: () => gsap.utils.random(-40, 40), duration: 1.6, ease: "sine.inOut", repeat: -1, repeatRefresh: true });

  // Escena: la ola sube, las palabras se encienden, la miniatura crece y llega Sobre mí
  const esc = $("[data-escena]"), crece = $("[data-crece]"), mini = $("[data-mini]"), sobre = $("[data-sobre]"), capaF = $("[data-capa-frase]"), pal = $$(".frase-txt .w");
  let k0 = null; const med = k => () => { if (!k0) { const a = mini.getBoundingClientRect(), b = esc.getBoundingClientRect(); k0 = { left: a.left - b.left, top: a.top - b.top, width: a.width, height: a.height }; } return k0[k]; };
  ScrollTrigger.addEventListener("refreshInit", () => { k0 = null; });
  gsap.set(sobre, { autoAlpha: 0 });
  const W = () => esc.clientWidth, H = () => esc.clientHeight, cuenta = { n: 0 };
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: esc, start: "top top", end: "+=330%", pin: true, scrub: .35, invalidateOnRefresh: true } });
  tl.to("[data-ola]", { yPercent: -82, duration: .9, ease: "power1.in" }, 0)
    .to(cam, { y: -90, scale: .94, duration: .9 }, 0).to(".inicio-txt", { y: -60, duration: .9 }, 0)
    .set(capaF, { visibility: "visible" }, .8).to(inicio, { autoAlpha: 0, duration: .2 }, .85)
    .to(cuenta, { n: pal.length, duration: .8, onUpdate: () => pal.forEach((w, j) => w.classList.toggle("on", j < cuenta.n)) }, .85)
    .addLabel("sobre-mi", 1.7)
    .fromTo(crece, { left: med("left"), top: med("top"), width: med("width"), height: med("height"), borderRadius: 8 }, { left: 0, top: 0, width: W, height: H, borderRadius: 0, duration: 1, ease: "power2.inOut" }, 1.75)
    .to(crece, { rotate: -2.5, duration: .5, yoyo: true, repeat: 1, ease: "sine.inOut" }, 1.75)
    .to("[data-frase-txt]", { x: () => W() * .8, "--e": "46px", duration: .8, ease: "power2.in" }, 1.75)
    .set(sobre, { autoAlpha: 1 }, 2.76)
    .fromTo($$(".sobre-txt > *", sobre), { opacity: 0, x: 60, filter: "blur(8px)" }, { opacity: 1, x: 0, filter: "blur(0px)", stagger: .07, duration: .3, ease: "power2.out" }, 2.78)
    .addLabel("sobre-fin", 3.4).to({}, { duration: .3 }, 3.4);

  // Títulos que se decodifican al entrar
  $$("[data-scr]").forEach(e => { if (e.closest(".inicio")) return; ScrollTrigger.create({ trigger: e, start: "top 88%", once: true, onEnter: () => descifra(e, .8) }); });

  // CV: contadores, barras y diplomas
  $$(".niveles li").forEach((li, k) => {
    const v = +li.dataset.v, o = { v: 0 }, t = $("b", li), st = { trigger: li, start: "top 92%", once: true };
    gsap.from($("i", li), { scaleX: 0, duration: 1.3, delay: k * .06, ease: "expo.out", scrollTrigger: st });
    gsap.to(o, { v, duration: 1.3, delay: k * .06, ease: "expo.out", onUpdate: () => { t.textContent = Math.round(o.v) + "%"; }, scrollTrigger: st });
  });
  $$(".marco").forEach((m, k) => {
    gsap.fromTo(m, { rotateY: k ? -40 : 40, y: 80, opacity: 0 }, { rotateY: k ? -6 : 6, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".pared", start: "top 90%", end: "top 30%", scrub: .4 } });
    if (fino) { const a = gsap.quickTo(m, "rotationY", { duration: .6 }), b = gsap.quickTo(m, "rotationX", { duration: .6 }); m.addEventListener("pointermove", e => { const r = m.getBoundingClientRect(); a((e.clientX - r.left) / r.width * 24 - 12); b((e.clientY - r.top) / r.height * -18 + 9); }); m.addEventListener("pointerleave", () => { a(k ? -6 : 6); b(0); }); }
  });
  gsap.from(".apps li", { y: 60, rotateX: -50, opacity: 0, stagger: .06, duration: .9, ease: "expo.out", scrollTrigger: { trigger: ".apps", start: "top 85%", once: true } });
  if (fino) $$(".apps li").forEach(li => { const a = gsap.quickTo(li, "rotationY", { duration: .5 }), b = gsap.quickTo(li, "rotationX", { duration: .5 }); li.addEventListener("pointermove", e => { const r = li.getBoundingClientRect(); a((e.clientX - r.left) / r.width * 18 - 9); b((e.clientY - r.top) / r.height * -14 + 7); }); li.addEventListener("pointerleave", () => { a(0); b(0); }); });
  gsap.from(".skills li", { scale: .6, opacity: 0, stagger: .04, duration: .6, ease: "back.out(2)", scrollTrigger: { trigger: ".skills", start: "top 90%", once: true } });

  // Servicios: tarjeta entre la palabra, pasa una por servicio y termina en la ventana
  const tarj = $$(".tarjeta", tj), W2 = () => $(".serv-in").clientWidth, H2 = () => $(".serv-in").clientHeight;
  tarj.forEach((t, k) => gsap.set(t, { rotate: [-3, 2.5, -1.5, 3, -2][k % 5], yPercent: k ? 120 : 0, opacity: k ? 0 : 1 }));
  gsap.set(carp, { autoAlpha: 0 }); gsap.set(fondoS, { autoAlpha: 0 });
  const ts = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { trigger: ".servicios", start: "top top", end: "+=" + (tarj.length + 1) * 45 + "%", pin: true, scrub: .35 } });
  tarj.forEach((t, k) => { if (!k) return; ts.to(t, { yPercent: 0, opacity: 1, duration: 1 }, k - 1).to(tarj[k - 1], { yPercent: -18, scale: .9, opacity: .0, duration: 1 }, k - 1).call(() => descifra($("h3", t), .5), null, k - .5); });
  const fin = tarj.length - 1;
  ts.to("[data-ab1]", { x: () => -W2() * .5, opacity: 0, duration: 1 }, fin + .2).to("[data-ab2]", { x: () => W2() * .5, opacity: 0, duration: 1 }, fin + .2)
    .to(".tarjetas", { width: W2, height: H2, duration: 1 }, fin + .2).to(tarj[fin], { rotate: 0, borderRadius: 0, duration: 1 }, fin + .2).to($("h3", tarj[fin]), { opacity: 0, duration: .4 }, fin + .2)
    .set(fondoS, { autoAlpha: 1 }, fin + 1.2)
    .fromTo(carp, { autoAlpha: 0, y: 70, scale: .94, filter: "blur(10px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: .5, ease: "power2.out" }, fin + 1.2)
    .to({}, { duration: .5 });

  // Emprendedor: la laptop se abre y la web se desplaza dentro
  gsap.fromTo(".laptop", { rotateX: 70, y: 80, opacity: .2 }, { rotateX: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".emprende", start: "top 85%", end: "top 25%", scrub: .3 } });
  gsap.fromTo(".cel", { y: 160, rotate: 12 }, { y: 0, rotate: -5, ease: "none", scrollTrigger: { trigger: ".emprende", start: "top 85%", end: "top 20%", scrub: .3 } });

  // Índice
  const vx = gsap.quickTo(vista, "x", { duration: .45, ease: "power3" }), vy = gsap.quickTo(vista, "y", { duration: .45, ease: "power3" });
  $(".indice").addEventListener("pointermove", e => { vx(Math.min(e.clientX + 34, innerWidth - 240)); vy(Math.min(Math.max(80, e.clientY - 130), innerHeight - 290)); });
  gsap.from(".indice li", { x: -40, opacity: 0, stagger: .04, duration: .7, ease: "expo.out", scrollTrigger: { trigger: ".indice ul", start: "top 85%", once: true } });

  // Proyectos
  $$(".proy").forEach(s => {
    $$(".b-foto:not(.baja) .pieza", s).forEach(f => gsap.fromTo(f, { clipPath: "inset(12% 22% round 24px)" }, { clipPath: "inset(0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: f, start: "top 85%", end: "top 15%", scrub: .3 } }));
    $$(".b-cine .clip", s).forEach(f => gsap.fromTo(f, { scale: .62 }, { scale: 1, ease: "none", scrollTrigger: { trigger: f, start: "top 98%", end: "top 25%", scrub: .3 } }));
    gsap.from($$(".etq span, .proy-cab p", s), { y: 30, opacity: 0, stagger: .05, duration: .8, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 70%", once: true } });
  });
  mm.add("(min-width: 861px)", () => {
    $$(".b-posts").forEach(g => $$(".pieza", g).forEach((p, k) => { const v = [34, -18, 48, -6, 26][k % 5]; gsap.fromTo(p, { y: v }, { y: -v, ease: "none", scrollTrigger: { trigger: g, start: "top bottom", end: "bottom top", scrub: .4 } }); }));
    $$(".b-reels").forEach(g => $$(".tel", g).forEach((p, k, t) => { const x = k - (t.length - 1) / 2; gsap.fromTo(p, { y: 130 + Math.abs(x) * 60, rotateY: x * -38, rotate: x * 9 }, { y: t.length > 1 ? (k % 2 ? 30 : -10) : 0, rotateY: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: g, start: "top 95%", end: "top 30%", scrub: .4 } }); }));
  });
  [...tiras.map(t => ({ el: t.d, t })), ...orbitas.map(o => ({ el: o.d, o }))].sort((a, b) => a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1).forEach(({ t, o }) => {
    if (o) { gsap.to(o, { a: .3 + Math.PI * 2, ease: "none", onUpdate: () => girar(o), scrollTrigger: { trigger: o.d, start: "top top", end: "+=110%", pin: true, scrub: .4 } }); return; }
    const pts = $$("i", t.o), N = pts.length; pts[0].classList.add("on");
    const q = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 }, scrollTrigger: { trigger: t.d, start: "top top", end: "+=" + N * 26 + "%", pin: true, scrub: .3, onUpdate: s => { const k = Math.round(s.progress * (N - 1)); pts.forEach((p, j) => p.classList.toggle("on", j === k)); } } });
    for (let k = 1; k < N; k++) q.to(t.t, { xPercent: -100 * k }, "+=.15"); q.to({}, { duration: .15 });
  });

  // Color de fondo según el proyecto
  const tramo = [[$(".indice"), "#07060f"], ...$$(".proy").map(s => [s, s.dataset.fondo])]; let color = "";
  const tenir = () => { const y = innerHeight * .62, z = tramo.find(([el]) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; }); if (z && z[1] !== color) { color = z[1]; gsap.to(document.body, { backgroundColor: color, duration: .6, ease: "power2.out", overwrite: true }); } };
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: tenir, onRefresh: tenir });

  // Marcas: la lámina se levanta en 3D y el anillo gira con el scroll
  gsap.fromTo("[data-lamina]", { rotateX: -30, scale: .86, borderRadius: 60 }, { rotateX: 0, scale: 1, borderRadius: 0, ease: "none", scrollTrigger: { trigger: ".marcas", start: "top bottom", end: "top 10%", scrub: .3 } });
  const an = { a: .2 }; gsap.to(an, { a: .2 - Math.PI * 2, ease: "none", onUpdate: () => rodar(an.a), scrollTrigger: { trigger: ".marcas", start: "top bottom", end: "bottom top", scrub: .5 } });
  gsap.from(".gigante", { yPercent: 46, ease: "none", scrollTrigger: { trigger: ".fin", start: "top 40%", end: "bottom bottom", scrub: .4 } });

  // Enlaces internos
  const ir = id => { const st = tl.scrollTrigger, L = { inicio: 0, "sobre-mi": tl.labels["sobre-fin"] }; if (id in L) return st.start + (st.end - st.start) * L[id] / tl.duration(); const t = document.getElementById(id); return t ? t.getBoundingClientRect().top + scrollY : null; };
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => { const y = ir(a.getAttribute("href").slice(1)); if (y === null || a.hasAttribute("data-wa")) return; e.preventDefault(); scrollTo({ top: y }); }));
  addEventListener("load", () => ScrollTrigger.refresh());
})();
