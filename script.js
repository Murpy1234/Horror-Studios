const EMAILJS_SERVICE_ID = "service_wz29k0t";
const EMAILJS_TEMPLATE_ID = "template_26vwvqk";
const EMAILJS_PUBLIC_KEY = "QnMBWIlIdQNex6JQU";
const EMAILJS_API_URL = ["https://", "api.", "emailjs.com", "/api/v1.0/email/send"].join("");

const style = document.createElement("style");
style.textContent = `
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
  body { background: #070506; color: #f3eaea; min-height: 100vh; }
  .navbar { background: linear-gradient(90deg, #2b0004, #7a000d, #2b0004); border-bottom: 2px solid #ff1e38; min-height: 54px; display: flex; align-items: center; justify-content: space-between; padding: 8px 16px; flex-wrap: wrap; gap: 8px; position: sticky; top: 0; z-index: 10; }
  .logo { font-size: 19px; font-weight: 900; letter-spacing: 2px; color: #fff; cursor: pointer; text-shadow: 0 0 12px #ff1e38; }
  .nav-group { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
  .btn { background: rgba(0,0,0,0.45); border: 1px solid rgba(255,30,56,0.4); color: #fff; padding: 7px 12px; border-radius: 6px; font-weight: 700; font-size: 13px; cursor: pointer; }
  .btn:hover { background: #9e0011; border-color: #ff1e38; }
  .btn-active { background: #9e0011; border-color: #ff4d61; }
  .btn-fav-active { background: #78350f; border-color: #fbbf24; color: #fef08a; }
  .btn-red { background: #b30014; border-color: #ff4d61; padding: 10px 18px; }
  .btn-green { background: #15803d; border-color: #4ade80; }
  .btn-amber { background: #92400e; border-color: #fbbf24; }
  .container { max-width: 1100px; margin: 22px auto; padding: 0 16px; }
  .auth-box { max-width: 400px; margin: 36px auto; background: #140c0e; border: 2px solid #ff1e38; border-radius: 14px; padding: 26px; text-align: center; display: flex; flex-direction: column; gap: 12px; }
  .auth-box h2 { font-size: 24px; font-weight: 900; color: #ff2a42; }
  .auth-sub { font-size: 13px; color: #a89295; }
  .pass-wrap { position: relative; width: 100%; display: flex; align-items: center; }
  .pass-wrap input { padding-right: 54px; }
  .eye-btn { position: absolute; right: 8px; background: transparent; border: none; color: #ff8090; font-size: 11px; font-weight: 800; cursor: pointer; padding: 4px 6px; }
  .msg-banner { background: #450a0a; border: 1px solid #ff4d61; color: #fecaca; padding: 9px; border-radius: 6px; font-size: 13px; font-weight: 700; display: none; }
  .msg-ok { background: #052e16; border-color: #4ade80; color: #bbf7d0; }
  .blue-link { color: #38bdf8; text-decoration: underline; cursor: pointer; font-weight: 700; }
  .hero { background: radial-gradient(circle at top, #290409, #0f080a); border: 1px solid #59111b; border-radius: 14px; padding: 28px 18px; text-align: center; margin-bottom: 24px; }
  .hero h1 { font-size: 28px; font-weight: 900; color: #ff2a42; letter-spacing: 2px; margin-bottom: 8px; }
  .hero p { color: #a89295; max-width: 520px; margin: 0 auto 16px auto; font-size: 14px; }
  .section-title { font-size: 15px; font-weight: 900; color: #ff4d61; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
  .empty-box { background: #140c0e; border: 1px dashed #4a1c22; border-radius: 10px; padding: 28px; text-align: center; color: #9c8689; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
  .card { background: #160d10; border: 1px solid #36161b; border-radius: 10px; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; }
  .card:hover { border-color: #ff1e38; }
  .card-banner { height: 145px; background: radial-gradient(circle, #42040b, #0a0506); display: flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 900; color: #ff3b52; padding: 12px; text-align: center; position: relative; overflow: hidden; }
  .card-thumb-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
  .type-badge { position: absolute; top: 8px; right: 8px; background: #8b0000; border: 1px solid #ff4d61; color: #fff; font-size: 10px; font-weight: 800; padding: 3px 7px; border-radius: 4px; z-index: 2; }
  .card-info { padding: 12px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
  .card-title { font-weight: 800; font-size: 16px; }
  .card-desc { font-size: 13px; color: #bba8ab; }
  .card-sub { font-size: 12px; color: #9c8689; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #2b1216; padding-top: 8px; gap: 6px; }
  .studio-box, .reader-box { background: #120a0c; border: 1px solid #59111b; border-radius: 12px; overflow: hidden; }
  .studio-tabs { display: flex; background: #0c0608; border-bottom: 1px solid #36161b; }
  .tab-btn { flex: 1; padding: 12px; background: transparent; border: none; border-bottom: 3px solid transparent; color: #9c8689; font-weight: 800; font-size: 14px; cursor: pointer; letter-spacing: 0.5px; }
  .tab-btn:hover { color: #fff; background: rgba(255, 30, 56, 0.08); }
  .tab-btn.active { color: #fff; border-bottom-color: #ff1e38; background: #1c0b0e; }
  .app-link-bar { background: #0d0709; border-bottom: 1px solid #36161b; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; }
  .app-link-code { font-family: monospace; font-size: 13px; color: #38bdf8; background: #050304; border: 1px solid #2e1519; padding: 7px 10px; border-radius: 6px; word-break: break-all; flex: 1; min-width: 200px; }
  .studio-top, .reader-top { background: #1c0b0e; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; border-bottom: 1px solid #36161b; }
  .studio-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 16px; }
  .editors-col { display: flex; flex-direction: column; gap: 10px; }
  .lang-label { font-size: 11px; font-weight: 800; text-transform: uppercase; color: #ff6b7c; margin-bottom: 4px; display: block; }
  .code-area { width: 100%; height: 125px; background: #080506; border: 1px solid #3f181e; border-radius: 6px; font-family: monospace; font-size: 13px; padding: 10px; resize: vertical; }
  .lang-html { color: #ff7b93; }
  .lang-css { color: #38bdf8; }
  .lang-js { color: #4ade80; }
  .preview-frame { width: 100%; min-height: 430px; background: #000; border: 2px solid #8b0000; border-radius: 8px; }
  .thumb-widget { display: flex; flex-direction: column; gap: 8px; background: #090506; border: 1px dashed #591c23; padding: 9px; border-radius: 8px; width: 100%; }
  .thumb-top-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .crop-box { display: none; flex-direction: column; gap: 8px; background: #12090b; border: 1px solid #3f181e; border-radius: 6px; padding: 8px; }
  .crop-canvas { width: 100%; max-width: 260px; aspect-ratio: 16 / 9; border-radius: 6px; border: 1px solid #ff1e38; background: #000; margin: 0 auto; display: block; }
  .crop-sliders { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; font-size: 11px; color: #bba8ab; text-align: center; }
  .crop-sliders input[type="range"] { width: 100%; accent-color: #ff1e38; }
  .post-cover-img { width: 100%; max-height: 300px; object-fit: cover; border-bottom: 1px solid #36161b; display: block; }
  .reader-body { padding: 20px; line-height: 1.6; font-size: 15px; color: #e8dadc; white-space: pre-wrap; }
  .stats-bar { background: #170b0e; border-top: 1px solid #36161b; border-bottom: 1px solid #36161b; padding: 10px 16px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
  .stat-pill { font-size: 13px; font-weight: 800; background: #090506; border: 1px solid #3f181e; padding: 6px 10px; border-radius: 6px; }
  .comments-section { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
  .comment-form { display: flex; gap: 8px; flex-wrap: wrap; }
  .comment-card { background: #0c0608; border: 1px solid #2e1318; border-radius: 8px; padding: 10px 12px; }
  .comment-meta { font-size: 12px; font-weight: 800; color: #ff6b7c; margin-bottom: 4px; }
  .comment-text { font-size: 14px; white-space: pre-wrap; }
  .input-box, .textarea-box { background: #090506; border: 1px solid #591c23; color: #fff; padding: 9px 11px; border-radius: 6px; font-size: 14px; width: 100%; }
  .textarea-box { min-height: 100px; resize: vertical; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.85); display: flex; align-items: center; justify-content: center; z-index: 50; padding: 14px; }
  .modal-card { background: #140c0e; border: 2px solid #ff1e38; border-radius: 12px; padding: 20px; width: 100%; max-width: 430px; text-align: center; display: flex; flex-direction: column; gap: 10px; max-height: 92vh; overflow-y: auto; }
  .standalone-bar { position: fixed; bottom: 12px; right: 12px; z-index: 9999; background: rgba(15, 6, 8, 0.9); border: 1px solid #ff1e38; border-radius: 8px; padding: 6px 10px; display: flex; align-items: center; gap: 8px; font-size: 12px; }
  @media (max-width: 820px) { .studio-grid { grid-template-columns: 1fr; } }
`;
document.head.appendChild(style);
document.title = "Horror Studios";

