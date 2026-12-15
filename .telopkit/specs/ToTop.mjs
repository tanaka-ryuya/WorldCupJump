// ToTop: To Beat (トップに並ぶのに必要な距離) と風
// 旧テロップは APNG の吹き流し + グラデーション矩形4枚 + 左右マスク2枚で風向きを出していたが、
// CSS で流れる風の筋に作り直した。
//   wind > 0 (右から吹く風): 筋が右から左へ流れる
//   wind < 0 (左から吹く風): 筋が左から右へ流れる
//   0・空・数値でない: 無風 (何も流れない)
// 風の速さとジャンパーのゆれはダッシュボードのスライダーで調整できる。In/Out はダッシュボードで変更可。
import { img } from "./_wcj.mjs";

const A = "assets/ToTop/img/";
const BOX = { x: 1499.3, y: 165.1, w: 368.4, h: 103.2 };
const STREAK_AREA = { x: BOX.x + 2, y: 168, w: BOX.w - 4, h: 60 }; // 上段 (To Beat の行より上)

const label = (o) => ({ type: "text", font: "Noto Sans JP", weight: "normal", size: 24, h: 35, fill: "#ffffff", fit: "none", ...o });

// 風の筋: [y, 長さ, 太さ, 周期の倍率, 開始のずれ(周期に対する割合)]
const STREAKS = [
  [176, 110, 3, 1.00, 0.00],
  [184, 70, 2, 0.85, 0.55],
  [193, 130, 4, 1.10, 0.25],
  [202, 80, 2, 0.90, 0.80],
  [210, 120, 3, 1.05, 0.40],
  [219, 60, 2, 0.80, 0.10],
];
const CENTER_X = 1683 - 60; // 筋の基準位置 (箱の中央あたり)。CSS で左右に流す

// 筋は進む向きの先端が明るく、後ろに尾を引く (angle 0 = 左→右)
const HEAD_LEFT = [[0, "#ffffffe6"], [0.25, "#ffffffb0"], [1, "#ffffff00"]];
const HEAD_RIGHT = [[0, "#ffffff00"], [0.75, "#ffffffb0"], [1, "#ffffffe6"]];

const windGroup = (name, cls, showIf, stops) => ({
  type: "group", name, class: cls, showIf,
  clip: STREAK_AREA,
  children: STREAKS.map(([y, len, th], i) => ({
    type: "rect", name: `筋${i + 1}`, class: `ws ws${i + 1}`,
    x: CENTER_X, y, w: len, h: th, radius: th / 2,
    fill: { angle: 0, stops },
  })),
});

const BASE = 1.6; // 筋が箱を横切る秒数 (速さ 1 のとき)
const css = `
/* @param --wind-speed number 0.2..4 step 0.1 風の筋の速さ */
/* @param --jump-bob-speed number 0.1..4 step 0.1 ジャンパーのゆれの速さ */
:root { --wind-speed: 1; --jump-bob-speed: 1; }
#player-container .wind-rtl .ws { animation: windRtl calc(${BASE}s / var(--wind-speed)) linear infinite; }
#player-container .wind-ltr .ws { animation: windLtr calc(${BASE}s / var(--wind-speed)) linear infinite; }
${STREAKS.map(([, , , k, ofs], i) => `#player-container .ws${i + 1} { animation-duration: calc(${(BASE * k).toFixed(2)}s / var(--wind-speed)) !important; animation-delay: calc(${(-BASE * k * ofs).toFixed(2)}s / var(--wind-speed)) !important; }`).join("\n")}
@keyframes windRtl {
  0%   { translate: 260px 0; opacity: 0; }
  15%  { opacity: 1; }
  85%  { opacity: 1; }
  100% { translate: -260px 0; opacity: 0; }
}
@keyframes windLtr {
  0%   { translate: -260px 0; opacity: 0; }
  15%  { opacity: 1; }
  85%  { opacity: 1; }
  100% { translate: 260px 0; opacity: 0; }
}
#player-container .jump-bob { animation: jumpBob calc(2.1s / var(--jump-bob-speed)) ease-in-out infinite; }
@keyframes jumpBob { 0%, 100% { translate: 0 -5.6px; } 50% { translate: 0 5.6px; } }
`;

export default {
  telops: [{
    name: "ToTop",
    anim: {
      in: [{ effect: "slide", dir: "right", distance: 60, duration: 0.4 }],
      out: [{ effect: "slide", dir: "right", distance: 60, duration: 0.3 }],
    },
    css,
    children: [
      { type: "rect", name: "背景", ...BOX, fill: "#000000" },
      windGroup("風（右から）", "wind-rtl", "Number(wind) > 0", HEAD_LEFT),
      windGroup("風（左から）", "wind-ltr", "Number(wind) < 0", HEAD_RIGHT),
      img(A + "jump.png", { name: "ジャンパー", class: "jump-bob", x: 1637.5, y: 142.4, w: 109.8, h: 109.8, fit: "contain" }),
      label({ name: "To Beat", text: "To Beat", x: 1537.1, y: 229.2, w: 112.4, align: "center" }),
      label({ name: "to_top_distance", key: "to_top_distance", text: "131.5", x: 1623, y: 231.9, w: 109.9, align: "right", fit: "shrink_x" }),
      label({ name: "m", text: "m", x: 1743.8, y: 232.1, w: 22.4, align: "center" }),
      { type: "rect", name: "区切り", x: 1781, y: 228, w: 5, h: 36.5, fill: "#ffffff" },
      img(A + "glay_signal.png", { name: "signal", key: "signal", x: 1804.3, y: 228.6, w: 37.8, h: 34.8, fit: "contain" }),
      // 旧データで非表示だった風の値 (箱の下)
      {
        type: "group", name: "風の値",
        children: [
          label({ name: "wind文字", text: "wind", x: 1580.1, y: 267.2, w: 67.9, align: "right", fill: "#000000" }),
          label({ name: "wind", key: "wind", text: "+3.0", x: 1609.2, y: 268.2, w: 95.8, align: "right", fit: "shrink_x", fill: "#000000" }),
        ],
      },
    ],
  }],
  samples: { ToTop: [{ wind: "-2.0" }, { wind: "0.0" }, { wind: "" }] },
};
