// OneShotResult1st / 2nd 共通: ジャッジ欄 (A〜E)、WIND、GATE (テロップではない)
import { txt, img, WHITE, strikeIf } from "./_wcj.mjs";

// A: 画像フォルダ ("assets/<Telop>/img/")
export function sidePanels(A) {
  const letters = ["A", "B", "C", "D", "E"];
  const judgeRows = letters.map((L, i) => ({
    type: "group", name: `ジャッジ${L}`,
    children: [
      img(A + "CURRENT STANDING　短.png", { name: "背景", x: 0, y: 0, w: 330, h: 62 }),
      txt({ name: `ジャッジ${L}文字`, text: L, x: 43, y: 0, w: 46, h: 61, size: 42, fit: "none" }),
      txt({ name: `judge_point${L}`, key: `judge_point${L}`, text: "15.8", x: 169, y: 1.5, w: 120, h: 58, size: 42 }),
      // 最高点・最低点の取り消し線 (5人分そろったときだけ)
      img(A + "ビットマップ.png", { name: `strikethrough${L}`, key: `strikethrough${L}`, x: 162, y: 21, w: 102, h: 8,
        showIf: strikeIf(i) }),
    ],
  }));

  // 値の符号で背景を切り替える: 数値でなければデータ指定の画像、正なら青、負なら赤、0 はそれぞれの既定
  const signBg = (name, keyImg, factor, zeroImg, x, y) => [
    img(A + "CURRENT STANDING　短 色あり.png", { name, key: keyImg, x, y, w: 372, h: 62,
      showIf: `isNaN(Number(${factor}))` }),
    img(A + zeroImg, { name: name + "（符号で色）", x, y, w: 372, h: 62,
      showIf: `!isNaN(Number(${factor}))`,
      raw: { imageReferenceCondition: { enabled: true, targetKeyexp: factor, mappings: [
        { id: "map-1", operator: "gt", value: "0", assetId: "@asset:" + A + "blue.png" },
        { id: "map-2", operator: "lt", value: "0", assetId: "@asset:" + A + "red.png" },
      ] } } }),
  ];

  // 旧データの位置 (非表示だった) のままだとジャッジ E が結果バーに隠れるので、パネル全体を上げる
  return [{ type: "group", name: "サイドパネル", y: -32, children: [
    {
      type: "group", name: "GATE",
      children: [
        ...signBg("gatebg", "getebg", "gate_factor", "dummy.png", 1462.6, 611.2),
        txt({ name: "gate_title", key: "gate_title", text: "GATE:", x: 1487.5, y: 611, w: 170, h: 61, size: 42,
          color: WHITE, edge: false, showIf: "Number(gate_factor) !== 0" }),
        txt({ name: "gate_factor", key: "gate_factor", text: "0.0", x: 1665.7, y: 610.8, w: 146, h: 61, size: 42,
          color: WHITE, edge: false, showIf: "Number(gate_factor) !== 0" }),
      ],
    },
    {
      type: "group", name: "WIND", showIf: { key: "wind_factor", op: "not_empty" },
      children: [
        ...signBg("windbg", "windbg", "wind_factor", "green.png", 1461.5, 662.5),
        txt({ name: "WIND文字", text: "WIND:", x: 1486.5, y: 662.2, w: 163, h: 61, size: 42, fit: "none", color: WHITE, edge: false }),
        txt({ name: "wind_factor", key: "wind_factor", text: "0.0", x: 1664.6, y: 662.1, w: 146, h: 61, size: 42, color: WHITE, edge: false }),
      ],
    },
    {
      type: "group", name: "ジャッジ", x: 1482.4, y: 708.4,
      layout: { dir: "vertical", gap: -16 },
      children: judgeRows,
    },
  ] }];
}