const mem = {};
function sGet(k, d) { try { const v = localStorage.getItem(k); return v !== null ? v : (mem[k] || d); } catch (e) { return mem[k] || d; } }
function sSet(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }
function sDel(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }

let currentUser = sGet("hs_active_user", "");
let soundOn = true;
let audioCtx = null;

function slugifyAppName(raw) {
  const clean = (raw || "untitled-app").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return clean || "untitled-app";
}

function getBaseSiteUrl() {
  return window.location.origin + window.location.pathname;
}

function buildAppRoutePath(slug) {
  return "horror.studios/" + slug + "/";
}

function buildFullShareableUrl(slug) {
  return getBaseSiteUrl() + "#" + buildAppRoutePath(slug);
}

function viewerKey() {
  if (currentUser) return "u:" + currentUser.toLowerCase();
  let g = sGet("hs_guest", "");
  if (!g) { g = "g_" + Date.now() + "_" + Math.floor(Math.random() * 99999); sSet("hs_guest", g); }
  return g;
}

function tone(f1, f2, dur, type) {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(f2, audioCtx.currentTime + dur);
    g.gain.setValueAtTime(0.22, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

async function sendRealVerificationEmail(toEmail, username, code) {
  try {
    const res = await fetch(EMAILJS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: {
          to_email: toEmail,
          to_name: username,
          code: code
        }
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      return { ok: false, reason: "EmailJS Error: " + (errText || res.status) };
    }
    return { ok: true, reason: "sent" };
  } catch (e) {
    return { ok: false, reason: "Network error — check your internet connection." };
  }
}

const getUsers = () => JSON.parse(sGet("hs_registered_users", "{}"));
const saveUsers = (u) => sSet("hs_registered_users", JSON.stringify(u));
const getItems = () => JSON.parse(sGet("hs_feed_items", "[]"));
const saveItems = (i) => sSet("hs_feed_items", JSON.stringify(i));
const getDrafts = () => currentUser ? (JSON.parse(sGet("hs_user_drafts", "{}"))[currentUser.toLowerCase()] || []) : [];
function saveDraft(d) {
  if (!currentUser) return;
  const all = JSON.parse(sGet("hs_user_drafts", "{}"));
  const k = currentUser.toLowerCase();
  if (!all[k]) all[k] = [];
  all[k].unshift(d);
  sSet("hs_user_drafts", JSON.stringify(all));
}

function norm(it) {
  if (!Array.isArray(it.scaredBy)) it.scaredBy = [];
  if (!Array.isArray(it.viewedBy)) it.viewedBy = [];
  if (!Array.isArray(it.favoritedBy)) it.favoritedBy = [];
  if (!Array.isArray(it.comments)) it.comments = [];
}

function el(tag, cls, txt) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt) n.textContent = txt;
  return n;
}

