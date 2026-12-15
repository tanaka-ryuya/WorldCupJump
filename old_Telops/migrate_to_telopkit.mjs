// old_Telops (Inkscape SVG テロップ) -> telopkit spec 変換スクリプト
//
//   node old_Telops/migrate_to_telopkit.mjs specs   … .telopkit/specs/<Telop>.mjs と画像を生成
//   node old_Telops/migrate_to_telopkit.mjs libs    … push 後、旧 img フォルダ (国旗・顔写真ライブラリ含む) を
//                                                     新テロップの img/ に足りない分だけコピー
//
// 座標: 旧 SVG は viewBox 508mm x 285.75mm -> 1920 x 1080px。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OLD = path.join(HERE, "worldcupjump");
const PROJECT = path.resolve(HERE, "..");
const SPECS = path.join(PROJECT, ".telopkit", "specs");
const K = 1920 / 508;
const BASELINE = 0.93; // Noto Sans JP: 箱の上端からベースラインまで (em)。プレイヤーで実測

// 手で作り直したテロップ (specs を再生成しても上書きしない)
const HAND_MADE = ["Ranking1st", "Ranking2nd", "Top3", "OneShotResult1st", "OneShotResult2nd", "ToTop"];
// 参考スクショだけのテロップ: 個別には作らず「参考スクショ」1つにまとめる
const REFERENCE = ["minirank", "OneShot1stImage", "Oneshot1stLast", "Oneshot1stLastImage", "Oneshot2ndLast",
  "OneShotStart2ndImage", "Result1st", "Result1stLast", "Result2nd", "WCrank1", "WCJUMPImage"];
const REFERENCE_TELOP = "参考スクショ";
// 旧データで非表示だったものは表示にする。ただしデータの受け皿で、表示すると文字が出てしまうものは除く
const KEEP_HIDDEN = { OneShotStart1st: ["text11"], OneShotStart2nd: ["text12"] };

// ---------- 旧 JS の独自ロジックを置き換えるルール ----------
// showIf: 旧 JS が display を切り替えていた要素 (id)
const SHOW_IF = {
  OneShotStart1st: { g14: { key: "comment", op: "not_empty" } },
  OneShotStart1stFace: { g23: { key: "comment", op: "not_empty" } },
  OneShotStart2nd: {},
  OneShotStart2ndFace: {},
};
// 旧 JS で offset キーが "offset" のとき全体を 46px 下げていたテロップ
const OFFSET_TELOPS = ["OneShotStart1st", "OneShotStart2nd"];
// 旧 CSS の In/Out (0s 以外のもの)
const CSS_ANIM = {
  Safety95percent: { cls: "mig-root", css: `
#player-container.in_animation .mig-root { transform-box: view-box; transform-origin: 960px 540px; animation: migSwashIn 1s ease both; }
#player-container.out_animation .mig-root { transform-box: view-box; transform-origin: 960px 540px; animation: migSwashOut 1s ease both; }
@keyframes migSwashIn { 0% { opacity: 0; scale: 0; } 90% { opacity: 1; scale: 0.9; } 100% { opacity: 1; scale: 1; } }
@keyframes migSwashOut { 0% { opacity: 1; scale: 1; } 80% { opacity: 1; scale: 0.9; } 100% { opacity: 0; scale: 0; } }
` },
};
// 条件表示の確認用プレビューデータ
const SAMPLES = {
  OneShotStart1st: [{ comment: "", offset: "" }],
  OneShotStart1stFace: [{ comment: "" }],
};
const EXTRA_CLASS = {};

// ---------- XML ----------
const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) =>
  e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);
