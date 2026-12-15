// Top3: 上位5人の小ランキング
// 旧テロップを整理: 行をカード (グループ) にまとめ、見出しと5行を縦オートレイアウト。
// 旧データで非表示だった赤い「RANKING」見出しを表示し、行のすぐ上に置いた。
// 行背景のキーが firstbg〜fifthbg (番号ではない) なので repeat ではなく spec 側のループで5枚作る。
import { txt, img, BLUE } from "./_wcj.mjs";

const A = "assets/Top3/img/";
const BG = ["firstbg", "secondbg", "thirdbg", "fourthbg", "fifthbg"];
const W = 912.4, H = 64.5;

const card = (i) => ({
  type: "group", name: `カード${i}`,
  children: [
    img(A + "CURRENT STANDING　短.png", { name: BG[i - 1], key: BG[i - 1], x: 0, y: 0, w: W, h: H }),
    txt({ name: `_${i}_rank`, key: `_${i}_rank`, text: String(i), x: 3.3, y: 1.3, w: 112, h: 62, size: 43.4,
      align: "center", color: BLUE }),
    img(A + "AUT.png", { name: `_${i}_flagimage`, key: `_${i}_flagimage`, x: 83, y: 3.3, w: 163.5, h: 45.3, fit: "contain" }),
    txt({ name: `_${i}_name`, key: `_${i}_name`, text: "M・ハマン", x: 261.8, y: 2.5, w: 437, h: 54, size: 37.2, color: "#000000" }),
    txt({ name: `_${i}_point`, key: `_${i}_point`, text: "152.8", x: 706.9, y: 1.3, w: 200, h: 62, size: 43.4 }),
  ],
});

export default {
  telops: [{
    name: "Top3",
    children: [{
      type: "group", name: "Top3リスト", x: 1001.4, y: 682.5,
      layout: { dir: "vertical", gap: -15.5 },
      children: [
        {
          type: "group", name: "見出し",
          children: [
            img(A + "CURRENT STANDING　短 赤.png", { name: "見出し背景", x: 0, y: 0, w: W, h: H }),
            txt({ name: "RANKING", text: "R A N K I N G", x: 0, y: 3, w: W, h: 52, size: 36, align: "center",
              fit: "none", color: "#ffffff" }),
          ],
        },
        ...[1, 2, 3, 4, 5].map(card),
      ],
    }],
  }],
};