function msg(box, txt, ok) {
  box.textContent = txt;
  box.className = ok ? "msg-banner msg-ok" : "msg-banner";
  box.style.display = "block";
}

function makePasswordInput(placeholderText) {
  const wrap = el("div", "pass-wrap");
  const inp = el("input", "input-box");
  inp.type = "password";
  inp.placeholder = placeholderText;
  const toggle = el("button", "eye-btn", "SHOW");
  toggle.type = "button";
  toggle.onclick = () => {
    const hidden = inp.type === "password";
    inp.type = hidden ? "text" : "password";
    toggle.textContent = hidden ? "HIDE" : "SHOW";
  };
  wrap.append(inp, toggle);
  return { wrap, inp };
}

function createThumbWidget(initImg, onChange) {
  let data = initImg || "";
  let imgObj = null, zoom = 1, ox = 0, oy = 0;

  const wrap = el("div", "thumb-widget");
  const top = el("div", "thumb-top-bar");

  const fileIn = document.createElement("input");
  fileIn.type = "file"; fileIn.accept = "image/*"; fileIn.style.display = "none";

  const upBtn = el("button", "btn", data ? "Replace Image" : "Upload Thumbnail");
  upBtn.type = "button";

  const clearBtn = el("button", "btn", "Remove");
  clearBtn.type = "button";
  clearBtn.style.display = data ? "inline-block" : "none";

  top.append(fileIn, upBtn, clearBtn);

  const cropBox = el("div", "crop-box");
  const cvs = document.createElement("canvas");
  cvs.className = "crop-canvas"; cvs.width = 480; cvs.height = 270;
  const ctx = cvs.getContext("2d");

  const sliders = el("div", "crop-sliders");
  const zIn = document.createElement("input"); zIn.type = "range"; zIn.min = "1"; zIn.max = "2.5"; zIn.step = "0.05"; zIn.value = "1";
  const xIn = document.createElement("input"); xIn.type = "range"; xIn.min = "-100"; xIn.max = "100"; xIn.value = "0";
  const yIn = document.createElement("input"); yIn.type = "range"; yIn.min = "-100"; yIn.max = "100"; yIn.value = "0";

  const zD = el("div"); zD.append(el("div", "", "Zoom"), zIn);
  const xD = el("div"); xD.append(el("div", "", "Left/Right"), xIn);
  const yD = el("div"); yD.append(el("div", "", "Up/Down"), yIn);
  sliders.append(zD, xD, yD);
  cropBox.append(cvs, sliders);

  function drawCrop() {
    if (!imgObj) return;
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cvs.width, cvs.height);
    const sc = Math.max(cvs.width / imgObj.width, cvs.height / imgObj.height);
    const dw = imgObj.width * sc * zoom, dh = imgObj.height * sc * zoom;
    const dx = (cvs.width - dw) / 2 + (ox / 100) * Math.max(0, (dw - cvs.width) / 2);
    const dy = (cvs.height - dh) / 2 + (oy / 100) * Math.max(0, (dh - cvs.height) / 2);
    ctx.drawImage(imgObj, dx, dy, dw, dh);
    data = cvs.toDataURL("image/jpeg", 0.72);
    onChange(data);
  }

  function loadSrc(src) {
    const im = new Image();
    im.onload = () => {
      imgObj = im; zoom = 1; ox = 0; oy = 0; zIn.value = "1"; xIn.value = "0"; yIn.value = "0";
      cropBox.style.display = "flex"; upBtn.textContent = "Replace Image"; clearBtn.style.display = "inline-block";
      drawCrop();
    };
    im.src = src;
  }

  if (data) loadSrc(data);

  zIn.oninput = () => { zoom = parseFloat(zIn.value); drawCrop(); };
  xIn.oninput = () => { ox = parseFloat(xIn.value); drawCrop(); };
  yIn.oninput = () => { oy = parseFloat(yIn.value); drawCrop(); };
  upBtn.onclick = () => fileIn.click();

  fileIn.onchange = () => {
    if (!fileIn.files || !fileIn.files[0]) return;
    const r = new FileReader();
    r.onload = (e) => loadSrc(e.target.result);
    r.readAsDataURL(fileIn.files[0]);
  };

  clearBtn.onclick = () => {
    data = ""; imgObj = null; fileIn.value = "";
    cropBox.style.display = "none"; upBtn.textContent = "Upload Thumbnail"; clearBtn.style.display = "none";
    onChange("");
  };

  wrap.append(top, cropBox);
  return wrap;
}

function pausedDoc() {
  return URL.createObjectURL(new Blob(["\uFEFF", "<!DOCTYPE html><html><head><meta charset='UTF-8'></head><body style='margin:0;background:#070506;color:#ff4d61;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh'><h2>⏸ PAUSED — Press ▶ to Play</h2></body></html>"], { type: "text/html;charset=utf-8" }));
}

function runDoc(h, c, j) {
  const errScript = "window.onerror=function(m){const d=document.createElement('div');d.style.color='#ff4d61';d.textContent='Error: '+m;document.body.appendChild(d);};";
  return URL.createObjectURL(new Blob(["\uFEFF", "<!DOCTYPE html><html><head><meta charset='UTF-8'><style>body{color:#fff;font-family:sans-serif}" + c + "</style></head><body>" + h + "<script>" + errScript + "\n" + j + "<\/script></body></html>"], { type: "text/html;charset=utf-8" }));
}

function needAuth(cb) { if (currentUser) cb(); else renderAuth(true, "Sign in first."); }

const nav = el("nav", "navbar");
const nLeft = el("div", "nav-group");
const logo = el("div", "logo", "👁️ HORROR STUDIOS");
logo.onclick = () => { history.replaceState(null, "", getBaseSiteUrl()); renderFeed(); };
const bFeed = el("button", "btn", "Feed"); bFeed.onclick = () => { history.replaceState(null, "", getBaseSiteUrl()); renderFeed(); };
const bStudio = el("button", "btn", "Code Studio"); bStudio.onclick = () => needAuth(() => renderStudio());
const bPost = el("button", "btn", "+ Post"); bPost.onclick = () => needAuth(() => openPostModal());
const bMine = el("button", "btn", "My Creations"); bMine.onclick = () => needAuth(() => renderMine());
nLeft.append(logo, bFeed, bStudio, bPost, bMine);