function parseXML(src) {
  const root = { tag: "#root", attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<(\/?)([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*"[^"]*")*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(src))) {
    const top = stack[stack.length - 1];
    if (m[6] !== undefined) { top.children.push({ tag: "#text", text: decode(m[6]) }); continue; }
    if (m[1] !== undefined) { top.children.push({ tag: "#text", text: m[1] }); continue; }
    if (!m[3]) continue;
    if (m[2]) { stack.pop(); continue; }
    const attrs = {};
    for (const a of m[4].matchAll(/([\w:.-]+)\s*=\s*"([^"]*)"/g)) attrs[a[1]] = decode(a[2]);
    const el = { tag: m[3], attrs, children: [] };
    top.children.push(el);
    if (!m[5]) stack.push(el);
  }
  return root;
}
const styleOf = (el) => Object.fromEntries((el.attrs.style || "").split(";").map((s) => s.split(":").map((x) => x.trim())).filter((p) => p[0]));
const textOf = (el) => el.children.map((c) => (c.tag === "#text" ? c.text : textOf(c))).join("");

// ---------- 行列 [a,b,c,d,e,f] ----------
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const apply = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function parseTransform(t) {
  let m = [1, 0, 0, 1, 0, 0];
  for (const [, fn, args] of (t || "").matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
    const v = args.split(/[\s,]+/).filter(Boolean).map(Number);
    let n;
    if (fn === "matrix") n = v;
    else if (fn === "translate") n = [1, 0, 0, 1, v[0], v[1] || 0];
    else if (fn === "scale") n = [v[0], 0, 0, v[1] ?? v[0], 0, 0];
    else { console.warn("  ! unsupported transform", fn); continue; }
    m = mul(m, n);
  }
  return m;
}

// ---------- 色 ----------
const hex2 = (n) => Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0");
function color(c, op = 1) {
  if (!c || c === "none") return null;
  let h = c.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(h)) h = "#" + [...h.slice(1)].map((x) => x + x).join("");
  if (!/^#[0-9a-f]{6}$/.test(h)) { console.warn("  ! color", c); return null; }
  return op >= 0.999 ? h : h + hex2(op);
}

// ---------- 文字幅の概算 (em) ----------
function estWidth(s, px, bold) {
  let w = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c >= 0xff61 && c <= 0xff9f) w += 0.5;
    else if (c >= 0x2e80) w += 1;
    else if (ch === " ") w += 0.25;
    else if (/[.,:;'!|]/.test(ch)) w += 0.3;
    else if (/[0-9]/.test(ch)) w += 0.57;
    else if (/[A-Z]/.test(ch)) w += 0.68;
    else w += 0.55;
  }
  return w * px * (bold ? 1.03 : 1);
}

const r1 = (n) => Math.round(n * 10) / 10;
const r3 = (n) => Math.round(n * 1000) / 1000;

// ---------- 1 テロップ変換 ----------
function convert(name) {
  const dir = path.join(OLD, name);
  const svg = parseXML(fs.readFileSync(path.join(dir, name + ".svg"), "utf8"));
  const svgEl = svg.children.find((c) => c.tag === "svg");
  const byId = {};
  const walk = (el) => { if (el.attrs?.id) byId[el.attrs.id] = el; el.children?.forEach(walk); };
  walk(svgEl);
  const assetDir = path.join(SPECS, "assets", name);
  const usedImages = new Set();
  const warn = [];
  const fitRects = new Set();
  (function findFit(el) { if (el.attrs?.["scale-fit"]) fitRects.add(el.attrs["scale-fit"]); if (el.attrs?.["font-fit"]) fitRects.add(el.attrs["font-fit"]); el.children?.forEach(findFit); })(svgEl);

  const showIf = SHOW_IF[name] || {};
  const extraClass = EXTRA_CLASS[name] || {};
  const nameOf = (el) => el.attrs["inkscape:label"] || el.attrs.id;
  const common = (el, st) => {
    const o = { name: nameOf(el) };
    if (st.display === "none" && (KEEP_HIDDEN[name] || []).includes(el.attrs.id)) o.visible = false;
    const op = st.opacity !== undefined ? +st.opacity : el.attrs.opacity !== undefined ? +el.attrs.opacity : 1;
    if (op < 1) o.opacity = r3(op);
    if (showIf[el.attrs.id]) o.showIf = showIf[el.attrs.id];
    if (el.attrs.class || extraClass[el.attrs.id]) o.class = [el.attrs.class, extraClass[el.attrs.id]].filter(Boolean).join(" ");
    return o;
  };

  function imageNode(el, M, st) {
    const href = el.attrs["xlink:href"] || el.attrs.href;
    const file = path.join(dir, href);
    if (!fs.existsSync(file)) { warn.push(`image missing: ${href}`); return null; }
    usedImages.add(href);
    const x = +el.attrs.x || 0, y = +el.attrs.y || 0, w = +el.attrs.width, h = +el.attrs.height;
    const [x0, y0] = apply(M, x, y), [x1, y1] = apply(M, x + w, y + h);
    const n = { type: "image", ...common(el, st), src: "assets/" + name + "/" + href.replace(/\\/g, "/"),
      x: r1(Math.min(x0, x1)), y: r1(Math.min(y0, y1)), w: r1(Math.abs(x1 - x0)), h: r1(Math.abs(y1 - y0)) };
    const par = el.attrs.preserveAspectRatio || "xMidYMid";
    if (par !== "none") n.fit = /slice/.test(par) ? "cover" : "contain";
    const key = el.attrs["key-exp"];
    if (key) n.key = key;
    return n;
  }

  function gradientPaint(id, M, rx, rw) {
    let g = byId[id];
    const own = g;
    while (g && !g.children.some((c) => c.tag === "stop") && g.attrs["xlink:href"]) g = byId[g.attrs["xlink:href"].slice(1)];
    if (!g) return null;
    const stops = g.children.filter((c) => c.tag === "stop").map((s) => {
      const st = styleOf(s);
      return [+s.attrs.offset, color(st["stop-color"] || "#000", st["stop-opacity"] !== undefined ? +st["stop-opacity"] : 1)];
    });
    const GT = parseTransform(own.attrs.gradientTransform);
    const [gx1] = apply(M, ...apply(GT, +own.attrs.x1, +own.attrs.y1));
    const [gx2] = apply(M, ...apply(GT, +own.attrs.x2, +own.attrs.y2));
    // 横方向グラデーションのみ (旧データはすべて水平)
    const conv = stops.map(([o, c]) => [r3(Math.max(0, Math.min(1, (gx1 + o * (gx2 - gx1) - rx) / rw))), c]);
    return { angle: 0, stops: conv }; // telopkit: angle 0 = 左→右
  }

  function rectNode(el, M, st) {
    if (fitRects.has(el.attrs.id)) return null; // 旧 scale-fit 用の枠
    const fillRaw = st.fill ?? el.attrs.fill ?? "#000000";
    const x = +el.attrs.x || 0, y = +el.attrs.y || 0, w = +el.attrs.width, h = +el.attrs.height;
    const [x0, y0] = apply(M, x, y), [x1, y1] = apply(M, x + w, y + h);
    const X = Math.min(x0, x1), W = Math.abs(x1 - x0);
    let fill;
    if (/^url\(/.test(fillRaw)) fill = gradientPaint(fillRaw.slice(5, -1), M, X, W);
    else fill = color(fillRaw, st["fill-opacity"] !== undefined ? +st["fill-opacity"] : 1);
    const sop = st["stroke-opacity"] !== undefined ? +st["stroke-opacity"] : 1;
    const stroke = st.stroke && st.stroke !== "none" && sop > 0.05
      ? { color: color(st.stroke, sop), width: r1((+st["stroke-width"] || 1) * K) } : null;
    if (!fill && !stroke) return null;
    const n = { type: "rect", ...common(el, st), x: r1(X), y: r1(Math.min(y0, y1)), w: r1(W), h: r1(Math.abs(y1 - y0)), fill: fill || null };
    if (stroke) n.stroke = stroke;
    return n;
  }

  function textNode(el, M, inherited) {
    const tspans = el.children.filter((c) => c.tag === "tspan");
    if (tspans.length > 1) warn.push(`multi-line text ${el.attrs.id}: only first line kept`);
    const ts = tspans[0] || el;
    const st = { ...inherited, ...styleOf(el) };
    const tst = { ...st, ...(ts !== el ? styleOf(ts) : {}) };
    delete tst.display; // display は text 要素の値を使う
    const content = textOf(ts);
    let tx = ts.attrs.x !== undefined ? +ts.attrs.x : +el.attrs.x;
    let ty = ts.attrs.y !== undefined ? +ts.attrs.y : +el.attrs.y;
    if (tx === 0 && ty === 0) { tx = +el.attrs.x || 0; ty = +el.attrs.y || 0; }
    const TM = mul(M, parseTransform(el.attrs.transform));
    const sx = TM[0] / K, sy = TM[3] / K;
    if (Math.abs(TM[1]) > 1e-6 || Math.abs(TM[2]) > 1e-6) warn.push(`rotated text ${el.attrs.id} (ignored rotation)`);
    const [px, py] = apply(TM, tx, ty);
    const fs_ = parseFloat(tst["font-size"]) * K;
    const bold = /bold|[6-9]00/.test(tst["font-weight"] || "");
    const anchor = tst["text-anchor"] || "start";
    const key = ts.attrs["key-exp"] || el.attrs["key-exp"];
    const est = estWidth(content || "0000", fs_, bold);
    let w = key ? Math.max(est * 1.5, est + fs_ * 2) : est * 1.15 + fs_ * 0.3;
    let fit = key ? "shrink_x" : "none";
    let boxLeft = null; // px (画面座標)
    const fitId = el.attrs["scale-fit"] || el.attrs["font-fit"];
    if (fitId && byId[fitId]) {
      const r = byId[fitId];
      const [rx0] = apply(M, +r.attrs.x, +r.attrs.y), [rx1] = apply(M, +r.attrs.x + +r.attrs.width, 0);
      const right = Math.max(rx0, rx1);
      if (anchor === "start") { w = (right - px) / sx; }
      else { boxLeft = Math.min(rx0, rx1); w = (right - boxLeft) / sx; }
      fit = "shrink_x";
    }
    const align = anchor === "middle" ? "center" : anchor === "end" ? "right" : "left";
    let x = boxLeft ?? (align === "left" ? px : align === "center" ? px - (w / 2) * sx : px - w * sx);
    const fillOp = tst["fill-opacity"] !== undefined ? +tst["fill-opacity"] : 1;
    const n = {
      type: "text", ...common(el, st), text: content,
      x: r1(x), y: r1(py - BASELINE * fs_ * sy), w: r1(w), h: r1(fs_ * 1.45),
      font: (tst["font-family"] || "Noto Sans JP").replace(/['"]/g, "").split(",")[0].trim(),
      size: r1(fs_), weight: bold ? "bold" : "normal", align, fit,
      fill: color(tst.fill || "#000000", fillOp),
    };
    if (boxLeft !== null) n.align = align; // 枠内寄せ
    if (key) n.key = key;
    const ls = parseFloat(tst["letter-spacing"]);
    if (ls) n.letterSpacing = r1(ls * K);
    const sop = tst["stroke-opacity"] !== undefined ? +tst["stroke-opacity"] : 1;
    if (tst.stroke && tst.stroke !== "none" && sop > 0.05) {
      const sw = (parseFloat(tst["stroke-width"]) || 1) * K / 2; // SVG は中心振り分け
      if (sw >= 0.1) n.stroke = { color: color(tst.stroke, sop * (tst["stroke-opacity"] === undefined ? fillOp : 1)), width: r3(sw) };
    }
    if (Math.abs(sx - 1) > 0.001 || Math.abs(sy - 1) > 0.001) n.scale = [r3(sx), r3(sy)];
    return n;
  }

  function convertChildren(el, M, inherited) {
    const out = [];
    for (const c of el.children) {
      if (!c.attrs) continue;
      const st = styleOf(c);
      const CM = mul(M, c.tag === "text" ? [1, 0, 0, 1, 0, 0] : parseTransform(c.attrs.transform));
      let n = null;
      if (c.tag === "g") {
        const kids = convertChildren(c, CM, inherited);
        n = { type: "group", ...common(c, st), children: kids };
      } else if (c.tag === "image") n = imageNode(c, CM, st);
      else if (c.tag === "rect") n = rectNode(c, CM, st);
      else if (c.tag === "text") n = textNode(c, M, inherited);
      else if (!["defs", "sodipodi:namedview", "metadata"].includes(c.tag)) warn.push(`skipped <${c.tag}>`);
      if (n) out.push(n);
    }
    return out; // SVG も telopkit も後ろが前面
  }

  const M0 = [K, 0, 0, K, 0, 0];
  const layer = svgEl.children.find((c) => c.tag === "g" && c.attrs["inkscape:groupmode"] === "layer");
  const lst = styleOf(layer);
  let children = convertChildren(layer, mul(M0, parseTransform(layer.attrs.transform)), {});
  const anim = CSS_ANIM[name];
  const rootGroup = { type: "group", name: nameOf(layer), children };
  if (anim) rootGroup.class = anim.cls;
  let top = rootGroup;
  if (OFFSET_TELOPS.includes(name)) {
    // offset キーが "offset" のとき全体を 46px 下げる: 位置違いの 2 つを showIf で切り替え
    const shifted = JSON.parse(JSON.stringify(rootGroup));
    shifted.name = rootGroup.name + "_offset";
    shifted.y = 46;
    shifted.showIf = { key: "offset", op: "equals", value: "offset" };
    const normal = { ...rootGroup, showIf: { key: "offset", op: "not_equals", value: "offset" } };
    top = [shifted, normal];
  }
  // 画像を spec のそばへコピー (img フォルダ全体)
  fs.rmSync(assetDir, { recursive: true, force: true });
  fs.mkdirSync(assetDir, { recursive: true });
  if (fs.existsSync(path.join(dir, "img"))) fs.cpSync(path.join(dir, "img"), path.join(assetDir, "img"), { recursive: true });
  const telop = { name, children: Array.isArray(top) ? top : [top] };
  if (anim) telop.css = anim.css;
  const oldJson = JSON.parse(fs.readFileSync(path.join(dir, name + ".json"), "utf8") || "{}");
  return { telop, warn, oldJson };
}

// ---------- 参考スクショ (まとめ) ----------
// PNG / JPEG の縦横 (依存なしで読む)
function imageSize(file) {
  const b = fs.readFileSync(file);
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) return null;
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  return null;
}
const isFullScreen = (file) => { const s = imageSize(file); return !!s && s[0] >= 1280 && Math.abs(s[0] / s[1] - 16 / 9) < 0.05; };
function writeReferenceSpec() {
  const assetDir = path.join(SPECS, "assets", REFERENCE_TELOP, "img");
  fs.rmSync(path.dirname(assetDir), { recursive: true, force: true });
  fs.mkdirSync(assetDir, { recursive: true });
  const seen = new Map(); // 中身 -> 保存名
  const usedNames = new Set();
  const groups = [];
  let keyed = null;
  for (const name of REFERENCE) {
    const dir = path.join(OLD, name, "img");
    const svg = fs.readFileSync(path.join(OLD, name, name + ".svg"), "utf8");
    const used = [...svg.matchAll(/xlink:href="img\/([^"]+)"/g)].map((m) => m[1]);
    // 実際に使われていた画像を先に、フォルダの残りを後に
    // 部品画像 (帯やパーツ) は除き、16:9 の全画面画像だけ
    const files = [...new Set([...used, ...fs.readdirSync(dir).filter((f) => /\.(png|jpe?g)$/i.test(f) && isFullScreen(path.join(dir, f)))])];
    const kids = [];
    for (const f of files) {
      const buf = fs.readFileSync(path.join(dir, f));
      const sig = buf.length + ":" + buf.subarray(0, 4096).toString("base64") + buf.subarray(-4096).toString("base64");
      let saved = seen.get(sig);
      if (!saved) {
        saved = f;
        for (let n = 2; usedNames.has(saved); n++) saved = f.replace(/(\.\w+)$/, `_${n}$1`);
        usedNames.add(saved);
        fs.copyFileSync(path.join(dir, f), path.join(assetDir, saved));
        seen.set(sig, saved);
      } else if (kids.some((k) => k.src.endsWith("/" + saved))) continue;
      kids.push({ type: "image", name: f.replace(/\.\w+$/, ""), src: `assets/${REFERENCE_TELOP}/img/${saved}`, x: 0, y: 0, w: 1920, h: 1080 });
      if (name === "WCJUMPImage" && f === used[0] && !keyed)
        keyed = { type: "image", name: "WCJUMPImage（キーで切替）", key: "imageadress", src: `assets/${REFERENCE_TELOP}/img/${saved}`, x: 0, y: 0, w: 1920, h: 1080 };
    }
    groups.push({ type: "group", name, children: kids });
  }
  if (keyed) groups.push({ type: "group", name: "WCJUMPImage（キーで切替）", children: [keyed] });
  const spec = `// 旧テロップの参考スクショ (${REFERENCE.join(", ")}) を1つにまとめたもの。migrate_to_telopkit.mjs で生成\n` +
    `// 元のテロップごとにグループ。WCJUMPImage の imageadress キーで画像を切り替える機能は最後のグループに残した\n` +
    `export default ${JSON.stringify({ telops: [{ name: REFERENCE_TELOP, children: groups }] }, null, 2)};\n`;
  fs.writeFileSync(path.join(SPECS, REFERENCE_TELOP + ".mjs"), spec);
  console.log(REFERENCE_TELOP, groups.map((g) => `${g.name}:${g.children.length}`).join(" "), `files:${usedNames.size}`);
}

// ---------- main ----------
const cmd = process.argv[2];
const names = fs.readdirSync(OLD).filter((d) => fs.existsSync(path.join(OLD, d, d + ".svg")));
if (cmd === "specs") {
  fs.mkdirSync(SPECS, { recursive: true });
  for (const name of names) {
    if (HAND_MADE.includes(name)) { console.log(name, "(hand-made spec, skipped)"); continue; }
    if (REFERENCE.includes(name)) continue;
    const { telop, warn, oldJson } = convert(name);
    const spec = `// 旧テロップ old_Telops/worldcupjump/${name} から migrate_to_telopkit.mjs で生成\n` +
      `export default ${JSON.stringify({ telops: [telop], ...(SAMPLES[name] ? { samples: { [name]: SAMPLES[name] } } : {}) }, null, 2)};\n`;
    fs.writeFileSync(path.join(SPECS, name + ".mjs"), spec);
    fs.writeFileSync(path.join(SPECS, "assets", name, "_old_sample.json"), JSON.stringify(oldJson, null, 2));
    console.log(name, warn.length ? warn : "");
  }
  writeReferenceSpec();
} else if (cmd === "libs") {
  let n = 0;
  for (const name of names) {
    const dst = path.join(PROJECT, name, "img");
    if (!fs.existsSync(path.join(PROJECT, name))) continue;
    const copy = (from, to) => {
      for (const e of fs.readdirSync(from, { withFileTypes: true })) {
        const s = path.join(from, e.name), d = path.join(to, e.name);
        if (e.isDirectory()) copy(s, d);
        else if (!fs.existsSync(d)) { fs.mkdirSync(to, { recursive: true }); fs.copyFileSync(s, d); n++; }
      }
    };
    if (fs.existsSync(path.join(OLD, name, "img"))) copy(path.join(OLD, name, "img"), dst);
  }
  console.log(`copied ${n} image files`);
} else {
  console.log("usage: node old_Telops/migrate_to_telopkit.mjs specs | libs");
}