const nRight = el("div", "nav-group");
const bSfx = el("button", "btn", "🔊 SFX: ON");
bSfx.onclick = () => { soundOn = !soundOn; bSfx.textContent = soundOn ? "🔊 SFX: ON" : "🔇 SFX: OFF"; };
const authSlot = el("div", "nav-group");
nRight.append(bSfx, authSlot);
nav.append(nLeft, nRight);
document.body.appendChild(nav);

const main = el("main", "container");
document.body.appendChild(main);

function refreshNav() {
  authSlot.innerHTML = "";
  if (currentUser) {
    const t = el("span", "", "🩸 @" + currentUser); t.style.color = "#ff8090"; t.style.fontWeight = "800"; t.style.fontSize = "13px";
    const out = el("button", "btn", "Sign Out");
    out.onclick = () => { sDel("hs_active_user"); currentUser = ""; refreshNav(); renderFeed(); };
    authSlot.append(t, out);
  } else {
    const si = el("button", "btn", "Sign In"); si.style.background = "#9e0011";
    si.onclick = () => renderAuth(true);
    authSlot.appendChild(si);
  }
}

function renderStandaloneApp(slug) {
  const items = getItems();
  const appItem = items.find((x) => x.kind === "code" && x.appSlug === slug);

  nav.style.display = "none";
  main.style.maxWidth = "100%";
  main.style.margin = "0";
  main.style.padding = "0";
  main.innerHTML = "";

  if (!appItem) {
    nav.style.display = "flex";
    main.style.maxWidth = "1100px";
    main.style.margin = "22px auto";
    main.style.padding = "0 16px";
    const empty = el("div", "empty-box", "No web app found at " + buildAppRoutePath(slug) + ".");
    const back = el("button", "btn btn-red", "Return to Horror Studios");
    back.style.marginTop = "14px";
    back.onclick = () => { history.replaceState(null, "", getBaseSiteUrl()); renderFeed(); };
    empty.append(document.createElement("br"), back);
    main.appendChild(empty);
    return;
  }

  document.title = appItem.title + " — Horror Studios";
  const fullFrame = document.createElement("iframe");
  fullFrame.style.width = "100vw";
  fullFrame.style.height = "100vh";
  fullFrame.style.border = "none";
  fullFrame.style.display = "block";
  fullFrame.setAttribute("sandbox", "allow-scripts allow-modals");
  fullFrame.src = runDoc(appItem.html, appItem.css, appItem.js);
  main.appendChild(fullFrame);

  const badgeBar = el("div", "standalone-bar");
  const label = el("span", "", "👁️ " + buildAppRoutePath(slug));
  label.style.color = "#ff8090";
  label.style.fontWeight = "700";
  const exitBtn = el("button", "btn", "Horror Studios");
  exitBtn.style.padding = "4px 8px";
  exitBtn.style.fontSize = "11px";
  exitBtn.onclick = () => {
    document.title = "Horror Studios";
    nav.style.display = "flex";
    main.style.maxWidth = "1100px";
    main.style.margin = "22px auto";
    main.style.padding = "0 16px";
    history.replaceState(null, "", getBaseSiteUrl());
    renderFeed();
  };
  badgeBar.append(label, exitBtn);
  main.appendChild(badgeBar);
}

function checkRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash.startsWith("horror.studios/")) {
    const slug = hash.replace(/^horror\.studios\//, "").replace(/\/+$/, "");
    if (slug) {
      renderStandaloneApp(slug);
      return true;
    }
  }
  nav.style.display = "flex";
  main.style.maxWidth = "1100px";
  main.style.margin = "22px auto";
  main.style.padding = "0 16px";
  return false;
}

window.addEventListener("hashchange", () => {
  if (!checkRoute()) renderFeed();
});

function renderVerifyCodeScreen(pendingUser) {
  main.innerHTML = "";
  const box = el("div", "auth-box");
  const banner = el("div", "msg-banner");
  const sub = el("p", "auth-sub", "We sent a 6-digit verification code to " + pendingUser.email + ". Enter it below to activate @" + pendingUser.username + ".");

  const codeIn = el("input", "input-box");
  codeIn.placeholder = "6-Digit Verification Code";
  codeIn.style.textAlign = "center";
  codeIn.style.letterSpacing = "4px";
  codeIn.style.fontWeight = "800";

  const verifyBtn = el("button", "btn btn-red", "Verify & Sign In");
  verifyBtn.onclick = () => {
    const typed = codeIn.value.trim();
    if (typed !== pendingUser.code) {
      return msg(banner, "Incorrect code. Check your inbox and try again.", false);
    }
    const users = getUsers();
    users[pendingUser.username.toLowerCase()] = {
      username: pendingUser.username,
      email: pendingUser.email,
      password: pendingUser.password,
      verified: true
    };
    saveUsers(users);
    currentUser = pendingUser.username;
    sSet("hs_active_user", currentUser);
    tone(95, 28, 0.5, "sawtooth");
    refreshNav();
    renderFeed();
  };

  const resendBtn = el("button", "btn", "Resend Code");
  resendBtn.onclick = async () => {
    resendBtn.textContent = "Sending...";
    const res = await sendRealVerificationEmail(pendingUser.email, pendingUser.username, pendingUser.code);
    resendBtn.textContent = "Resend Code";
    if (res.ok) msg(banner, "New email sent to " + pendingUser.email + "!", true);
    else msg(banner, res.reason, false);
  };

  const backBtn = el("button", "btn", "Cancel");
  backBtn.onclick = () => renderAuth(false);

  box.append(el("h2", "", "VERIFY EMAIL"), sub, banner, codeIn, verifyBtn, resendBtn, backBtn);
  main.appendChild(box);
}

function renderAuth(isSignIn, note) {
  main.innerHTML = "";
  const box = el("div", "auth-box");
  const banner = el("div", "msg-banner");
  const uIn = el("input", "input-box"); uIn.placeholder = isSignIn ? "Username" : "Choose Username";
  const eIn = el("input", "input-box"); eIn.type = "email"; eIn.placeholder = "Real Email Address";
  const pw1 = makePasswordInput(isSignIn ? "Password" : "Create Password (6+ characters)");
  const pw2 = makePasswordInput("Confirm Password");
  const goBtn = el("button", "btn btn-red", isSignIn ? "Sign In" : "Create Account & Send Code");

  goBtn.onclick = async () => {
    const u = uIn.value.trim(), p = pw1.inp.value, p2 = pw2.inp.value, em = eIn.value.trim();
    const users = getUsers();
    if (isSignIn) {
      if (!u || !p) return msg(banner, "Enter username and password.", false);
      const f = users[u.toLowerCase()];
      if (!f) return msg(banner, "Account not found. Click Create one below.", false);
      if (f.password !== p) return msg(banner, "Wrong password.", false);
      currentUser = f.username;
      sSet("hs_active_user", currentUser);
      tone(95, 28, 0.5, "sawtooth");
      refreshNav();
      renderFeed();
    } else {
      if (!u || !em || !p || !p2) return msg(banner, "Fill out all fields.", false);
      if (u.length < 3) return msg(banner, "Username must be at least 3 characters.", false);
      if (!em.includes("@") || !em.includes(".")) return msg(banner, "Enter a valid email address.", false);
      if (users[u.toLowerCase()]) return msg(banner, "Username already taken.", false);
      if (p.length < 6) return msg(banner, "Create a password with at least 6 characters.", false);
      if (p !== p2) return msg(banner, "Passwords do not match.", false);

      const code = String(Math.floor(100000 + Math.random() * 900000));
      goBtn.disabled = true;
      goBtn.textContent = "Sending Email...";
      const sent = await sendRealVerificationEmail(em, u, code);
      goBtn.disabled = false;
      goBtn.textContent = "Create Account & Send Code";

      if (!sent.ok) {
        return msg(banner, sent.reason, false);
      }

      renderVerifyCodeScreen({ username: u, email: em, password: p, code: code });
    }
  };

  const sw = el("p", "auth-sub");
  const lnk = el("span", "blue-link", isSignIn ? "Create one" : "Sign in");
  lnk.onclick = () => renderAuth(!isSignIn);
  sw.append(document.createTextNode(isSignIn ? "Don't have an account? " : "Already have an account? "), lnk);

  const bk = el("button", "btn", "Back to Feed"); bk.onclick = () => renderFeed();
  box.append(el("h2", "", isSignIn ? "SIGN IN" : "CREATE ACCOUNT"), el("p", "auth-sub", note || ""), banner, uIn);
  if (!isSignIn) {
    box.append(eIn, pw1.wrap, pw2.wrap);
  } else {
    box.append(pw1.wrap);
  }
  box.append(goBtn, sw, bk);
  main.appendChild(box);
}

function renderStudio(item, editingPub) {
  if (!currentUser) return renderAuth(true, "Sign in to open Code Studio.");
  main.innerHTML = "";
  let thumb = item && item.image ? item.image : "";
  let studioMode = item && item.isWebApp ? "webapp" : "game";

  const box = el("div", "studio-box");

  const tabsBar = el("div", "studio-tabs");
  const tabGame = el("button", "tab-btn" + (studioMode === "game" ? " active" : ""), "🎮 Studio Game");
  const tabWebApp = el("button", "tab-btn" + (studioMode === "webapp" ? " active" : ""), "🌐 Standalone Web App");
  tabsBar.append(tabGame, tabWebApp);

  const linkBar = el("div", "app-link-bar");
  linkBar.style.display = studioMode === "webapp" ? "flex" : "none";
  const linkDisplay = el("div", "app-link-code");
  const copyLinkBtn = el("button", "btn", "📋 Copy Link");
  const openAppBtn = el("button", "btn btn-green", "↗ Open App");
  linkBar.append(linkDisplay, copyLinkBtn, openAppBtn);

  const top = el("div", "studio-top");
  const left = el("div"); left.style.display = "flex"; left.style.flexDirection = "column"; left.style.gap = "8px"; left.style.flex = "1"; left.style.minWidth = "230px";
  const tIn = el("input", "input-box");
  tIn.placeholder = studioMode === "webapp" ? "Web App Name (e.g. Haunted Tracker)" : "Game Title";
  tIn.value = item ? item.title : "";
  left.append(tIn, createThumbWidget(thumb, (v) => { thumb = v; }));

  function updateLinkPreview() {
    const slug = slugifyAppName(tIn.value);
    linkDisplay.textContent = "horror.studios/" + slug + "/  (" + buildFullShareableUrl(slug) + ")";
  }
  updateLinkPreview();
  tIn.addEventListener("input", updateLinkPreview);

  copyLinkBtn.onclick = () => {
    const slug = slugifyAppName(tIn.value);
    const fullUrl = buildFullShareableUrl(slug);
    if (navigator.clipboard) navigator.clipboard.writeText(fullUrl);
    msg(stMsg, "Copied link: " + fullUrl, true);
  };

  openAppBtn.onclick = () => {
    const slug = slugifyAppName(tIn.value);
    const list = getItems();
    const exists = list.find((x) => x.kind === "code" && x.appSlug === slug);
    if (!exists) {
      msg(stMsg, "Click 'Publish Web App' first so your link goes live!", false);
      return;
    }
    window.location.hash = buildAppRoutePath(slug);
  };

  const acts = el("div", "nav-group");
  const bPlay = el("button", "btn btn-green", "▶");
  const bPause = el("button", "btn btn-amber", "⏸");
  const bSave = el("button", "btn", "💾 Save Draft");
  const bPub = el("button", "btn btn-red", editingPub ? "✓ Save Changes" : (studioMode === "webapp" ? "✓ Publish Web App" : "✓ Publish Game"));
  bPub.style.padding = "7px 14px";
  acts.append(bPlay, bPause, bSave, bPub);
  top.append(left, acts);

  function switchTab(newMode) {
    studioMode = newMode;
    tabGame.className = "tab-btn" + (studioMode === "game" ? " active" : "");
    tabWebApp.className = "tab-btn" + (studioMode === "webapp" ? " active" : "");
    linkBar.style.display = studioMode === "webapp" ? "flex" : "none";
    tIn.placeholder = studioMode === "webapp" ? "Web App Name (e.g. Haunted Tracker)" : "Game Title";
    if (!editingPub) {
      bPub.textContent = studioMode === "webapp" ? "✓ Publish Web App" : "✓ Publish Game";
    }
    updateLinkPreview();
  }

  tabGame.onclick = () => switchTab("game");
  tabWebApp.onclick = () => switchTab("webapp");

  const stMsg = el("div", "msg-banner"); stMsg.style.margin = "10px 16px 0 16px";
  const grid = el("div", "studio-grid");
  const cols = el("div", "editors-col");

  const hBox = el("textarea", "code-area lang-html"); hBox.value = item ? item.html : "";
  const cBox = el("textarea", "code-area lang-css"); cBox.value = item ? item.css : "";
  const jBox = el("textarea", "code-area lang-js"); jBox.value = item ? item.js : "";

  const d1 = el("div"); d1.append(el("label", "lang-label", "HTML"), hBox);
  const d2 = el("div"); d2.append(el("label", "lang-label", "CSS"), cBox);
  const d3 = el("div"); d3.append(el("label", "lang-label", "JavaScript"), jBox);
  cols.append(d1, d2, d3);

  const pCol = el("div");
  const pLbl = el("label", "lang-label", "Live Output");
  const ifr = el("iframe", "preview-frame"); ifr.setAttribute("sandbox", "allow-scripts allow-modals");
  pCol.append(pLbl, ifr);

  const run = () => { pLbl.textContent = "Live Output (Running)"; ifr.src = runDoc(hBox.value, cBox.value, jBox.value); };
  bPlay.onclick = run;
  bPause.onclick = () => { pLbl.textContent = "Live Output (Paused)"; ifr.src = pausedDoc(); };

  bSave.onclick = () => {
    const title = tIn.value.trim() || "Untitled Horror App";
    saveDraft({ id: Date.now(), title, isWebApp: studioMode === "webapp", image: thumb, html: hBox.value, css: cBox.value, js: jBox.value });
    msg(stMsg, "Saved draft!", true);
  };

  bPub.onclick = () => {
    const title = tIn.value.trim() || "Untitled Horror App";
    const isWebApp = studioMode === "webapp";
    const slug = slugifyAppName(title);
    const list = getItems();

    if (isWebApp) {
      const taken = list.find((x) => x.kind === "code" && x.appSlug === slug && (!item || x.id !== item.id));
      if (taken) {
        return msg(stMsg, "The link horror.studios/" + slug + "/ is already taken! Pick a different app name.", false);
      }
    }

    if (editingPub && item) {
      const f = list.find((x) => x.id === item.id);
      if (f) {
        f.title = title;
        f.isWebApp = isWebApp;
        f.appSlug = isWebApp ? slug : "";
        f.image = thumb;
        f.html = hBox.value;
        f.css = cBox.value;
        f.js = jBox.value;
      }
      saveItems(list);
      renderMine();
    } else {
      list.unshift({
        id: Date.now(),
        kind: "code",
        isWebApp: isWebApp,
        appSlug: isWebApp ? slug : "",
        title: title,
        image: thumb,
        author: currentUser,
        html: hBox.value,
        css: cBox.value,
        js: jBox.value,
        scaredBy: [],
        viewedBy: [],
        favoritedBy: [],
        comments: []
      });
      saveItems(list);
      if (isWebApp) {
        msg(stMsg, "Published! Your standalone link is ready: " + buildFullShareableUrl(slug), true);
      } else {
        renderFeed();
      }
    }
  };

  grid.append(cols, pCol);
  box.append(tabsBar, linkBar, top, stMsg, grid);
  main.appendChild(box);

  const drafts = getDrafts();
  if (drafts.length > 0) {
    const draftTitle = el("div", "section-title", "💾 Your Saved Code Drafts");
    draftTitle.style.marginTop = "24px";
    main.appendChild(draftTitle);

    const draftGrid = el("div", "grid");
    drafts.forEach((d) => {
      const card = el("div", "card");
      const banner = el("div", "card-banner");
      if (d.image) {
        const img = document.createElement("img"); img.className = "card-thumb-img"; img.src = d.image;
        banner.appendChild(img);
      } else {
        banner.textContent = (d.isWebApp ? "🌐 " : "⚡ ") + d.title;
      }
      const info = el("div", "card-info");
      info.append(el("div", "card-title", d.title), el("div", "card-sub", "Click to load into Code Studio"));
      card.append(banner, info);
      card.onclick = () => renderStudio(d, false);
      draftGrid.appendChild(card);
    });
    main.appendChild(draftGrid);
  }

  run();
}

function openPostModal(post, cb) {
  if (!currentUser) return renderAuth(true, "Sign in to post.");
  let thumb = post && post.image ? post.image : "";
  const ov = el("div", "modal-overlay");
  const card = el("div", "modal-card");
  const banner = el("div", "msg-banner");
  const tIn = el("input", "input-box"); tIn.placeholder = "Post Title"; tIn.value = post ? post.title : "";
  const bIn = el("textarea", "textarea-box"); bIn.placeholder = "Write your horror story..."; bIn.value = post ? post.body : "";
  const pub = el("button", "btn btn-red", post ? "Save Changes" : "Publish Post");

  pub.onclick = () => {
    const title = tIn.value.trim(), body = bIn.value.trim();
    if (!title || !body) return msg(banner, "Enter title and text.", false);
    const list = getItems();
    if (post) {
      const f = list.find((x) => x.id === post.id);
      if (f) { f.title = title; f.image = thumb; f.body = body; }
    } else {
      list.unshift({ id: Date.now(), kind: "post", title, image: thumb, body, author: currentUser, scaredBy: [], viewedBy: [], favoritedBy: [], comments: [] });
    }
    saveItems(list); ov.remove();
    if (cb) cb(); else renderFeed();
  };

  const can = el("button", "btn", "Cancel"); can.onclick = () => ov.remove();
  card.append(el("h2", "", post ? "EDIT POST" : "NEW POST"), banner, tIn, createThumbWidget(thumb, (v) => { thumb = v; }), bIn, pub, can);
  ov.appendChild(card); document.body.appendChild(ov);
}

function makeCard(it, canEdit) {
  norm(it);
  const card = el("div", "card");
  const isCode = it.kind === "code";
  const ban = el("div", "card-banner");
  if (it.image) {
    const img = document.createElement("img"); img.className = "card-thumb-img"; img.src = it.image;
    ban.appendChild(img);
  } else {
    ban.appendChild(el("span", "", (it.isWebApp ? "🌐 " : isCode ? "⚡ " : "👁️ ") + it.title));
  }
  const badgeLabel = it.isWebApp ? "WEB APP" : (isCode ? "GAME" : "POST");
  ban.appendChild(el("span", "type-badge", badgeLabel));

  const info = el("div", "card-info");
  const desc = it.isWebApp
    ? "🔗 horror.studios/" + it.appSlug + "/"
    : isCode
      ? "👁️ " + it.viewedBy.length + " views • ⭐ " + it.favoritedBy.length + " • 💬 " + it.comments.length
      : (it.body.length > 80 ? it.body.slice(0, 80) + "..." : it.body);

  const sub = el("div", "card-sub");
  if (canEdit) {
    const ed = el("button", "btn btn-green", "✏️ Edit");
    ed.onclick = (e) => { e.stopPropagation(); isCode ? renderStudio(it, true) : openPostModal(it, renderMine); };
    const dl = el("button", "btn", "🗑️"); dl.style.background = "#7f1d1d";
    dl.onclick = (e) => { e.stopPropagation(); saveItems(getItems().filter((x) => x.id !== it.id)); renderMine(); };
    sub.append(ed, dl);
  } else {
    const vk = viewerKey();
    const got = it.scaredBy.includes(vk);
    const sc = el("button", got ? "btn btn-active" : "btn", "💀 " + it.scaredBy.length);
    sc.onclick = (e) => {
      e.stopPropagation();
      const all = getItems(), t = all.find((x) => x.id === it.id);
      if (t) { norm(t); if (!t.scaredBy.includes(vk)) { t.scaredBy.push(vk); saveItems(all); renderFeed(); } }
    };
    sub.append(el("span", "", "by @" + it.author), sc);
  }

  info.append(el("div", "card-title", it.title), el("div", "card-desc", desc), sub);
  card.append(ban, info);
  card.onclick = () => {
    if (it.isWebApp && it.appSlug) {
      window.location.hash = buildAppRoutePath(it.appSlug);
    } else {
      renderView(it.id);
    }
  };
  return card;
}

function renderMine() {
  if (!currentUser) return renderAuth(true, "Sign in to see your creations.");
  main.innerHTML = "";
  const top = el("div", "reader-top"); top.style.marginBottom = "18px"; top.style.borderRadius = "10px"; top.style.border = "1px solid #59111b";
  const btns = el("div", "nav-group");
  const b1 = el("button", "btn btn-red", "⚡ New Game / App"); b1.style.padding = "7px 14px"; b1.onclick = () => renderStudio();
  const b2 = el("button", "btn", "+ New Post"); b2.onclick = () => openPostModal(null, renderMine);
  btns.append(b1, b2);
  top.append(el("h2", "", "🩸 MY CREATIONS (@" + currentUser + ")"), btns);
  main.appendChild(top);

  const mine = getItems().filter((x) => x.author && x.author.toLowerCase() === currentUser.toLowerCase());
  if (!mine.length) { main.appendChild(el("div", "empty-box", "No games, web apps, or posts yet.")); return; }
  const g = el("div", "grid");
  mine.forEach((it) => g.appendChild(makeCard(it, true)));
  main.appendChild(g);
}

function renderFeed() {
  main.innerHTML = "";
  const hero = el("section", "hero");
  const row = el("div", "nav-group"); row.style.justifyContent = "center";
  const b1 = el("button", "btn btn-red", "⚡ Open Code Studio"); b1.onclick = () => needAuth(() => renderStudio());
  const b2 = el("button", "btn", "+ Write Horror Post"); b2.style.padding = "10px 18px"; b2.onclick = () => needAuth(() => openPostModal());
  row.append(b1, b2);
  hero.append(el("h1", "", currentUser ? "WELCOME BACK, @" + currentUser.toUpperCase() : "HORROR STUDIOS"), el("p", "", "Build horror web games or standalone web apps in Code Studio, or share dark stories with the community."), row);
  main.appendChild(hero);
  main.appendChild(el("div", "section-title", "🩸 Community Creations & Posts"));

  const items = getItems();
  if (!items.length) { main.appendChild(el("div", "empty-box", "Nothing published yet.")); return; }
  const g = el("div", "grid");
  items.forEach((it) => g.appendChild(makeCard(it, false)));
  main.appendChild(g);
}

function renderView(id) {
  const all = getItems();
  const it = all.find((x) => x.id === id);
  if (!it) return renderFeed();
  norm(it);
  main.innerHTML = "";

  const box = el("div", "reader-box");
  const top = el("div", "reader-top");
  const left = el("div", "nav-group");
  const ttl = el("strong", "", it.title); ttl.style.fontSize = "18px"; ttl.style.color = "#ff4d61";
  left.append(ttl, el("span", "", "by @" + it.author));

  const right = el("div", "nav-group");
  const viewsPill = el("span", "stat-pill", "👁️ Views: " + it.viewedBy.length);

  if (it.kind === "code") {
    const vk = viewerKey();
    if (!it.viewedBy.includes(vk)) { it.viewedBy.push(vk); saveItems(all); }
    viewsPill.textContent = "👁️ Views: " + it.viewedBy.length;

    const pBtn = el("button", "btn btn-green", "▶");
    const sBtn = el("button", "btn btn-amber", "⏸");
    right.append(pBtn, sBtn);
    if (it.isWebApp && it.appSlug) {
      const fullBtn = el("button", "btn", "🌐 Fullscreen");
      fullBtn.onclick = () => { window.location.hash = buildAppRoutePath(it.appSlug); };
      right.appendChild(fullBtn);
    }
    if (currentUser && it.author.toLowerCase() === currentUser.toLowerCase()) {
      const ed = el("button", "btn", "✏️ Edit"); ed.onclick = () => renderStudio(it, true); right.appendChild(ed);
    }
    const bk = el("button", "btn", "Back"); bk.style.background = "#8b0000"; bk.onclick = () => renderFeed();
    right.appendChild(bk);
    top.append(left, right);
    box.appendChild(top);

    const wrap = el("div"); wrap.style.padding = "16px";
    const ifr = el("iframe", "preview-frame"); ifr.setAttribute("sandbox", "allow-scripts allow-modals");
    ifr.src = runDoc(it.html, it.css, it.js);
    pBtn.onclick = () => {
      const cur = getItems(), f = cur.find((x) => x.id === id);
      if (f) { norm(f); if (!f.viewedBy.includes(vk)) { f.viewedBy.push(vk); saveItems(cur); } viewsPill.textContent = "👁️ Views: " + f.viewedBy.length; }
      ifr.src = runDoc(it.html, it.css, it.js);
    };
    sBtn.onclick = () => { ifr.src = pausedDoc(); };
    wrap.appendChild(ifr);
    box.appendChild(wrap);
  } else {
    if (currentUser && it.author.toLowerCase() === currentUser.toLowerCase()) {
      const ed = el("button", "btn", "✏️ Edit"); ed.onclick = () => openPostModal(it, () => renderView(id)); right.appendChild(ed);
    }
    const bk = el("button", "btn", "Back"); bk.style.background = "#8b0000"; bk.onclick = () => renderFeed();
    right.appendChild(bk);
    top.append(left, right);
    box.appendChild(top);
    if (it.image) { const im = document.createElement("img"); im.className = "post-cover-img"; im.src = it.image; box.appendChild(im); }
    box.appendChild(el("div", "reader-body", it.body));
  }

  const bar = el("div", "stats-bar");
  if (it.kind === "code") bar.appendChild(viewsPill);

  const vk = viewerKey();
  const scBtn = el("button", it.scaredBy.includes(vk) ? "btn btn-active" : "btn", "💀 " + it.scaredBy.length);
  scBtn.onclick = () => {
    const cur = getItems(), f = cur.find((x) => x.id === id);
    if (f) { norm(f); if (!f.scaredBy.includes(vk)) { f.scaredBy.push(vk); saveItems(cur); scBtn.className = "btn btn-active"; scBtn.textContent = "💀 " + f.scaredBy.length; } }
  };

  const notice = el("div", "msg-banner");
  const isFav = currentUser && it.favoritedBy.includes(currentUser.toLowerCase());
  const favBtn = el("button", isFav ? "btn btn-fav-active" : "btn", (isFav ? "⭐ Favorited (" : "☆ Favorite (") + it.favoritedBy.length + ")");
  favBtn.onclick = () => {
    if (!currentUser) return msg(notice, "Sign in to favorite.", false);
    const cur = getItems(), f = cur.find((x) => x.id === id);
    if (!f) return;
    norm(f);
    const uk = currentUser.toLowerCase(), idx = f.favoritedBy.indexOf(uk);
    if (idx === -1) f.favoritedBy.push(uk); else f.favoritedBy.splice(idx, 1);
    saveItems(cur);
    const now = f.favoritedBy.includes(uk);
    favBtn.className = now ? "btn btn-fav-active" : "btn";
    favBtn.textContent = (now ? "⭐ Favorited (" : "☆ Favorite (") + f.favoritedBy.length + ")";
  };

  bar.append(scBtn, favBtn);
  box.appendChild(bar);

  const cSec = el("div", "comments-section");
  const cForm = el("div", "comment-form");
  const cIn = el("input", "input-box"); cIn.style.flex = "1";
  cIn.placeholder = currentUser ? "Comment as @" + currentUser + "..." : "Sign in to comment...";
  const cBtn = el("button", "btn btn-red", "Post"); cBtn.style.padding = "8px 14px";
  cBtn.onclick = () => {
    if (!currentUser) return msg(notice, "Sign in to comment.", false);
    const txt = cIn.value.trim();
    if (!txt) return;
    const cur = getItems(), f = cur.find((x) => x.id === id);
    if (f) { norm(f); f.comments.unshift({ author: currentUser, text: txt, time: new Date().toLocaleDateString() }); saveItems(cur); renderView(id); }
  };
  cForm.append(cIn, cBtn);
  cSec.append(el("div", "section-title", "💬 Comments (" + it.comments.length + ")"), notice, cForm);

  it.comments.forEach((c) => {
    const cc = el("div", "comment-card");
    cc.append(el("div", "comment-meta", "@" + c.author + " • " + (c.time || "")), el("div", "comment-text", c.text));
    cSec.appendChild(cc);
  });

  box.appendChild(cSec);
  main.appendChild(box);
}

refreshNav();
if (!checkRoute()) {
  renderFeed();
}
